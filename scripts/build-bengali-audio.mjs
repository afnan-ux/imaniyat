import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { runInNewContext } from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const model = "bengali-narration";
const models = join(root, "assets", "voice", "models");
const output = join(root, "assets", "bengali-audio");
const [shard, shards] = (process.argv[2] ?? "0/1").split("/").map(Number);
if (!(Number.isInteger(shard) && Number.isInteger(shards) && shard >= 0 && shard < shards)) {
  throw new Error("Pass a zero-based shard such as 0/4.");
}

const { AutoTokenizer, env, RawAudio, VitsModel } = await import(
  process.env.IMANIYAT_TRANSFORMERS
    ? pathToFileURL(process.env.IMANIYAT_TRANSFORMERS).href
    : "@huggingface/transformers"
);
env.allowRemoteModels = false;
env.localModelPath = models + "/";
const [tokenizer, synthesizer] = await Promise.all([
  AutoTokenizer.from_pretrained(model),
  VitsModel.from_pretrained(model, {
    device: "cpu",
    dtype: "q8",
    session_options: { intraOpNumThreads: 1, interOpNumThreads: 1 },
  }),
]);

function narrationPhrases(text) {
  const phrases = [];
  for (const sentence of text.normalize("NFC")
    .replace(/\s*\[[০-৯0-9]+\]/gu, "")
    .split(/(?<=[।!?;])/u)) {
    let phrase = "";
    for (const word of sentence.trim().split(/\s+/u)) {
      if (phrase && phrase.length + word.length > 240) {
        phrases.push(phrase);
        phrase = "";
      }
      phrase = phrase ? `${phrase} ${word}` : word;
    }
    if (/\p{L}/u.test(phrase)) phrases.push(phrase);
  }
  return phrases;
}

async function renderNarration(text) {
  const sampleRate = synthesizer.config.sampling_rate;
  const pause = Math.round(sampleRate * 0.15);
  const segments = [];
  for (const phrase of narrationPhrases(text)) {
    const { waveform } = await synthesizer(tokenizer(phrase));
    if (waveform.data.length < sampleRate * 0.2) {
      throw new Error("The generated phrase was too short.");
    }
    segments.push(waveform.data);
  }
  if (!segments.length) throw new Error("The verse did not contain speech text.");
  const length = segments.reduce((total, segment) => total + segment.length, 0);
  const audio = new Float32Array(length + pause * (segments.length - 1));
  let offset = 0;
  for (const segment of segments) {
    audio.set(segment, offset);
    offset += segment.length + pause;
  }
  return new RawAudio(audio, sampleRate).toWav();
}

function saveRecording(wav, filename) {
  const temporary = filename + ".part";
  const encoder = spawn(process.env.FFMPEG ?? "ffmpeg", [
    "-loglevel", "error", "-nostdin", "-y", "-f", "wav", "-i", "pipe:0",
    "-ac", "1", "-c:a", "libmp3lame", "-b:a", "24k", "-id3v2_version", "0",
    "-f", "mp3", temporary,
  ], { stdio: ["pipe", "ignore", "inherit"] });
  return new Promise((resolve, reject) => {
    encoder.once("error", reject);
    encoder.stdin.on("error", () => {});
    encoder.once("close", code => {
      if (code === 0) {
        renameSync(temporary, filename);
        resolve();
      } else {
        rmSync(temporary, { force: true });
        reject(new Error(`FFmpeg exited with status ${code}.`));
      }
    });
    encoder.stdin.end(Buffer.from(wav));
  });
}

const cwdFile = name => readFileSync(join(root, name), "utf8");
const app = cwdFile("app.js");
const recorded = new Set([...app.match(/const bengaliRecordingTimings = \{([\s\S]*?)\n\};/)[1]
  .matchAll(/"(\d+:\d+)":/g)].map(match => match[1]));
const priorities = runInNewContext(cwdFile("topics.js") +
  "\nTOPIC_GROUPS.flatMap(group => group.topics.flatMap(topic => topic.verses));");
const verses = new Map();
for (const file of readdirSync(join(root, "data", "quran")).sort()) {
  const source = cwdFile(`data/quran/${file}`);
  const rows = runInNewContext(source + "\nQURAN_CHAPTERS", { QURAN_CHAPTERS: [] });
  const surah = Number.parseInt(file);
  rows[surah].forEach(([, text], index) => verses.set(`${surah}:${index + 1}`, text));
}

const jobs = [...new Set(["12:86", "2:156", "2:186", ...priorities, ...verses.keys()])]
  .filter(key => verses.has(key) && !recorded.has(key))
  .filter((_, index) => index % shards === shard);
let completed = 0;
const failures = [];
for (const key of jobs) {
  const [surah, ayah] = key.split(":").map(part => part.padStart(3, "0"));
  const filename = join(output, surah, `${ayah}.mp3`);
  if (!existsSync(filename) || statSync(filename).size < 100) {
    mkdirSync(dirname(filename), { recursive: true });
    try {
      const wav = await renderNarration(verses.get(key));
      await saveRecording(wav, filename);
    } catch (error) {
      failures.push(key);
      console.error(key, error.message);
    }
  }
  completed++;
  if (completed % 25 === 0 || completed === jobs.length) {
    console.log(`Shard ${shard}: ${completed}/${jobs.length} processed, ${failures.length} failed.`);
  }
}
await synthesizer.dispose();
if (failures.length) process.exitCode = 1;
