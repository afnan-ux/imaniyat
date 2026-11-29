# Local Bengali voice search

The browser records up to 15 seconds after the user opens the microphone. It turns the recording into a 16 kHz mono waveform and runs recognition in a Web Worker. The query and audio are processed in the browser. The worker loads the model and runtime from this site on first use, and it reuses the loaded model for later recordings in the same page session. Recording needs microphone permission and a secure browsing context, such as HTTPS or localhost.

## Bundled assets

- [Bengali Whisper Small, quantized ONNX](https://huggingface.co/shamim1122/whisper-small-bangla-onnx/tree/b8430ee6d3da6fc074d77c5396969bc412a17f10), revision `b8430ee6d3da6fc074d77c5396969bc412a17f10`. Upstream model attribution and Apache 2.0 license are in `models/whisper-bangla/`.
- [Transformers.js 3.7.6](https://github.com/huggingface/transformers.js/releases/tag/3.7.6). Browser bundle and Apache 2.0 license are in `runtime/`.
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime), build `1.22.0-dev.20250409-89f8206ba4`, the version used by the browser bundle. WebAssembly, MIT license, and upstream notices are in `runtime/`.

Serve these assets from the same origin as the app. The model is about 290 MB and is fetched on demand, separately from the landing page.

## Bengali translation narration

Supported verses use the matching clips from the [eTilawa Bengali audio edition](https://etilawa.com/en/translations/bengali/). For other verses, the player preloads the corresponding MP3 from `assets/bengali-audio/` during Arabic recitation. The MP3s are rendered from the displayed Bengali translation, omitting footnote markers, with [Meta MMS Bengali VITS](https://huggingface.co/facebook/mms-tts-ben) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The [quantized ONNX conversion](https://huggingface.co/payam1394/traxlate-mms-tts-ben/tree/106a9346fd6bd56bb1185c7870f0b83da12bb479) is pinned in the build script.

Run `node scripts/build-bengali-audio.mjs` with Transformers.js 3.8.1 and FFmpeg to render the MP3s. A zero-based shard argument such as `0/4` renders a subset in parallel with the other shards. The renderer reuses existing MP3s. If a stored clip is unavailable, `narrate.js` can still generate it in the browser.
