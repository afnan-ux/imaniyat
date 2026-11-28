"use strict";

const voiceForm = document.getElementById("landing-search-form");
const voiceInput = document.getElementById("landing-search");
const voiceButton = document.getElementById("voice-search");
const voicePanel = document.getElementById("voice-panel");
const voiceStatus = document.getElementById("voice-status");
const voiceDetail = document.getElementById("voice-detail");
const voiceTimer = document.getElementById("voice-timer");
const voiceLevel = document.getElementById("voice-level");
const voiceTranscript = document.getElementById("voice-transcript");
const voiceCancel = document.getElementById("voice-cancel");
const voiceAction = document.getElementById("voice-action");
const voiceDigits = {
  bn: new Intl.NumberFormat("bn-BD", { minimumIntegerDigits: 2 }),
  en: new Intl.NumberFormat("en", { minimumIntegerDigits: 2 }),
};
const voiceLimitSeconds = 15;
const voiceSampleRate = 16000;
let voiceRecording = null;
let voiceWorker = null;
let voiceCopy = ["", ""];
let voiceElapsed = 0;

const englishVoiceCopy = {
  "কথা লেখা হচ্ছে…": "Transcribing…",
  "কথা শোনা যায়নি": "No speech detected",
  "আবার চেষ্টা করুন অথবা লিখে খুঁজুন।": "Try again or type your search.",
  "বাংলা কণ্ঠ শনাক্তকারী চালু হচ্ছে…": "Starting Bengali speech recognition…",
  "প্রথমবার একটু সময় লাগতে পারে।": "This may take a moment the first time.",
  "সার্চ করার আগে দেখে নিন": "Review your search",
  "প্রয়োজনে লেখাটি ঠিক করে নিন।": "Edit the transcript if needed.",
  "কথা বোঝা যায়নি": "The speech was unclear",
  "আবার বলুন অথবা লিখে খুঁজুন।": "Try speaking again or type your search.",
  "কথা লেখা যায়নি": "Could not transcribe the speech",
  "কণ্ঠ শনাক্তকারী চালু করা যায়নি": "Could not start speech recognition",
  "রেকর্ডিং পড়া যায়নি": "Could not read the recording",
  "মাইক্রোফোন চালু করা যাচ্ছে না": "Microphone unavailable",
  "লোকাল প্রিভিউ বা HTTPS-এ খুলুন, অথবা লিখে খুঁজুন।": "Open the secure site or the local preview, or type your search.",
  "মাইক্রোফোন চালু হচ্ছে…": "Starting microphone…",
  "ব্রাউজার চাইলে মাইক্রোফোনের অনুমতি দিন।": "Allow microphone access if your browser asks.",
  "রেকর্ড হচ্ছে": "Recording",
  "বাংলায় কী খুঁজতে চান বলুন।": "Say what you’re looking for in Bengali.",
  "রেকর্ডিং বন্ধ হয়ে গেছে": "Recording stopped unexpectedly",
  "মাইক্রোফোনটি দেখে আবার চেষ্টা করুন।": "Check your microphone and try again.",
  "মাইক্রোফোনের অনুমতি নেই": "Microphone permission was denied",
  "মাইক্রোফোন চালু করা যায়নি": "Could not start the microphone",
  "ব্রাউজার সেটিংসে অনুমতি দিন, অথবা লিখে খুঁজুন।": "Allow access in your browser settings or type your search.",
};

function updateVoiceTimer() {
  const digits = voiceDigits[interfaceLanguage];
  voiceTimer.textContent = uiText("০:", "0:") + digits.format(voiceElapsed);
}

function refreshVoiceLanguage() {
  setVoiceState(voicePanel.dataset.state, ...voiceCopy);
  updateVoiceTimer();
}

