"""Build static Quran data from the publisher exports, without changing verse text.

Usage: python3 scripts/build-quran.py INDOPAK_JSON_GZ ROWWAD_CSV QSAC_CSV QSAC_ONTOLOGY
Inputs and redistribution terms are listed in data/README.md.
"""

import csv
import gzip
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
QSAC_SOURCE = "https://github.com/dev-ahmadbilal/quran-semantic-annotation-corpus"
QSAC_NOTICE = (
    "QSAC v1.0 thematic annotations by Ahmad Bilal, CC BY 4.0 "
    f"(https://creativecommons.org/licenses/by/4.0/), {QSAC_SOURCE}. "
    "Grouped, localized and cross-referenced for Imaniyat. "
    "Only thematic annotations are used from QSAC."
)

PROPHET_TOPICS = {
    "Adam": "আদমের কাহিনি",
    "Nuh": "নূহের কাহিনি",
    "Ibrahim": "ইবরাহীমের কাহিনি",
    "Musa": "মূসার কাহিনি",
    "Isa": "ঈসার কাহিনি",
    "Yusuf": "ইউসুফের কাহিনি",
    "Dawud and Sulayman": "দাউদ ও সুলাইমানের কাহিনি",
    "Lut": "লূতের কাহিনি",
    "Al-Khidr": "খিজিরের কাহিনি",
    "Dhul-Qarnayn": "যুলকারনাইনের কাহিনি",
    "Zakariyya and Yahya": "যাকারিয়্যা ও ইয়াহইয়ার কাহিনি",
    "Maryam (Mary)": "মারইয়ামের কাহিনি",
}


def read_indopak(path):
    with gzip.open(path, "rt", encoding="utf-8") as source:
        export = json.load(source)
    edition = export["data"]
    assert edition["id"] == 3
    assert [chapter["id"] for chapter in edition["surahs"]] == list(range(1, 115))
    rows = []
    for chapter in edition["surahs"]:
        for number, verse in enumerate(chapter["ayahs"], 1):
            assert int(verse["surah"]) == chapter["id"]
            assert verse["number"] == number and verse["number_in_hafs"] == [number]
            assert verse["text"].strip()
            rows.append((str(chapter["id"]), str(number), verse["text"]))
    version = export["license"]["version"]
    return f"Indo-Pak Hafs Nastaleeq text · Quranpedia.net, dump {version}\nhttps://api.quranpedia.net/dumps?lang=en", rows


def slug(value):
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")


def tsv(path):
    for line in path.read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            yield line.split("|")


def verse_order(key):
    return tuple(map(int, key.split(":")))


def refs_for(tags, refs_by_tag):
    return sorted({ref for tag in tags for ref in refs_by_tag[tag]}, key=verse_order)


def write_js(path, notice, variable, value):
    payload = json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    if isinstance(value, dict):
        payload = payload.replace('],"', '],\n"')
    path.write_text(f"/*\n{notice}\n*/\nconst {variable} = {payload};\n", encoding="utf-8")


def read_bengali(path):
    with path.open(encoding="utf-8-sig", newline="") as source:
        read = csv.reader(source)
        notice = next(read)[0]
        assert next(read) == ["id", "sura", "aya", "translation", "footnotes"]
        rows = {(surah, ayah): [text, notes] for _, surah, ayah, text, notes in read}
    version = re.search(r"\((v[0-9.]+-csv\.\d+)\)", notice).group(1)
    return notice, version, rows


def main():
    indopak, rowwad, annotation, ontology_path = map(Path, sys.argv[1:])
    arabic_notice, arabic_rows = read_indopak(indopak)
    valid_refs = {f"{surah}:{ayah}" for surah, ayah, _ in arabic_rows}
    assert len(arabic_rows) == len(valid_refs) == 6236

    bengali_notice, version, bengali = read_bengali(rowwad)
    assert {f"{s}:{a}" for s, a in bengali} == valid_refs
    assert all(text for text, _ in bengali.values())

    refs_by_tag = defaultdict(set)
    with annotation.open(encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(line for line in source if not line.startswith("#")))
    tagged_refs = {f"{row['surah']}:{row['ayah']}" for row in rows}
    assert len(rows) == len(tagged_refs) and tagged_refs == valid_refs
    for row in rows:
        ref = f"{row['surah']}:{row['ayah']}"
        for tag in row["tags"].split("|"):
            assert tag
            refs_by_tag[tag].add(ref)

    labels = dict(tsv(DATA / "theme-labels.tsv"))
    ontology = json.loads(ontology_path.read_text(encoding="utf-8"))
    groups = []
    covered = set()
    recognized_tags = set(refs_by_tag)
    for domain in ontology["domains"]:
        category_ids = []
        for category in domain["categories"]:
            tags = [item["name"] for item in category["tags"]]
            refs = refs_for(tags, refs_by_tag)
            assert refs, category["name"]
            recognized_tags.difference_update(tags)
            covered.update(refs)
            category_ids.append(["quran-" + slug(category["name"]), labels[category["name"]], refs])
            for tag in tags:
                if tag in PROPHET_TOPICS:
                    category_ids.append(["quran-" + slug(tag), PROPHET_TOPICS[tag], refs_for([tag], refs_by_tag)])
        groups.append(["quran-" + slug(domain["name"]), labels[domain["name"]], category_ids])
    assert not recognized_tags and covered == valid_refs

    crosswalk = {}
    for topic, tags, passages in tsv(DATA / "topic-crosswalk.tsv"):
        source_tags = tags.split(";") if tags else []
        contextual_refs = set()
        for passage in passages.split():
            chapter, interval = passage.split(":")
            first, _, last = interval.partition("-")
            for ayah in range(int(first), int(last or first) + 1):
                ref = f"{chapter}:{ayah}"
                assert ref in valid_refs, ref
                contextual_refs.add(ref)
        assert all(tag in refs_by_tag for tag in source_tags), (topic, source_tags)
        semantic_refs = refs_for(source_tags, refs_by_tag)
        crosswalk[topic] = [semantic_refs, sorted(contextual_refs.difference(semantic_refs), key=verse_order)]

    write_js(DATA / "quran-index.js", QSAC_NOTICE, "QURAN_INDEX", {
        "version": version,
        "groups": groups,
        "crosswalk": crosswalk,
    })

    notes = arabic_notice + "\n\n" + bengali_notice
    chapters = defaultdict(list)
    for surah, ayah, text in arabic_rows:
        assert int(ayah) == len(chapters[surah]) + 1
        translation, footnotes = bengali[(surah, ayah)]
        chapters[surah].append([text, translation, footnotes])
    assert len(chapters) == 114
    output = DATA / "quran"
    output.mkdir(exist_ok=True)
    for surah, verses in chapters.items():
        payload = ",\n".join(json.dumps(row, ensure_ascii=False, separators=(",", ":")) for row in verses)
        (output / f"{int(surah):03}.js").write_text(
            f"/*\n{notes}\n*/\nQURAN_CHAPTERS[{surah}] = [\n{payload}\n];\n", encoding="utf-8"
        )

    print(f"Built {len(valid_refs)} verses, {len(chapters)} chapters, {len(groups)} theme groups.")


if __name__ == "__main__":
    main()
