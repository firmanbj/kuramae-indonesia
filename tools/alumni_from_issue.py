#!/usr/bin/env python3
"""Tambah/perbarui satu entri di data/alumni.js dari isi GitHub Issue (formulir alumni.yml).

Dipanggil oleh .github/workflows/alumni-approve.yml dengan isi issue di variabel
lingkungan ISSUE_BODY. Bisa juga dijalankan manual:

    ISSUE_BODY="$(cat isi-issue.txt)" python tools/alumni_from_issue.py
    python tools/alumni_from_issue.py --file kiriman.json        # JSON hasil "Salin data"

Semua isi dari luar divalidasi ketat (whitelist kolom, panjang teks, URL http/https,
tahun 1881–2100). Email (contact_email) tidak pernah disimpan.
"""
import argparse
import json
import os
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "alumni.js"

INST = {"tokyotech", "tmdu", "sciencetokyo"}
LV = {"S1", "S2", "S3", "RS", "EX", "PD", "VR", "ST"}
SEC = {"academia", "government", "industry", "research", "health", "entrepreneur", "other"}
LINKS = ["linkedin", "web", "profile", "scholar", "orcid", "researchgate", "sinta", "other"]
URL_RE = re.compile(r"^https?://[^\s<>\"']+\.[^\s<>\"']+$", re.I)


def fail(msg):
    print(f"GAGAL: {msg}", file=sys.stderr)
    sys.exit(1)


def text(v, n=160):
    if v is None:
        return ""
    s = re.sub(r"[\u0000-\u001f\u007f]", " ", str(v)).strip()
    return s[:n]


def year(v):
    try:
        n = int(v)
    except (TypeError, ValueError):
        return None
    return n if 1881 <= n <= 2100 else None


def url(v):
    s = text(v, 400)
    return s if URL_RE.match(s) else ""


def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\b(prof|dr|ir|drg|eng|phd)\b\.?", "", s)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s[:60] or "alumni"


def sanitize(r):
    if not isinstance(r, dict):
        fail("data bukan objek JSON")
    name = text(r.get("name"), 120)
    if not name:
        fail("nama kosong")
    rid = re.sub(r"[^a-z0-9-]", "", text(r.get("id"), 80).lower()) or slug(name)
    exp = r.get("expertise") or []
    if isinstance(exp, str):
        exp = exp.split(",")
    degrees = []
    for d in (r.get("degrees") or [])[:6]:
        if not isinstance(d, dict):
            continue
        degrees.append({
            "level": d.get("level") if d.get("level") in LV else "S2",
            "field": text(d.get("field"), 120),
            "year": year(d.get("year")),
        })
    links = {}
    for k in LINKS:
        u = url((r.get("links") or {}).get(k))
        if u:
            links[k] = u
    if not links:
        fail("minimal satu tautan profil (http/https) wajib diisi")
    a = {
        "id": rid,
        "name": name,
        "nameLocal": text(r.get("nameLocal"), 80),
        "title": text(r.get("title"), 160),
        "inst": r.get("inst") if r.get("inst") in INST else "tokyotech",
        "expat": bool(r.get("expat")),
        "start": year(r.get("start")),
        "end": year(r.get("end")),
        "degrees": degrees,
        "lab": text(r.get("lab"), 120),
        "city": text(r.get("city"), 60),
        "sector": r.get("sector") if r.get("sector") in SEC else "",
        "org": text(r.get("org"), 80),
        "expertise": [x for x in (text(e, 40) for e in exp) if x][:8],
        "links": links,
        "photo": url(r.get("photo")),
        "note": text(r.get("note"), 240),
        "updated": date.today().isoformat(),
        "seed": False,
    }
    if a["start"] and a["end"] and a["end"] < a["start"]:
        fail("tahun selesai lebih awal dari tahun mulai")
    return a


def extract_json(body):
    m = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", body, re.S)
    raw = m.group(1) if m else None
    if raw is None:
        i, j = body.find("{"), body.rfind("}")
        if i < 0 or j <= i:
            fail("blok JSON tidak ditemukan di issue")
        raw = body[i:j + 1]
    try:
        return json.loads(raw)
    except json.JSONDecodeError as e:
        fail(f"JSON tidak valid: {e}")


def load_js():
    src = DATA.read_text(encoding="utf-8")
    m = re.search(r"KI\.alumni\s*=\s*(\[.*\])\s*;", src, re.S)
    if not m:
        fail("struktur data/alumni.js tidak dikenali")
    return src, m, json.loads(m.group(1))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--file", help="file JSON (hasil 'Salin data') sebagai pengganti ISSUE_BODY")
    args = ap.parse_args()

    if args.file:
        rec = json.loads(Path(args.file).read_text(encoding="utf-8"))
    else:
        body = os.environ.get("ISSUE_BODY", "")
        if not body.strip():
            fail("ISSUE_BODY kosong")
        if not re.search(r"-\s*\[[xX]\]", body):
            fail("kotak persetujuan publikasi belum dicentang")
        rec = extract_json(body)

    if rec.get("consent") is False:
        fail("persetujuan publikasi tidak diberikan")
    a = sanitize(rec)

    src, m, lst = load_js()
    for i, old in enumerate(lst):
        if old.get("id") == a["id"]:
            lst[i] = a
            action = "diperbarui"
            break
    else:
        lst.append(a)
        action = "ditambahkan"

    out = json.dumps(lst, ensure_ascii=False, indent=2)
    DATA.write_text(src[:m.start(1)] + out + src[m.end(1):], encoding="utf-8")
    print(f"OK: {a['name']} ({a['id']}) {action}. Total {len(lst)} alumni.")


if __name__ == "__main__":
    main()
