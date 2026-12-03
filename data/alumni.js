/* DATABASE ALUMNI KURAMAE-INDONESIA
   - Bagian di antara "KI.alumni =" dan "];" harus JSON valid (tanda kutip ganda, tanpa koma di akhir),
     karena juga dibaca otomatis oleh tools/alumni_from_issue.py (GitHub Actions).
   - inst: "tokyotech" | "tmdu" | "sciencetokyo";  expat: true untuk alumni Jepang/WNA yang berkarya di Indonesia
   - degrees[].level: S1 S2 S3 RS (riset/kenkyusei) EX (pertukaran) PD (pascadoktoral) VR (tamu) ST (dosen/staf)
   - sector: academia | government | industry | research | health | entrepreneur | other
   - links: linkedin, web, profile, scholar, orcid, researchgate, sinta, other
   - name: nama tanpa gelar (dipakai di seluruh situs); title: nama lengkap dengan gelar,
     mis. "Dr.Eng. Siti Rahmawati, S.T., M.T." — hanya ditampilkan di direktori alumni.
   - seed: true = data awal dari sumber publik, menunggu konfirmasi pemilik data. */
window.KI = window.KI || {};
KI.alumni = [
  {
    "id": "panut-mulyono",
    "name": "Panut Mulyono",
    "nameLocal": "パヌット・ムリョノ",
    "title": "Prof. Ir. Panut Mulyono, M.Eng., D.Eng., IPU, ASEAN Eng.",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": 1993,
    "degrees": [
      {
        "level": "S2",
        "field": "",
        "year": 1990
      },
      {
        "level": "S3",
        "field": "",
        "year": 1993
      }
    ],
    "lab": "",
    "city": "Yogyakarta",
    "sector": "academia",
    "org": "Universitas Gadjah Mada",
    "expertise": [
      "Chemical engineering"
    ],
    "links": {
      "profile": "https://chemeng.ugm.ac.id/?p=2443"
    },
    "photo": "assets/img/people/panut-mulyono.jpg",
    "note": {
      "id": "Rektor UGM 2017–2022. Presiden pertama Kuramae-Indonesia (2024–2026), kini Ketua Dewan Pembina. Disertasi: Concentration Difference Heat Pump Using Fusion and Freezing Processes.",
      "en": "Rector of UGM 2017–2022. First President of Kuramae-Indonesia (2024–2026), now Chair of the Board of Trustees. Dissertation: Concentration Difference Heat Pump Using Fusion and Freezing Processes.",
      "ja": "ガジャ・マダ大学学長（2017–2022年）。インドネシア蔵前会初代会長（2024–2026年）、現評議員会議長。博士論文：Concentration Difference Heat Pump Using Fusion and Freezing Processes。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "farid-triawan",
    "name": "Farid Triawan",
    "nameLocal": "",
    "title": "Ir. Farid Triawan, Dr.Eng.",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": 2018,
    "degrees": [
      {
        "level": "S2",
        "field": "Mechanical Engineering",
        "year": null
      },
      {
        "level": "S3",
        "field": "Mechanical Engineering",
        "year": null
      },
      {
        "level": "ST",
        "field": "GSEP, Dept. of Transdisciplinary Science and Engineering",
        "year": 2018
      }
    ],
    "lab": "",
    "city": "Jakarta",
    "sector": "academia",
    "org": "Sampoerna University",
    "expertise": [
      "Solid mechanics",
      "Cavitation erosion",
      "Fracture mechanics"
    ],
    "links": {
      "profile": "https://www.tse.ens.titech.ac.jp/~gsep/?p=1339"
    },
    "photo": "assets/img/people/farid-triawan.jpg",
    "note": {
      "id": "Sekretaris Jenderal Kuramae-Indonesia 2024–2026 dan anggota Dewan Pembina 2026–2028. Juga specially appointed associate professor di Science Tokyo.",
      "en": "Secretary General of Kuramae-Indonesia 2024–2026 and Trustee 2026–2028. Also a specially appointed associate professor at Science Tokyo.",
      "ja": "インドネシア蔵前会 事務局長（2024–2026年）、評議員（2026–2028年）。東京科学大学 特任准教授。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "sidik-permana",
    "name": "Sidik Permana",
    "nameLocal": "",
    "title": "Prof. Dr.Eng. Sidik Permana, M.Eng.",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": 2007,
    "degrees": [
      {
        "level": "S2",
        "field": "Nuclear Engineering",
        "year": 2004
      },
      {
        "level": "S3",
        "field": "Nuclear Engineering",
        "year": 2007
      }
    ],
    "lab": "",
    "city": "Bandung",
    "sector": "academia",
    "org": "FMIPA ITB",
    "expertise": [
      "Nuclear engineering",
      "Reactor physics",
      "Net zero emission"
    ],
    "links": {
      "profile": "https://itb.ac.id/staf/profil/sidik-permana"
    },
    "photo": "assets/img/people/sidik-permana.jpg",
    "note": {
      "id": "Ketua Umum Kuramae-Indonesia 2026–2028. Narasumber ZOnA seri ke-2 tentang energi nuklir dan NZE 2060.",
      "en": "President of Kuramae-Indonesia 2026–2028. Speaker at the 2nd ZOnA session on nuclear energy and NZE 2060.",
      "ja": "インドネシア蔵前会 会長（2026–2028年）。第2回ZOnAで原子力とNZE 2060について講演。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "fauzan-adziman",
    "name": "Fauzan Adziman",
    "nameLocal": "",
    "title": "Dr. Fauzan Adziman, S.T., M.Eng.",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": null,
    "degrees": [
      {
        "level": "S2",
        "field": "Mechanical and Control Engineering",
        "year": null
      }
    ],
    "lab": "",
    "city": "Jakarta",
    "sector": "government",
    "org": "Kemdiktisaintek RI",
    "expertise": [
      "Research policy",
      "Mechanical engineering"
    ],
    "links": {
      "linkedin": "https://uk.linkedin.com/in/mfadziman"
    },
    "photo": "assets/img/people/fauzan-adziman.jpg",
    "note": {
      "id": "Direktur Jenderal Riset dan Pengembangan, Kemdiktisaintek RI; anggota Dewan Pembina 2026–2028. Semasa di Tokyo Tech aktif di PPI Tokodai (2005) dan menerima Miura Award JSME.",
      "en": "Director General of Research and Development, Ministry of Higher Education, Science and Technology; Trustee 2026–2028. At Tokyo Tech he was active in the Indonesian student association (2005) and received the JSME Miura Award.",
      "ja": "インドネシア高等教育・科学技術省 研究開発総局長、評議員（2026–2028年）。東工大在学中はインドネシア留学生協会で活動（2005年）、日本機械学会三浦賞を受賞。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "radon-dhelika",
    "name": "Radon Dhelika",
    "nameLocal": "",
    "title": "Dr. Radon Dhelika",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": 2015,
    "degrees": [
      {
        "level": "S2",
        "field": "Electro-mechanical systems",
        "year": 2012
      },
      {
        "level": "S3",
        "field": "Electro-mechanical systems",
        "year": 2015
      }
    ],
    "lab": "",
    "city": "Depok",
    "sector": "academia",
    "org": "Universitas Indonesia",
    "expertise": [
      "Mechatronics",
      "Sensors"
    ],
    "links": {
      "profile": "https://scholar.ui.ac.id/en/persons/radon-dhelika/"
    },
    "photo": "assets/img/people/radon-dhelika.jpg",
    "note": {
      "id": "Sekretaris Jenderal Kuramae-Indonesia 2026–2028.",
      "en": "Secretary General of Kuramae-Indonesia 2026–2028.",
      "ja": "インドネシア蔵前会 事務局長（2026–2028年）。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "pribadi-mumpuni-adhi",
    "name": "Pribadi Mumpuni Adhi",
    "nameLocal": "",
    "title": "Dr.Eng. Pribadi Mumpuni Adhi",
    "inst": "tokyotech",
    "expat": false,
    "start": 2013,
    "end": 2018,
    "degrees": [
      {
        "level": "S2",
        "field": "Nuclear Engineering",
        "year": 2015
      },
      {
        "level": "S3",
        "field": "Nuclear Engineering",
        "year": 2018
      }
    ],
    "lab": "",
    "city": "Depok",
    "sector": "academia",
    "org": "Politeknik Negeri Jakarta",
    "expertise": [
      "Nuclear engineering",
      "Lead-bismuth eutectic",
      "Oxygen sensors"
    ],
    "links": {
      "web": "https://sites.google.com/mesin.pnj.ac.id/prib/my-profile"
    },
    "photo": "",
    "note": {
      "id": "Anggota Dewan Pembina 2026–2028.",
      "en": "Trustee 2026–2028.",
      "ja": "評議員（2026–2028年）。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "firman-bagja-juangsa",
    "name": "Firman Bagja Juangsa",
    "nameLocal": "",
    "title": "Dr.Eng. Firman Bagja Juangsa, S.T., M.Eng.",
    "inst": "tokyotech",
    "expat": false,
    "start": null,
    "end": null,
    "degrees": [
      {
        "level": "S3",
        "field": "",
        "year": null
      }
    ],
    "lab": "",
    "city": "Bandung",
    "sector": "academia",
    "org": "FTMD ITB",
    "expertise": [],
    "links": {
      "profile": "https://ke.ftmd.itb.ac.id/?p=728"
    },
    "photo": "assets/img/people/firman-bagja-juangsa.jpg",
    "note": {
      "id": "Bendahara II Kuramae-Indonesia 2026–2028.",
      "en": "Treasurer II of Kuramae-Indonesia 2026–2028.",
      "ja": "インドネシア蔵前会 会計（第二）（2026–2028年）。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "nurtami-soedarsono",
    "name": "Nurtami Soedarsono",
    "nameLocal": "",
    "title": "drg. Nurtami Soedarsono, Ph.D.",
    "inst": "tmdu",
    "expat": false,
    "start": 2001,
    "end": 2006,
    "degrees": [
      {
        "level": "S3",
        "field": "Molecular Pathology",
        "year": 2006
      }
    ],
    "lab": "",
    "city": "Jakarta",
    "sector": "academia",
    "org": "FKG Universitas Indonesia",
    "expertise": [
      "Oral biology",
      "Molecular pathology"
    ],
    "links": {
      "profile": "https://scholar.ui.ac.id/en/persons/nurtami/",
      "other": "https://en.wikipedia.org/wiki/Nurtami_Soedarsono"
    },
    "photo": "assets/img/people/nurtami-soedarsono.jpg",
    "note": {
      "id": "Anggota Dewan Pembina 2026–2028.",
      "en": "Trustee 2026–2028.",
      "ja": "評議員（2026–2028年）。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "sri-angky-soekanto",
    "name": "Sri Angky Soekanto",
    "nameLocal": "",
    "title": "drg. Sri Angky Soekanto, Ph.D., PBO",
    "inst": "tmdu",
    "expat": false,
    "start": null,
    "end": null,
    "degrees": [],
    "lab": "",
    "city": "Jakarta",
    "sector": "academia",
    "org": "FKG Universitas Indonesia",
    "expertise": [
      "Oral biology",
      "Dental education"
    ],
    "links": {
      "profile": "https://scholar.ui.ac.id/en/persons/sri-angky-soekanto/"
    },
    "photo": "assets/img/people/sri-angky-soekanto.jpg",
    "note": {
      "id": "Mantan Dekan FKG UI dan mantan Presiden South East Asia Association for Dental Education (SEAADE). Memberi sambutan pada gathering 12 Juli 2025.",
      "en": "Former Dean of Dentistry, Universitas Indonesia, and former President of the South East Asia Association for Dental Education (SEAADE). Gave remarks at the 12 July 2025 gathering.",
      "ja": "インドネシア大学歯学部 元学部長、東南アジア歯科教育学会（SEAADE）元会長。2025年7月12日の交流会で挨拶。"
    },
    "updated": "2026-12-03",
    "seed": true
  },
  {
    "id": "citra-kusumasari",
    "name": "Citra Kusumasari",
    "nameLocal": "",
    "title": "drg. Citra Kusumasari, Sp.KG., Subsp. KR(K), Ph.D.",
    "inst": "tmdu",
    "expat": false,
    "start": null,
    "end": null,
    "degrees": [],
    "lab": "",
    "city": "Jakarta",
    "sector": "academia",
    "org": "FKG Universitas Indonesia",
    "expertise": [
      "Conservative dentistry"
    ],
    "links": {
      "profile": "https://scholar.ui.ac.id/en/persons/citra-kusumasari/"
    },
    "photo": "assets/img/people/citra-kusumasari.jpg",
    "note": {
      "id": "Bendahara I Kuramae-Indonesia periode 2026–2028. Departemen Konservasi Gigi, FKG UI.",
      "en": "Treasurer I of Kuramae-Indonesia, 2026–2028. Department of Conservative Dentistry, Faculty of Dentistry, Universitas Indonesia.",
      "ja": "インドネシア蔵前会 会計（2026–2028年度）。インドネシア大学歯学部 保存修復学講座。"
    },
    "updated": "2026-12-04",
    "seed": true
  }
];
