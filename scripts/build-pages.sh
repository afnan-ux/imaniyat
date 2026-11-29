#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
mkdir -p _site
cp styles.css language.js backgrounds.js app.js topics.js verses.js voice-search.js _site/
cp -R assets data _site/

release="${GITHUB_SHA:-$(shasum -a 256 index.html styles.css language.js backgrounds.js app.js topics.js verses.js voice-search.js data/quran-index.js | shasum -a 256 | cut -c1-40)}"
sed -E \
  -e "s/name=\"imaniyat-release\" content=\"local\"/name=\"imaniyat-release\" content=\"${release}\"/" \
  -e "s@((href|src)=\"(styles\\.css|[a-z-]+\\.js|data/quran-index\\.js|assets/imaniyat-logo\\.svg))(\\?[^\"]*)?\"@\\1?v=${release}\"@g" \
  index.html > _site/index.html
printf '{"release":"%s"}\n' "$release" > _site/release.json

while read -r checksum model_dir filename model_url; do
  destination="_site/assets/voice/models/$model_dir/onnx/$filename"
  mkdir -p "$(dirname "$destination")"
  if [ ! -f "$destination" ]; then
    curl --fail --location --silent --show-error --retry 3 --max-time 180 \
      "$model_url/onnx/$filename" --output "$destination.part"
    mv "$destination.part" "$destination"
  fi
  printf '%s  %s\n' "$checksum" "$destination" | shasum -a 256 -c -
done <<'CHECKSUMS'
6c81ae6a1e51a16396c89a86b69b1ea328f9e07d931ba30c90ed6656ae5b24e0 whisper-bangla decoder_model_merged_quantized.onnx https://huggingface.co/shamim1122/whisper-small-bangla-onnx/resolve/b8430ee6d3da6fc074d77c5396969bc412a17f10
26ae2f5d72ba370b966b3fff6182eae11ed85920b4b3161fb4b22270cde72e74 whisper-bangla encoder_model_quantized.onnx https://huggingface.co/shamim1122/whisper-small-bangla-onnx/resolve/b8430ee6d3da6fc074d77c5396969bc412a17f10
41d2be108037ba8513ed975fd4d0123efa1f9ae2f63d832982b58c5616481b24 bengali-narration model_quantized.onnx https://huggingface.co/payam1394/traxlate-mms-tts-ben/resolve/106a9346fd6bd56bb1185c7870f0b83da12bb479
CHECKSUMS
