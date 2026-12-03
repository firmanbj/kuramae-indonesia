/* AGENDA & DOKUMENTASI KEGIATAN KURAMAE-INDONESIA
   date: "YYYY-MM-DD" (atau "YYYY-MM" / "YYYY" bila belum pasti) · end: tanggal selesai (opsional)
   type: gathering | lecture | zona | meeting | launch | assembly | milestone
   tentative: true → ditandai "Tentatif" · docs: true → tampil di halaman Kegiatan
   gallery: { dir, count } → foto di <dir>/NN.jpg dan <dir>/thumb/NN.jpg
   Semua teks boleh berupa string biasa atau objek { id, en, ja }. */
window.KI = window.KI || {};
KI.events = [
  {
    id: "2024-07-05-rapat-persiapan", date: "2024-07-05", type: "meeting", online: true,
    title: { id: "Rapat persiapan pembentukan asosiasi alumni", en: "Preparatory meeting for an alumni association", ja: "同窓会設立に向けた準備会議" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    summary: {
      id: "Pertemuan daring pertama: mengusulkan nama \"Kuramae Indonesia\", menyepakati struktur yang memadukan akademisi dan praktisi, serta rencana menyusun AD/ART dan mengundang perwakilan alumni dari berbagai daerah.",
      en: "First online meeting: proposed the name \"Kuramae Indonesia\", agreed on a structure combining academics and practitioners, and planned the articles of association and outreach to alumni across regions.",
      ja: "初のオンライン会合。「Kuramae Indonesia」の名称を提案し、学術界と実務家を組み合わせた体制、会則の作成、各地域の同窓生への呼びかけを話し合った。"
    }
  },
  {
    id: "2024-07-19-rapat-pendirian", date: "2024-07-19", time: "20.00–21.00 WIB", type: "meeting", online: true,
    title: { id: "Rapat pendirian Kuramae-Indonesia", en: "Founding meeting of Kuramae-Indonesia", ja: "インドネシア蔵前会 設立会議" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    summary: {
      id: "Dihadiri 19 peserta dari berbagai perguruan tinggi dan institusi di Indonesia dan Jepang. Nama Kuramae-Indonesia disepakati; Panut Mulyono terpilih sebagai Presiden, Farid Triawan sebagai Sekretaris Jenderal, dan Adiyudha Sadono sebagai Bendahara untuk masa bakti dua tahun.",
      en: "Attended by 19 participants from universities and institutions in Indonesia and Japan. The name Kuramae-Indonesia was agreed; Panut Mulyono was elected President, Farid Triawan Secretary General and Adiyudha Sadono Treasurer, for a two-year term.",
      ja: "インドネシアと日本の大学・機関から19名が参加。名称を「インドネシア蔵前会（Kuramae-Indonesia）」と決定し、会長にパヌット・ムリョノ、事務局長にファリド・トリアワン、会計にアディユダ・サドノを選出（任期2年）。"
    }
  },
  {
    id: "2024-08-08-kuramaekai-jakarta", date: "2024-08-08", time: "20.00–21.00 WIB", type: "meeting", online: true,
    title: { id: "Pertemuan dengan Kuramaekai Jakarta", en: "Meeting with Kuramaekai Jakarta", ja: "ジャカルタ蔵前会との会合" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    summary: {
      id: "Membahas hubungan dengan Kuramaekai Jakarta, komunitas alumni Tokyo Tech asal Jepang yang berkarya di Indonesia. Disepakati Kuramae-Indonesia menjadi payung seluruh alumni Tokyo Tech di Indonesia, sementara kegiatan Kuramaekai Jakarta (sōbetsukai, nomikai, golf) tetap berjalan dan terbuka bagi anggota Indonesia.",
      en: "Discussed the relationship with Kuramaekai Jakarta, the community of Japanese Tokyo Tech alumni working in Indonesia. Kuramae-Indonesia would serve as the umbrella for all Tokyo Tech alumni in Indonesia, while Kuramaekai Jakarta's activities (farewell parties, nomikai, golf) continue and are open to Indonesian members too.",
      ja: "インドネシアで働く日本人東工大卒業生の集まりであるジャカルタ蔵前会との関係について協議。インドネシア蔵前会を在インドネシア東工大同窓生全体の受け皿とし、ジャカルタ蔵前会の活動（送別会・飲み会・ゴルフ）は継続し、インドネシア人会員にも開かれたものとすることを確認した。"
    }
  },
  {
    id: "2024-08-12-general-lecture-masu", date: "2024-08-12", type: "lecture", docs: true,
    title: { id: "Kuliah umum Presiden Tokyo Tech, Kazuya Masu", en: "Public lecture by Tokyo Tech President Kazuya Masu", ja: "益一哉 東京工業大学学長 特別講演" },
    place: { id: "Sampoerna University, Jakarta", en: "Sampoerna University, Jakarta", ja: "サンポルナ大学（ジャカルタ）" },
    summary: {
      id: "General Lecture bertema \"Future of Higher Education in Science and Technology\" oleh Kazuya Masu, sekaligus Tokyo Tech Alumni and Friends Gathering di Jakarta. Rangkaian kunjungan Presiden Tokyo Tech ke UI, UGM, ITB, dan Sampoerna University pada 11–17 Agustus 2024 yang memperkenalkan Science Tokyo.",
      en: "A General Lecture on \"Future of Higher Education in Science and Technology\" by Kazuya Masu, together with the Tokyo Tech Alumni and Friends Gathering in Jakarta — part of the President's visit to UI, UGM, ITB and Sampoerna University on 11–17 August 2024 to introduce Science Tokyo.",
      ja: "益一哉学長による特別講演「Future of Higher Education in Science and Technology」と、ジャカルタでの東工大同窓生・関係者交流会。2024年8月11〜17日のインドネシア大学、ガジャ・マダ大学、バンドン工科大学、サンポルナ大学訪問の一環として、東京科学大学の誕生を紹介した。"
    },
    speakers: ["Kazuya Masu — President, Tokyo Institute of Technology"],
    stats: [{ value: "±170", label: { id: "alumni & tamu di gathering Jakarta, Yogyakarta, Bandung", en: "alumni & friends at the Jakarta, Yogyakarta and Bandung gatherings", ja: "ジャカルタ・ジョグジャカルタ・バンドンの交流会参加者" } }],
    gallery: { dir: "assets/img/gallery/2024-08-12-general-lecture", count: 12 },
    links: [{ label: { id: "Tokyo Tech News: kunjungan Presiden Masu ke Indonesia", en: "Tokyo Tech News: President Masu's visit to Indonesia", ja: "東工大ニュース：益学長のインドネシア訪問" }, url: "https://www.titech.ac.jp/english/news/2024/069942" }]
  },
  {
    id: "2024-08-14-launching", date: "2024-08-14", type: "launch", docs: true,
    title: { id: "Peluncuran resmi Kuramae-Indonesia", en: "Official launch of Kuramae-Indonesia", ja: "インドネシア蔵前会 設立式" },
    place: { id: "Gedung SGLC, Fakultas Teknik Universitas Gadjah Mada, Yogyakarta", en: "SGLC Building, Faculty of Engineering, Universitas Gadjah Mada, Yogyakarta", ja: "ガジャ・マダ大学工学部 SGLC棟（ジョグジャカルタ）" },
    summary: {
      id: "Kuramae-Indonesia diresmikan sebagai cabang luar negeri ke-14 Asosiasi Alumni Tokyo Tech, dihadiri Presiden Tokyo Tech Kazuya Masu. Panut Mulyono mendeklarasikan berdirinya cabang; pesan video dari Presiden Kuramae Kogyokai Kiyoto Ido dan Naoto Ohtake (calon Presiden Science Tokyo) turut diputar.",
      en: "Kuramae-Indonesia was inaugurated as the 14th overseas branch of the Tokyo Tech Alumni Association, with Tokyo Tech President Kazuya Masu in attendance. Panut Mulyono declared the branch open; video messages from Kuramae Kogyokai President Kiyoto Ido and Naoto Ohtake, inaugural President of Science Tokyo, were also shown.",
      ja: "東工大同窓会の14番目の海外支部としてインドネシア蔵前会が発足。益一哉学長が出席し、パヌット・ムリョノが設立を宣言した。蔵前工業会の井戸清人会長と、東京科学大学初代理事長となる大竹尚登からのビデオメッセージも上映された。"
    },
    speakers: ["Kazuya Masu — President, Tokyo Institute of Technology", "Panut Mulyono — President, Kuramae-Indonesia", "Muslikhin Hidayat — Vice Dean, FT UGM"],
    stats: [{ value: "14", label: { id: "cabang luar negeri ke-14 Asosiasi Alumni Tokyo Tech", en: "14th overseas branch of the Tokyo Tech Alumni Association", ja: "東工大同窓会 14番目の海外支部" } }],
    gallery: { dir: "assets/img/gallery/2024-08-14-launching", count: 14 },
    press: [
      { img: "assets/img/press/kr-yogya.jpg", label: "Kedaulatan Rakyat (KR Jogja)" },
      { img: "assets/img/press/jakarta-shimbun.jpg", label: "じゃかるた新聞 (Jakarta Shimbun)" }
    ],
    links: [
      { label: { id: "UGM: Asosiasi Alumni Tokyo Tech Indonesia diresmikan di FT UGM", en: "UGM: Tokyo Tech Indonesia Alumni Association launched at FT UGM", ja: "UGMニュース（英語）" }, url: "https://ugm.ac.id/en/news/tokyo-tech-indonesia-alumni-association-officially-launched-at-ugms-faculty-of-engineering/" },
      { label: { id: "UGM (Bahasa Indonesia)", en: "UGM (Indonesian)", ja: "UGMニュース（インドネシア語）" }, url: "https://ugm.ac.id/id/berita/asosiasi-alumni-tokyo-tech-indonesia-diresmikan-di-fakultas-teknik-ugm/" },
      { label: { id: "KR Jogja: Presiden Tokyo Tech Kunjungi UGM", en: "KR Jogja: Tokyo Tech President visits UGM", ja: "KR Jogja：東工大学長がUGMを訪問" }, url: "https://www.krjogja.com/kampus/1244977359/presiden-tokyo-tech-kunjungi-universitas-gadjah-mada" },
      { label: { id: "Tokyo Tech News (18 Sep 2024)", en: "Tokyo Tech News (18 Sep 2024)", ja: "東工大ニュース（2024年9月18日）" }, url: "https://www.titech.ac.jp/english/news/2024/069942" }
    ]
  },
  {
    id: "2024-09-20-rapat-kepengurusan", date: "2024-09-20", time: "20.30–21.30 WIB", type: "meeting", online: true,
    title: { id: "Rapat awal kepengurusan & pembentukan tim kerja", en: "First board meeting & working teams", ja: "初回役員会・作業部会の設置" },
    place: { id: "Daring (Google Meet)", en: "Online (Google Meet)", ja: "オンライン（Google Meet）" },
    summary: {
      id: "Membentuk tim kerja AD/ART, keanggotaan (kelompok Jepang, wilayah timur, wilayah barat), acara, serta website & logo. Dibahas pula arah badan hukum, pendataan anggota, dan gagasan kegiatan seperti bisnis-matching internal.",
      en: "Set up working teams for the articles of association, membership (Japanese, eastern and western groups), events, and the website & logo. Legal status, member records and activity ideas such as internal business matching were also discussed.",
      ja: "会則、会員（日本人・東部・西部グループ）、行事、ウェブサイト・ロゴの各作業部会を設置。法人格、会員名簿、会員間ビジネスマッチングなどの活動案も議論した。"
    }
  },
  {
    id: "2024-10-01-science-tokyo", date: "2024-10-01", type: "milestone",
    title: { id: "Berdirinya Institute of Science Tokyo", en: "Institute of Science Tokyo is established", ja: "東京科学大学 開学" },
    place: { id: "Tokyo, Jepang", en: "Tokyo, Japan", ja: "東京" },
    summary: {
      id: "Tokyo Institute of Technology dan Tokyo Medical and Dental University bergabung menjadi Institute of Science Tokyo (東京科学大学) — penggabungan pertama antar-universitas nasional berstatus Designated National University di Jepang.",
      en: "Tokyo Institute of Technology and Tokyo Medical and Dental University merged into Institute of Science Tokyo (東京科学大学) — the first merger between Designated National Universities in Japan.",
      ja: "東京工業大学と東京医科歯科大学が統合し、東京科学大学が誕生。指定国立大学法人同士の初の統合となった。"
    },
    links: [{ label: { id: "Science Tokyo: pengumuman pendirian", en: "Science Tokyo: establishment announcement", ja: "東京科学大学：開学のお知らせ" }, url: "https://www.isct.ac.jp/en/news/fqsr7lxwvnbe" }]
  },
  {
    id: "2024-11-10-zona-1", date: "2024-11-10", type: "zona", online: true, docs: true, series: 1,
    title: { id: "ZOnA #1 — Ngalor-ngidul Trend Fintech di Dunia", en: "ZOnA #1 — A ramble through global fintech trends", ja: "ZOnA 第1回 — 世界のフィンテック動向" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    speakers: ["Zalfany Urfianto"],
    summary: {
      id: "Sesi perdana ZOnA (Zemi On Air): obrolan santai tentang tren teknologi finansial global, sistem pembayaran, dan jaringannya.",
      en: "The first ZOnA (Zemi On Air) session: a relaxed talk on global financial-technology trends, payment schemes and networks.",
      ja: "ZOnA（ゼミ・オン・エア）初回。世界のフィンテック、決済スキームとネットワークについての気軽なトーク。"
    },
    gallery: { dir: "assets/img/gallery/zona", count: 2, start: 1 }
  },
  {
    id: "2024-12-21-zona-2", date: "2024-12-21", type: "zona", online: true, docs: true, series: 2,
    title: { id: "ZOnA #2 — Program Energi Nuklir Menuju Swasembada Energi dan NZE 2060", en: "ZOnA #2 — Nuclear energy for energy self-sufficiency and NZE 2060", ja: "ZOnA 第2回 — エネルギー自給とNZE 2060に向けた原子力" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    speakers: ["Sidik Permana (FMIPA ITB)"],
    summary: {
      id: "Peta jalan kontribusi energi nuklir bagi program Net Zero Emission 2060 Indonesia, dari tahap 2023–2025 hingga 2060 dan seterusnya.",
      en: "A roadmap for nuclear energy's contribution to Indonesia's Net Zero Emission 2060 programme, from 2023–2025 to 2060 and beyond.",
      ja: "インドネシアの2060年ネットゼロ目標に向けた原子力の貢献ロードマップ（2023〜2025年から2060年以降まで）。"
    },
    gallery: { dir: "assets/img/gallery/zona", count: 2, start: 3 }
  },
  {
    id: "2025-02-15-zona-3", date: "2025-02-15", type: "zona", online: true, docs: true, series: 3,
    title: { id: "ZOnA #3 — Potensi dan Tantangan Pengembangan Talenta IT di Indonesia", en: "ZOnA #3 — Potential and challenges of developing IT talent in Indonesia", ja: "ZOnA 第3回 — インドネシアにおけるIT人材育成の可能性と課題" },
    place: { id: "Daring (Zoom)", en: "Online (Zoom)", ja: "オンライン（Zoom）" },
    speakers: ["Hary Budiarto"],
    summary: {
      id: "Diskusi tentang peluang dan tantangan menyiapkan talenta digital Indonesia.",
      en: "A discussion of the opportunities and challenges in preparing Indonesia's digital talent.",
      ja: "インドネシアのデジタル人材育成の機会と課題についての討論。"
    },
    poster: "assets/img/posters/zona-3.jpg",
    gallery: { dir: "assets/img/gallery/zona", count: 1, start: 5 }
  },
  {
    id: "2025-07-12-alumni-gathering", date: "2025-07-12", time: "12.00–15.00 WIB", type: "gathering", docs: true,
    title: { id: "Lunch Gathering & Networking — satu tahun Kuramae-Indonesia", en: "Lunch Gathering & Networking — Kuramae-Indonesia's first anniversary", ja: "昼食交流会 — インドネシア蔵前会 設立1周年" },
    place: { id: "Student Union Hall, Sampoerna University, Jakarta", en: "Student Union Hall, Sampoerna University, Jakarta", ja: "サンポルナ大学 Student Union Hall（ジャカルタ）" },
    summary: {
      id: "Alumni gathering Science Tokyo pertama di Indonesia, dihadiri President & CEO Science Tokyo Naoto Ohtake dan Executive Vice President for Global Affairs Jun-ichi Takada. Sambutan oleh Provost Sampoerna University Surya D. Liman, Dirjen Fauzan Adziman, dan Sri Angky Soekanto, ditutup oleh Panut Mulyono.",
      en: "Science Tokyo's first alumni gathering in Indonesia, attended by President and CEO Naoto Ohtake and Executive Vice President for Global Affairs Jun-ichi Takada. Remarks by Sampoerna University Provost Surya D. Liman, Director General Fauzan Adziman and Sri Angky Soekanto; closing by Panut Mulyono.",
      ja: "東京科学大学として初のインドネシア同窓会。大竹尚登理事長、高田潤一理事・副学長（国際担当）が出席。サンポルナ大学のスルヤ・リマン副学長、ファウザン・アジマン総局長、スリ・アンキー・スカントが挨拶し、パヌット・ムリョノ会長が閉会の辞を述べた。"
    },
    speakers: ["Naoto Ohtake — President and CEO, Institute of Science Tokyo", "Jun-ichi Takada — Executive Vice President for Global Affairs", "Surya D. Liman — Provost, Sampoerna University", "Fauzan Adziman — Director General, Kemdiktisaintek", "Sri Angky Soekanto — former Dean of Dentistry, Universitas Indonesia", "Panut Mulyono — President, Kuramae-Indonesia"],
    stats: [
      { value: "43", label: { id: "alumni hadir", en: "alumni attended", ja: "名の同窓生が参加" } },
      { value: "33", label: { id: "alumni Tokyo Tech", en: "former Tokyo Tech", ja: "東工大出身" } },
      { value: "10", label: { id: "alumni TMDU", en: "former TMDU", ja: "医科歯科大出身" } }
    ],
    gallery: { dir: "assets/img/gallery/2025-07-12-gathering", count: 11 },
    links: [{ label: { id: "Science Tokyo News (15 Agustus 2025)", en: "Science Tokyo News (15 August 2025)", ja: "東京科学大学ニュース（2025年8月15日）" }, url: "https://www.isct.ac.jp/en/news/536m5d225dsi" }]
  },
  {
    id: "2026-11-27-general-lecture-obara", date: "2026-11-27", time: "09.00–11.00 WIB", type: "lecture",
    title: { id: "General Lecture in Engineering and Technology — Toru Obara", en: "General Lecture in Engineering and Technology — Toru Obara", ja: "工学・技術特別講演 — 小原徹" },
    place: { id: "Faculty of Engineering and Technology, Sampoerna University, Jakarta", en: "Faculty of Engineering and Technology, Sampoerna University, Jakarta", ja: "サンポルナ大学 工学技術学部（ジャカルタ）" },
    summary: {
      id: "Kuliah \"Transdisciplinary Science and Engineering: The New Energy Era\" oleh Toru Obara, didahului presentasi program internasional, pertukaran, dan pascasarjana Science Tokyo. Kegiatan mitra sehari sebelum General Assembly.",
      en: "Lecture \"Transdisciplinary Science and Engineering: The New Energy Era\" by Toru Obara, preceded by a presentation on Science Tokyo's international, exchange and graduate programmes. A partner event the day before the General Assembly.",
      ja: "小原徹による講演「Transdisciplinary Science and Engineering: The New Energy Era」。東京科学大学の国際・交換留学・大学院プログラムの紹介も行われた。総会前日の連携行事。"
    },
    speakers: ["Toru Obara — Institute of Science Tokyo"]
  },
  {
    id: "2026-11-28-general-assembly", date: "2026-11-28", time: "11.00–16.00 WIB", type: "assembly", docs: true,
    title: { id: "General Lecture, Alumni Gathering & General Assembly 2026", en: "General Lecture, Alumni Gathering & General Assembly 2026", ja: "2026年 特別講演・同窓会・総会" },
    place: { id: "Auditorium 1215 Lt. 2, Gedung SBM Utama, Kampus Ganesha ITB, Bandung", en: "Auditorium 1215 (2nd floor), SBM Main Building, ITB Ganesha Campus, Bandung", ja: "バンドン工科大学 ガネシャ・キャンパス SBM本館2階 講堂1215" },
    summary: {
      id: "Lunch gathering, sambutan ITB dan Fauzan Adziman, presentasi GSEP serta kuliah umum Toru Obara, dilanjutkan General Assembly. GA menerima laporan pertanggungjawaban 2024–2026, memilih pengurus 2026–2028 yang dipimpin Sidik Permana, mengamanahkan revisi AD/ART agar Kuramae-Indonesia menjadi organisasi payung alumni Tokyo Tech, TMDU, dan Science Tokyo, serta menghimpun Rp6.697.000 sebagai modal awal kas.",
      en: "A lunch gathering, remarks from ITB and Fauzan Adziman, a GSEP presentation and public lecture by Toru Obara, then the General Assembly. The GA accepted the 2024–2026 accountability report, elected the 2026–2028 board led by Sidik Permana, mandated a revision of the articles so Kuramae-Indonesia becomes the umbrella for Tokyo Tech, TMDU and Science Tokyo alumni, and raised Rp6,697,000 as the treasury's starting fund.",
      ja: "昼食交流会、ITBおよびファウザン・アジマン総局長の挨拶、小原徹によるGSEP紹介と特別講演の後、総会を開催。2024–2026年度の活動報告を承認し、シディック・ペルマナを会長とする2026–2028年度役員を選出。東工大・医科歯科大・科学大の同窓生を包括する組織とするための会則改定を決議し、会の基金として6,697,000ルピアの寄付が集まった。"
    },
    speakers: ["Toru Obara — Institute of Science Tokyo", "Fauzan Adziman — Director General of Research and Development, Kemdiktisaintek", "Panut Mulyono — President, Kuramae-Indonesia", "Farid Triawan — Secretary General, Kuramae-Indonesia"],
    stats: [
      { value: "2026–2028", label: { id: "pengurus baru terpilih", en: "new board elected", ja: "新役員を選出" } },
      { value: "Rp6,7 jt", label: { id: "modal awal kas sukarela", en: "voluntary starting fund", ja: "会の基金（寄付）" } }
    ],
    gallery: { dir: "assets/img/gallery/2026-11-28-general-assembly", count: 20 },
    poster: "assets/img/posters/ga-2026.jpg",
    links: [{ label: { id: "Lihat susunan pengurus 2026–2028", en: "See the 2026–2028 board", ja: "2026–2028年度役員" }, url: "pengurus.html" }, { label: { id: "Lihat kas organisasi", en: "See the treasury", ja: "会計を見る" }, url: "kas.html" }]
  },

  /* ---- Usulan agenda 2027 (tentatif, berdasarkan amanah GA 2026) ---- */
  {
    id: "2027-raker-pengurus", date: "2027", type: "meeting", tentative: true,
    title: { id: "Rapat kerja pengurus 2026–2028 & kalender kegiatan tahunan", en: "2026–2028 board planning meeting & annual calendar", ja: "2026–2028年度役員 事業計画会議・年間行事計画" },
    place: { id: "Menyusul", en: "To be announced", ja: "未定" },
    summary: { id: "Menyusun program kerja, pembagian divisi, dan kalender kegiatan tahunan sesuai amanah General Assembly.", en: "Drawing up the work programme, divisions and an annual activity calendar as mandated by the General Assembly.", ja: "総会の決議に基づき、事業計画、担当部会、年間行事計画を策定する。" }
  },
  {
    id: "2027-ad-art", date: "2027", type: "meeting", tentative: true,
    title: { id: "Pembahasan & pengesahan revisi AD/ART", en: "Review and adoption of the revised articles (AD/ART)", ja: "会則改定案の審議・承認" },
    place: { id: "Menyusul", en: "To be announced", ja: "未定" },
    summary: { id: "Menyempurnakan AD/ART agar mencakup alumni Tokyo Tech, TMDU, dan Science Tokyo, serta mengatur pengakuan komunitas alumni berbasis disiplin atau profesi.", en: "Finalising the articles to cover Tokyo Tech, TMDU and Science Tokyo alumni and to recognise discipline- or profession-based alumni groups.", ja: "東工大・医科歯科大・科学大の同窓生を包括し、分野・職業別の同窓グループの承認手続きを定める会則改定。" }
  },
  {
    id: "2027-zona-lanjutan", date: "2027", type: "zona", tentative: true, online: true,
    title: { id: "ZOnA seri lanjutan", en: "ZOnA — next sessions", ja: "ZOnA 次回以降" },
    place: { id: "Daring", en: "Online", ja: "オンライン" },
    summary: { id: "Melanjutkan forum berbagi pengetahuan antaralumni lintas bidang — teknik, sains, kedokteran, dan kedokteran gigi. Usulan topik dan narasumber dapat disampaikan ke pengurus.", en: "Continuing the cross-disciplinary knowledge-sharing forum — engineering, science, medicine and dentistry. Topic and speaker suggestions are welcome.", ja: "工学・理学・医学・歯学をまたぐ知識共有の場を継続。テーマや講師の推薦を歓迎します。" }
  },
  {
    id: "2027-gathering", date: "2027", type: "gathering", tentative: true,
    title: { id: "Alumni gathering tahunan Kuramae-Indonesia", en: "Kuramae-Indonesia annual alumni gathering", ja: "インドネシア蔵前会 年次交流会" },
    place: { id: "Menyusul", en: "To be announced", ja: "未定" },
    summary: { id: "Pertemuan tahunan alumni Tokyo Tech, TMDU, dan Science Tokyo, didukung kas sukarela untuk acara luring.", en: "The yearly in-person gathering of Tokyo Tech, TMDU and Science Tokyo alumni, supported by the voluntary treasury.", ja: "東工大・医科歯科大・科学大の同窓生が集う年次交流会。会の基金（寄付）で運営します。" }
  }
];
