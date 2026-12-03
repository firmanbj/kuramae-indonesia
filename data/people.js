/* PENGURUS KURAMAE-INDONESIA
   role: kunci di assets/js/i18n.js (role.*) · alumni: id di data/alumni.js (opsional, untuk tautan profil) */
window.KI = window.KI || {};
KI.boards = [
  {
    period: "2026–2028", current: true,
    source: { id: "Notulen General Assembly, 28 November 2026", en: "Minutes of the General Assembly, 28 November 2026", ja: "2026年11月28日 総会議事録" },
    executive: [
      { role: "chair", name: "Sidik Permana", org: "FMIPA ITB", inst: "tokyotech", alumni: "sidik-permana" },
      { role: "secgen", name: "Radon Dhelika", org: "FT UI", inst: "tokyotech", alumni: "radon-dhelika" },
      { role: "treasurer1", name: "Citra", org: "FKG UI", inst: "tmdu" },
      { role: "treasurer2", name: "Firman Bagja Juangsa", org: "FTMD ITB", inst: "tokyotech", alumni: "firman-bagja-juangsa" }
    ],
    trustees: {
      chair: { role: "trusteeChair", name: "Panut Mulyono", org: "UGM", inst: "tokyotech", photo: "assets/img/people/panut-mulyono.jpg", alumni: "panut-mulyono" },
      members: [
        { name: "Fauzan Adziman", org: "Dirjen Riset dan Pengembangan, Kemdiktisaintek RI", inst: "tokyotech", photo: "assets/img/people/fauzan-adziman.jpg", alumni: "fauzan-adziman" },
        { name: "Farid Triawan", org: "Universitas Sampoerna", inst: "tokyotech", photo: "assets/img/people/farid-triawan.jpg", alumni: "farid-triawan" },
        { name: "Azhari Sastranegara", org: "NSK", inst: "tokyotech" },
        { name: "Nurtami Soedarsono", org: "FKG UI", inst: "tmdu", alumni: "nurtami-soedarsono" },
        { name: "Topan Setiadipura", org: "BRIN", inst: "tokyotech" },
        { name: "Fakhruddin", org: "Universitas Hasanuddin", inst: "tokyotech" },
        { name: "Pribadi Mumpuni Adhi", org: "Politeknik Negeri Jakarta", inst: "tokyotech", alumni: "pribadi-mumpuni-adhi" },
        { name: "Rohmad Yudi Utomo", org: "UGM", inst: "tokyotech" }
      ]
    }
  },
  {
    period: "2024–2026", current: false,
    source: { id: "Minutes of Meeting pendirian, 19 Juli 2024", en: "Founding minutes, 19 July 2024", ja: "2024年7月19日 設立会議議事録" },
    executive: [
      { role: "president", name: "Panut Mulyono", org: "UGM", inst: "tokyotech", photo: "assets/img/people/panut-mulyono.jpg", alumni: "panut-mulyono" },
      { role: "secgen", name: "Farid Triawan", org: "Sampoerna University", inst: "tokyotech", photo: "assets/img/people/farid-triawan.jpg", alumni: "farid-triawan" },
      { role: "treasurer", name: "Adiyudha Sadono", org: "PT Sinar Sari Energina", inst: "tokyotech" }
    ],
    trustees: {
      chair: { role: "trusteeChair", name: "Sidik Permana", org: "ITB", inst: "tokyotech", alumni: "sidik-permana",
               note: { id: "Penandatangan AD/ART 27 September 2024", en: "Signatory of the articles of 27 September 2024", ja: "2024年9月27日付会則に署名" } },
      members: []
    }
  }
];

/* Tim kerja awal (rapat 20 September 2024) */
KI.taskforces2024 = [
  { team: { id: "AD/ART & tata kelola", en: "Articles & governance", ja: "会則・運営" }, members: ["Farid Triawan", "Arie Wahyu", "Firman B. Juangsa", "Muhammad Fajar"] },
  { team: { id: "Keanggotaan", en: "Membership", ja: "会員" }, members: ["Vektor Dewanto", "Adiyudha Sadono"] },
  { team: { id: "Acara", en: "Events", ja: "行事" }, members: ["Muhammad Fajar", "Sri Hastuty", "Firman B. Juangsa"] },
  { team: { id: "Website & logo", en: "Website & logo", ja: "ウェブサイト・ロゴ" }, members: ["Bayu Indrawan", "Dani Prasetyawan"] }
];

/* Peserta rapat pendirian 19 Juli 2024 (sesuai Minutes of Meeting bertanda tangan) */
KI.founders = [
  ["Panut Mulyono", "UGM"], ["Farid Triawan", "Sampoerna University"], ["Sidik Permana", "ITB"],
  ["Harus Laksana Guntur", "ITS"], ["Adiyudha Sadono", "PT Sinar Sari Energina"], ["Firman Bagja Juangsa", "ITB"],
  ["Rohmad Yudi Utomo", "UGM"], ["Dhany Arifianto", "ITS"], ["M. Suryanegara", "UI"],
  ["Meifal Rusli", "Universitas Andalas"], ["Yudi Azis", "Universitas Padjadjaran"], ["Pramatadie", "Universitas Hasanuddin"],
  ["Fakhruddin", "Universitas Hasanuddin"], ["Ismail", "IAEA"], ["Trio Adiono", "ITB"],
  ["Adiya R. Kartadikaria", "ITB"], ["Sri Hastuty", "Universitas Pertamina"], ["Chastine Fatichah", "ITS"],
  ["Ghiffari Nasution", "PPI Tokodai"]
];
