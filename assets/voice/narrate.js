const localAssets = self.fileNarrationAssets;
let runtime;

function loadRuntime() {
  runtime ??= import(localAssets?.runtime ?? "./runtime/transformers.min.js").then(library => {
    const { env } = library;
    env.allowRemoteModels = false;
    env.allowLocalModels = true;
    env.localModelPath = localAssets?.modelPath ?? new URL("./models/", self.location.href).href;
    env.backends.onnx.wasm.wasmPaths = localAssets?.wasmPaths ?? new URL("./runtime/", self.location.href).href;
    env.backends.onnx.wasm.numThreads = 1;
    if (localAssets) env.useBrowserCache = false;
    return library;
  });
  return runtime;
}

const modelId = "bengali-narration";
let engine;
let queue = Promise.resolve();
let latestJob;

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

async function narrate({ id, text }) {
  if (id !== latestJob) return;
  const { AutoTokenizer, RawAudio, VitsModel } = await loadRuntime();
  engine ??= Promise.all([
    AutoTokenizer.from_pretrained(modelId),
    VitsModel.from_pretrained(modelId, { device: "wasm", dtype: "q8" }),
  ]);
  const [tokenizer, model] = await engine;
  const sampleRate = model.config.sampling_rate;
  const pause = Math.round(sampleRate * 0.15);
  const segments = [];
  for (const phrase of narrationPhrases(text)) {
    if (id !== latestJob) return;
    const { waveform } = await model(tokenizer(phrase));
    segments.push(waveform.data);
  }
  if (id !== latestJob) return;
  if (!segments.length) throw new Error("No Bengali narration was generated.");

  const length = segments.reduce((total, segment) => total + segment.length, 0);
  const audio = new Float32Array(length + pause * (segments.length - 1));
  let offset = 0;
  for (const segment of segments) {
    audio.set(segment, offset);
    offset += segment.length + pause;
  }
  const wav = new RawAudio(audio, sampleRate).toWav();
  self.postMessage({ id, wav }, [wav]);
}

self.addEventListener("message", ({ data }) => {
  latestJob = data.id;
  if (!data.text) return;
  queue = queue.then(() => narrate(data)).catch(error => {
    engine = null;
    runtime = null;
    self.postMessage({ id: data.id, error: String(error) });
  });
});
