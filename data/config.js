/* =====================================================================
   KONFIGURASI SITUS — ubah nilai di bawah ini sesuai kebutuhan.
   Kosongkan ("") jika belum dipakai. Lihat README.md untuk panduan.
   ===================================================================== */
window.KI = window.KI || {};
KI.config = {
  /* Alamat situs setelah di-hosting, mis. "https://username.github.io/kuramae-indonesia/" */
  siteUrl: "",

  /* Email pengurus untuk kontak & pengiriman data alumni lewat email (opsional). */
  contactEmail: "",

  /* Repositori GitHub tempat situs ini di-hosting.
     Jika diisi, tombol "Kirim lewat GitHub" pada halaman Daftarkan Data aktif
     dan membuka formulir Issue yang sudah terisi otomatis. */
  github: { owner: "", repo: "kuramae-indonesia" },

  /* URL Web App Google Apps Script (lihat tools/apps-script.gs).
     Jika diisi: alumni dapat mengirim data tanpa akun GitHub, dan data yang
     sudah disetujui pengurus di Google Sheet ikut tampil di Database Alumni. */
  appsScriptUrl: "",

  /* Akun media sosial (opsional). */
  instagram: "",

  /* Informasi kas. Rekening hanya ditampilkan bila 'account' diisi. */
  treasury: {
    bank: "",
    account: "",
    holder: "",
    contactNote: { id: "Bendahara I: Citra (FKG UI) · Bendahara II: Firman Bagja Juangsa (FTMD ITB)",
                   en: "Treasurer I: Citra (FKG UI) · Treasurer II: Firman Bagja Juangsa (FTMD ITB)",
                   ja: "会計（第一）：Citra（インドネシア大学歯学部）・会計（第二）：Firman Bagja Juangsa（バンドン工科大学）" }
  }
};
