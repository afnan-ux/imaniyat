# ইমানিয়াত · Imaniyat

A mobile-friendly Bengali Quran reader that helps visitors find verses by feeling or life situation. It includes Arabic text, Bengali translation, recitation, and Bengali voice search.

## Preview locally

```sh
bash scripts/build-pages.sh
python3 -m http.server 4173 --directory _site
```

Open [the local preview](http://localhost:4173/). Voice search needs microphone permission and processes recordings in the browser. The speech model loads on first use.

## Publish with GitHub Pages

In the repository, select **Settings → Pages → Source → GitHub Actions**, then run **Publish Imaniyat** from the **Actions** tab. Subsequent pushes to `main` deploy automatically. The workflow fetches the pinned Bengali speech model, verifies its checksums, and includes it in the published site.

See [Quran data and attribution](data/README.md) and [voice-search dependencies](assets/voice/README.md).