function setVoiceState(state, status = "", detail = "") {
  voiceCopy = [status, detail];
  const recording = state === "recording";
  const open = state !== "idle";
  voicePanel.hidden = !open;
  voicePanel.dataset.state = state;
  voiceStatus.textContent = uiText(status, englishVoiceCopy[status] ?? status);
  voiceDetail.textContent = uiText(detail, englishVoiceCopy[detail] ?? detail);
  voiceTranscript.hidden = state !== "review";
  if (state === "idle") voiceTranscript.value = "";
  voiceButton.setAttribute("aria-expanded", String(open));
  voiceButton.toggleAttribute("data-recording", recording);
  const label = recording ? uiText("রেকর্ডিং শেষ করুন", "Stop recording")
    : open ? uiText("কণ্ঠে খোঁজা বন্ধ করুন", "Close voice search")
      : uiText("কণ্ঠে খুঁজুন", "Search by voice in Bengali");
  voiceButton.setAttribute("aria-label", label);
  voiceButton.title = label;
  voiceButton.querySelector("use").setAttribute("href", recording ? "#i-stop" : "#i-mic");

  voiceCancel.textContent = state === "error" ? uiText("বন্ধ করুন", "Close") : uiText("বাতিল", "Cancel");
  const actions = {
    recording: uiText("শেষ করুন", "Finish"),
    review: uiText("খুঁজুন", "Search"),
    error: uiText("আবার চেষ্টা করুন", "Try again"),
  };
  voiceAction.hidden = !actions[state];
  voiceAction.textContent = actions[state] ?? "";
  voiceAction.disabled = state === "review" && !voiceTranscript.value.trim();
}

function releaseVoiceCapture(recording) {
  clearInterval(recording.timer);
  recording.stream?.getTracks().forEach(track => track.stop());
  if (recording.context && recording.context.state !== "closed") recording.context.close().catch(() => {});
}

function cancelVoiceSearch() {
  const recording = voiceRecording;
  voiceRecording = null;
  if (recording) {
    if (recording.media?.state === "recording") recording.media.stop();
    releaseVoiceCapture(recording);
    if (voicePanel.dataset.state === "processing") {
      voiceWorker?.terminate();
      voiceWorker = null;
    }
  }
  setVoiceState("idle");
}

function showVoiceError(recording, heading, detail) {
  if (voiceRecording !== recording) return;
  voiceRecording = null;
  releaseVoiceCapture(recording);
  setVoiceState("error", heading, detail);
}

function stopVoiceCapture() {
  const recording = voiceRecording;
  if (recording?.media?.state !== "recording") return;
  setVoiceState("processing", "কথা লেখা হচ্ছে…");
  recording.media.stop();
  releaseVoiceCapture(recording);
}

function startVoiceMeter(recording) {
  const startedAt = performance.now();
  const analyser = recording.context.createAnalyser();
  const samples = new Float32Array(analyser.fftSize);
  recording.context.createMediaStreamSource(recording.stream).connect(analyser);

  function update() {
    const seconds = Math.floor((performance.now() - startedAt) / 1000);
    voiceElapsed = seconds;
    updateVoiceTimer();
    analyser.getFloatTimeDomainData(samples);
    const power = samples.reduce((sum, value) => sum + value * value, 0) / samples.length;
    voiceLevel.style.transform = `scaleX(${Math.min(1, Math.sqrt(power) * 7)})`;
    if (seconds >= voiceLimitSeconds) stopVoiceCapture();
  }
  recording.timer = setInterval(update, 100);
  update();
}

async function transcribeVoice(recording) {
  releaseVoiceCapture(recording);
  if (recording !== voiceRecording) return;
  setVoiceState("processing", "কথা লেখা হচ্ছে…");
  try {
    const blob = new Blob(recording.chunks, { type: recording.media.mimeType });
    const bytes = await blob.arrayBuffer();
    const audio = await new OfflineAudioContext(1, 1, voiceSampleRate).decodeAudioData(bytes);
    if (recording !== voiceRecording) return;
    const pcm = new Float32Array(audio.length);
    for (let channel = 0; channel < audio.numberOfChannels; channel++) {
      const samples = audio.getChannelData(channel);
      for (let index = 0; index < samples.length; index++) pcm[index] += samples[index] / audio.numberOfChannels;
    }
    const power = pcm.reduce((sum, value) => sum + value * value, 0) / pcm.length;
    if (audio.duration < .45 || power < .000009) {
      showVoiceError(recording, "কথা শোনা যায়নি", "আবার চেষ্টা করুন অথবা লিখে খুঁজুন।");
      return;
    }
    if (!voiceWorker) voiceWorker = new Worker("assets/voice/transcribe.js", { type: "module" });
    voiceWorker.onmessage = ({ data }) => {
      if (recording !== voiceRecording) return;
      if (data.state === "loading") {
        setVoiceState("processing", "বাংলা কণ্ঠ শনাক্তকারী চালু হচ্ছে…", "প্রথমবার একটু সময় লাগতে পারে।");
      } else if (data.state === "transcribing") {
        setVoiceState("processing", "কথা লেখা হচ্ছে…");
      } else if (data.state === "result" && /[\u0980-\u09ff]/u.test(data.text)) {
        voiceRecording = null;
        voiceTranscript.value = data.text;
        setVoiceState("review", "সার্চ করার আগে দেখে নিন", "প্রয়োজনে লেখাটি ঠিক করে নিন।");
        voiceAction.focus({ preventScroll: true });
      } else if (data.state === "result") {
        showVoiceError(recording, "কথা বোঝা যায়নি", "আবার বলুন অথবা লিখে খুঁজুন।");
      } else if (data.state === "error") {
        voiceWorker.terminate();
        voiceWorker = null;
        showVoiceError(recording, "কথা লেখা যায়নি", "আবার চেষ্টা করুন অথবা লিখে খুঁজুন।");
      }
    };
    voiceWorker.onerror = () => {
      voiceWorker?.terminate();
      voiceWorker = null;
      showVoiceError(recording, "কণ্ঠ শনাক্তকারী চালু করা যায়নি", "আবার চেষ্টা করুন অথবা লিখে খুঁজুন।");
    };
    voiceWorker.postMessage({ audio: pcm }, [pcm.buffer]);
  } catch {
    showVoiceError(recording, "রেকর্ডিং পড়া যায়নি", "আবার চেষ্টা করুন অথবা লিখে খুঁজুন।");
  }
}

