// The local preview packs this worker's resources into regular script data.
function packedUrl(name, type) {
  return URL.createObjectURL(new Blob([packed[name]], { type }));
}

function unpack(base64) {
  return Uint8Array.from(atob(base64), character => character.charCodeAt(0));
}

const modelPath = "https://imaniyat-narration.invalid/";
const fetchNetwork = self.fetch.bind(self);
self.fetch = (input, options) => {
  const url = String(input?.url ?? input);
  if (!url.startsWith(modelPath)) return fetchNetwork(input, options);
  const path = url.slice(modelPath.length);
  const data = packed.models[path];
  if (data === undefined) return Promise.resolve(new Response(null, { status: 404 }));
  const payload = path.endsWith(".onnx") ? unpack(data) : data;
  return Promise.resolve(new Response(payload, {
    headers: { "Content-Length": String(new Blob([payload]).size) },
  }));
};

self.fileNarrationAssets = {
  runtime: packedUrl("runtime", "text/javascript"),
  modelPath,
  wasmPaths: {
    mjs: packedUrl("wasmModule", "text/javascript"),
    wasm: URL.createObjectURL(new Blob([unpack(packed.wasm)], { type: "application/wasm" })),
  },
};
