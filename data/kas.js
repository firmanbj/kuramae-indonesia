/* KAS KURAMAE-INDONESIA (sukarela, untuk kegiatan luring)
   Tambahkan satu baris per transaksi. type: "in" (masuk) atau "out" (keluar). amount dalam Rupiah (angka bulat).
   ref: dokumen acuan; proof: tautan bukti (opsional, mis. foto nota di Google Drive). */
window.KI = window.KI || {};
KI.kas = {
  updated: "2026-11-28",
  transactions: [
    {
      date: "2026-11-28", type: "in", amount: 6697000,
      desc: {
        id: "Penggalangan dana sukarela peserta dan panitia General Assembly 2026 — modal awal kas",
        en: "Voluntary fundraising among participants and committee at the 2026 General Assembly — starting fund",
        ja: "2026年総会における参加者・運営委員からの寄付（会の基金の原資）"
      },
      ref: { id: "Notulen GA, 28 Nov 2026", en: "GA minutes, 28 Nov 2026", ja: "総会議事録（2026年11月28日）" },
      proof: ""
    }
  ]
};
