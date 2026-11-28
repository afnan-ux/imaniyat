#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
mkdir -p _site
cp index.html styles.css language.js backgrounds.js app.js topics.js verses.js voice-search.js _site/
cp -R assets data _site/

model_dir="_site/assets/voice/models/whisper-bangla/onnx"
model_url="https://huggingface.co/shamim1122/whisper-small-bangla-onnx/resolve/b8430ee6d3da6fc074d77c5396969bc412a17f10/onnx"
mkdir -p "$model_dir"

while read -r checksum filename; do
  if [ ! -f "$model_dir/$filename" ]; then
    curl --fail --location --silent --show-error --retry 3 --max-time 180 \
      "$model_url/$filename" --output "$model_dir/$filename.part"
    mv "$model_dir/$filename.part" "$model_dir/$filename"
  fi
  printf '%s  %s\n' "$checksum" "$model_dir/$filename" | shasum -a 256 -c -
done <<'CHECKSUMS'
6c81ae6a1e51a16396c89a86b69b1ea328f9e07d931ba30c90ed6656ae5b24e0 decoder_model_merged_quantized.onnx
26ae2f5d72ba370b966b3fff6182eae11ed85920b4b3161fb4b22270cde72e74 encoder_model_quantized.onnx
CHECKSUMS
