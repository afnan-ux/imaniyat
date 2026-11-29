"""Pack the narration worker for opening the home page directly from disk."""

import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VOICE = ROOT / "assets/voice"
RUNTIME = VOICE / "runtime"
MODEL = VOICE / "models/bengali-narration"
WEIGHTS = Path("onnx/model_quantized.onnx")


def encode(path):
    return base64.b64encode(path.read_bytes()).decode("ascii")


def main():
    weights = MODEL / WEIGHTS
    if not weights.is_file():
        weights = ROOT / "_site" / weights.relative_to(ROOT)
    files = {
        "runtime": (RUNTIME / "transformers.min.js").read_text(),
        "wasmModule": (RUNTIME / "ort-wasm-simd-threaded.jsep.mjs").read_text(),
        "wasm": encode(RUNTIME / "ort-wasm-simd-threaded.jsep.wasm"),
        "models": {
            **{
                f"bengali-narration/{path.name}": path.read_text()
                for path in MODEL.glob("*.json")
            },
            f"bengali-narration/{WEIGHTS.as_posix()}": encode(weights),
        },
    }
    worker_source = "\n".join([
        f"const packed = {json.dumps(files, ensure_ascii=False)};",
        (VOICE / "file-narration-worker.js").read_text(),
        (VOICE / "narrate.js").read_text(),
    ])
    output = ROOT / "file-narration.bundle.js"
    temporary = output.with_suffix(".tmp")
    temporary.write_text(
        "globalThis.createFileNarrationWorker = () => {\n"
        f"  const source = {json.dumps(worker_source, ensure_ascii=False)};\n"
        "  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));\n"
        "  try { return new Worker(url); }\n"
        "  finally { URL.revokeObjectURL(url); }\n"
        "};\n",
        encoding="utf-8",
    )
    temporary.replace(output)


if __name__ == "__main__":
    main()
