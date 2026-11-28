import { env, pipeline } from "./runtime/transformers.min.js";

env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = new URL("./models/", import.meta.url).href;
env.backends.onnx.wasm.wasmPaths = new URL("./runtime/", import.meta.url).href;
env.backends.onnx.wasm.numThreads = 1;

let model;

self.addEventListener("message", async ({ data: { audio } }) => {
  try {
    if (!model) {
      self.postMessage({ state: "loading" });
      model = await pipeline("automatic-speech-recognition", "whisper-bangla", {
        device: "wasm",
        dtype: "q8",
      });
    }
    self.postMessage({ state: "transcribing" });
    const result = await model(audio, {
      language: "bengali",
      task: "transcribe",
      return_timestamps: false,
      max_new_tokens: 80,
    });
    self.postMessage({ state: "result", text: result.text.trim() });
  } catch (error) {
    self.postMessage({ state: "error", message: String(error) });
  }
});