async function startVoiceCapture() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder || !window.AudioContext || !window.OfflineAudioContext) {
    setVoiceState("error", "মাইক্রোফোন চালু করা যাচ্ছে না", "লোকাল প্রিভিউ বা HTTPS-এ খুলুন, অথবা লিখে খুঁজুন।");
    return;
  }

  const recording = { chunks: [] };
  voiceRecording = recording;
  setVoiceState("requesting", "মাইক্রোফোন চালু হচ্ছে…", "ব্রাউজার চাইলে মাইক্রোফোনের অনুমতি দিন।");
  try {
    recording.context = new AudioContext();
    recording.context.resume().catch(() => {});
    recording.stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    if (voiceRecording !== recording) {
      releaseVoiceCapture(recording);
      return;
    }
    const media = new MediaRecorder(recording.stream);
    recording.media = media;
    media.ondataavailable = ({ data }) => {
      if (data.size) recording.chunks.push(data);
    };
    media.onstart = () => {
      if (recording !== voiceRecording) return;
      setVoiceState("recording", "রেকর্ড হচ্ছে", "বাংলায় কী খুঁজতে চান বলুন।");
      startVoiceMeter(recording);
    };
    media.onstop = () => transcribeVoice(recording);
    media.onerror = () => showVoiceError(recording, "রেকর্ডিং বন্ধ হয়ে গেছে", "মাইক্রোফোনটি দেখে আবার চেষ্টা করুন।");
    media.start();
  } catch (error) {
    const permission = error.name === "NotAllowedError" || error.name === "SecurityError";
    showVoiceError(recording, permission ? "মাইক্রোফোনের অনুমতি নেই" : "মাইক্রোফোন চালু করা যায়নি",
      permission ? "ব্রাউজার সেটিংসে অনুমতি দিন, অথবা লিখে খুঁজুন।" : "মাইক্রোফোনটি দেখে আবার চেষ্টা করুন।");
  }
}

voiceButton.addEventListener("click", () => {
  if (voicePanel.dataset.state === "recording") stopVoiceCapture();
  else if (!voicePanel.hidden) cancelVoiceSearch();
  else startVoiceCapture();
});
voiceCancel.addEventListener("click", () => {
  cancelVoiceSearch();
  voiceButton.focus();
});
voiceAction.addEventListener("click", () => {
  if (voicePanel.dataset.state === "recording") stopVoiceCapture();
  else if (voicePanel.dataset.state === "review") {
    voiceInput.value = voiceTranscript.value.trim();
    voiceInput.dataset.voiceConfirmed = "";
    voiceForm.requestSubmit();
  }
  else startVoiceCapture();
});
voiceInput.addEventListener("input", cancelVoiceSearch);
voiceTranscript.addEventListener("input", () => { voiceAction.disabled = !voiceTranscript.value.trim(); });
voiceForm.addEventListener("keydown", event => {
  if (event.key !== "Escape" || voicePanel.hidden) return;
  event.preventDefault();
  cancelVoiceSearch();
  voiceButton.focus();
});
setVoiceState("idle");
