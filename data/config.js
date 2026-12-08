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
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbyc9m21WrNAyDQITC_RI7UeHp0nfupXnQ84fnXgNnuo9myzlKuK3iRNi7Ztj-APOZJb/exec",

  /* OAuth Client ID Google untuk login pengurus di admin.html (Sign in with Google).
     Isi juga nilai yang sama di Script properties Apps Script → GOOGLE_CLIENT_ID. */
  googleClientId: "",

  /* Akun media sosial (opsional). */
  instagram: ""
};
