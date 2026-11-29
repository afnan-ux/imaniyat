# Quran data

Imaniyat uses Hafs verse numbering. The reader loads one surah's Arabic and Bengali text at a time from `quran/`. The thematic index has one entry for each populated source category and adds named story filters. The index's Bengali headings and the mappings in `topic-crosswalk.tsv` are Imaniyat adaptations.

- **Arabic text** · Hafs Nastaleeq (Indo-Pak) from [Quranpedia.net](https://api.quranpedia.net/dumps?lang=en), dump version `2026-11-25`. The reader uses the verse text as provided, with each verse checked against its Hafs reference. [Download export](https://api.quranpedia.net/dumps/mushafs-3.json.gz) · [Data license](https://api.quranpedia.net/dumps/LICENSE.md).
- **Arabic typeface** · KFGQPC Nastaleeq, provided unchanged with its embedded license and credits. [Typeface supplied with the Quranpedia edition](https://quranpedia.net/assets/fonts/arabic/HafsNastaleeqVer10.otf).
- **Bengali translation** · Rowwad Translation Center, published by [QuranEnc.com](https://quranenc.com/en/browse/bengali_rwwad), version `v1.1.4-csv.1`. Translation and notes are preserved verbatim with the publisher's export metadata. [Export](https://quranenc.com/downloads/csv/bengali_rwwad_v1.1.4-csv.1.csv) · [Published reuse terms](https://quranenc.com/en/home/about/conditions).
- **Thematic annotations** · Ahmad Bilal's [QSAC v1.0](https://github.com/dev-ahmadbilal/quran-semantic-annotation-corpus), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Imaniyat imports verse references and tags and adapts their grouping, Bengali labels, and links to life situations. The source annotations were created with LLM assistance and human review. Imaniyat's crosswalk has not undergone independent scholarly review. QSAC's Arabic and English text are not used here.

## Rebuild

Download the original exports, including the QSAC [CSV](https://raw.githubusercontent.com/dev-ahmadbilal/quran-semantic-annotation-corpus/master/data/qsac-dataset.csv) and [ontology](https://raw.githubusercontent.com/dev-ahmadbilal/quran-semantic-annotation-corpus/master/data/qsac-ontology.json). Compare the version of the [Bengali edition](https://quranenc.com/api/v1/translations/list/bn) before publishing or updating. Use the current publisher version and preserve its attribution and notes.

```sh
python3 scripts/build-quran.py INDOPAK_JSON_GZ ROWWAD_CSV QSAC_CSV QSAC_ONTOLOGY
```

The checked-in corpus was generated from these inputs:

| File | SHA-256 |
| --- | --- |
| Quranpedia Hafs Nastaleeq dump | `a54d5f7035c70e606c5f6e34ffb87a7efe75967f6555a5d01c66e38e723f31f3` |
| Bengali Rowwad CSV | `c298065a3f0319839be9afe8a3fa0c75c38bc0c1c7c4a7c5a14d773d71cf9fd2` |
| QSAC CSV | `e242e15533eea643a5181006501d56fb95b8674362e7b18ea16c08793471b7a2` |
| QSAC ontology | `95637f6ee8be5d7eb234820a2149805eae51e43d5526343290cca51fec2a7524` |
