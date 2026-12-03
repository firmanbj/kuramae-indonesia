# Situs Kuramae-Indonesia

Situs statis (HTML + CSS + JavaScript murni, tanpa *build step*) untuk **Kuramae-Indonesia** — asosiasi alumni Tokyo Institute of Technology, Tokyo Medical and Dental University, dan Institute of Science Tokyo di Indonesia. Tiga bahasa (Indonesia, English, 日本語), warna dan tipografi mengikuti web Science Tokyo, dan siap di-hosting gratis di **GitHub Pages**.

> Situs ini independen dan bukan situs resmi Institute of Science Tokyo. Jangan memakai logo resmi universitas tanpa izin.

## Isi

| Halaman | Isi |
|---|---|
| `index.html` | Beranda: carousel foto, ringkasan, tiga klaster, kegiatan terbaru, agenda |
| `tentang.html` | Profil, makna nama & logo, tujuan & kegiatan (AD/ART), keanggotaan, arah GA 2026, FAQ |
| `sejarah.html` | Lini masa Tokyo Tech (1881), TMDU (1928), Science Tokyo (2024), Kuramae-Indonesia, sumber |
| `pengurus.html` | Pengurus 2026–2028, Dewan Pembina, struktur, pengurus 2024–2026, tim kerja, 19 pendiri |
| `kegiatan.html` | Dokumentasi kegiatan (galeri foto + lightbox, narasumber, liputan) dan seri ZOnA |
| `jadwal.html` | Agenda lalu & mendatang: filter, tampilan daftar/kalender, unduh `.ics` |
| `alumni.html` | Database alumni: pencarian, filter, mesin waktu kampus (siapa saja yang di kampus pada tahun terpilih), kartu/lini masa/tabel, profil |
| `daftar.html` | Formulir alumni menambah/memperbarui data sendiri (dengan pratinjau kartu) |
| `kas.html` | Kas sukarela: saldo, KPI, grafik (otomatis bila ≥ 2 tanggal transaksi), buku kas, cara berkontribusi |
| `404.html` | Halaman tidak ditemukan |

Struktur folder:

```
data/        ← SEMUA ISI yang rutin diperbarui (tanpa menyentuh HTML)
  config.js    pengaturan situs (email, GitHub, Apps Script, rekening kas)
  alumni.js    database alumni
  events.js    agenda & dokumentasi kegiatan
  people.js    pengurus, dewan pembina, tim kerja, pendiri
  kas.js       transaksi kas
assets/css/style.css   sistem desain
assets/js/             i18n.js (teks antarmuka 3 bahasa), site.js (inti), skrip per halaman
assets/img/            logo, foto kegiatan (gallery/…/NN.jpg + thumb/), poster, foto pengurus
tools/                 alumni_from_issue.py (GitHub Actions), apps-script.gs (Google Sheet)
.github/               template issue "Data alumni" + workflow persetujuan
docs/research-brief.md ringkasan riset & sumber
```

## 1. Publikasi ke GitHub Pages

1. Buat repositori baru di GitHub, misalnya `kuramae-indonesia` (Public).
2. Unggah **seluruh isi folder ini** (termasuk folder tersembunyi `.github` dan file `.nojekyll`) ke cabang `main`. Cara termudah: GitHub Desktop, atau
   ```bash
   git init && git add . && git commit -m "Situs Kuramae-Indonesia"
   git branch -M main
   git remote add origin https://github.com/<akun-anda>/kuramae-indonesia.git
   git push -u origin main
   ```
3. Di repositori: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`** → Save.
4. Setelah 1–2 menit situs tersedia di `https://<akun-anda>.github.io/kuramae-indonesia/`.

Domain sendiri (mis. `kuramae.or.id`, yang pernah dibahas di rapat 20 September 2024) dapat ditambahkan nanti di Settings → Pages → Custom domain.

Untuk melihat secara lokal: buka `index.html` langsung di browser, atau jalankan `python -m http.server` di folder ini lalu buka `http://localhost:8000`.

## 2. Atur `data/config.js`

| Kunci | Fungsi |
|---|---|
| `siteUrl` | Alamat situs setelah online |
| `contactEmail` | Email pengurus; tampil di footer dan mengaktifkan tombol "Kirim lewat email" |
| `github.owner` / `github.repo` | Akun & nama repositori; mengaktifkan tombol "Kirim lewat GitHub" |
| `appsScriptUrl` | URL Web App Google Apps Script; mengaktifkan pengiriman tanpa akun GitHub |
| `instagram` | Tautan akun Instagram (opsional) |
| `treasury.bank/account/holder` | Rekening resmi kas; hanya tampil bila `account` diisi |
| `treasury.contactNote` | Nama Bendahara untuk konfirmasi kontribusi |

Jika belum ada yang diisi, formulir tetap bisa dipakai lewat tombol **Salin data (JSON)**, lalu dikirim ke pengurus secara manual.

## 3. Alur data alumni

Ada dua jalur pengiriman. Keduanya selalu melalui **verifikasi pengurus** sebelum tampil.

### Jalur A — GitHub Issue (gratis, otomatis)

1. Isi `github.owner` di `config.js`.
2. Buat dua label di repositori (Issues → Labels): `alumni-submission` dan `approved`.
3. Alumni mengisi formulir di situs → GitHub membuka Issue yang sudah terisi → alumni klik *Submit*.
4. Pengurus memeriksa Issue. Jika benar, beri label **`approved`**. Workflow `.github/workflows/alumni-approve.yml` akan menjalankan `tools/alumni_from_issue.py`, memperbarui `data/alumni.js`, membuat commit, dan menutup Issue.
5. Pastikan **Settings → Actions → General → Workflow permissions** diatur ke *Read and write permissions*.

Catatan:
- Issue GitHub bersifat publik, jadi formulir **tidak mengirim email** lewat jalur ini.
- Alumni perlu akun GitHub.
- Jika situs tidak langsung berubah setelah commit dari workflow, buka tab Actions dan jalankan ulang *pages build and deployment*, atau lakukan commit kecil apa pun.

### Jalur B — Google Sheet (tanpa akun GitHub)

1. Buat Google Sheet baru → **Extensions → Apps Script** → tempel isi `tools/apps-script.gs` → Save.
2. **Deploy → New deployment → Web app**, Execute as: *Me*, Who has access: *Anyone* → Deploy → salin URL `/exec`.
3. Tempel URL itu ke `appsScriptUrl` di `config.js`.
4. Kiriman masuk ke sheet `Submissions` dengan status `pending`. Ubah menjadi **`approved`** agar langsung tampil di Database Alumni (dibaca saat halaman dibuka), atau `rejected` untuk menolak.
5. Email hanya tersimpan di sheet dan tidak pernah dikirim balik ke situs.

### Menambah atau mengubah data secara manual

Edit `data/alumni.js`. Bagian di antara `KI.alumni =` dan `];` harus berupa **JSON valid**: tanda kutip ganda, tanpa koma di akhir. Bisa juga dari JSON hasil "Salin data":

```bash
python tools/alumni_from_issue.py --file kiriman.json
```

Kolom utama (lihat komentar di atas `data/alumni.js`):

- `name` — nama tanpa gelar. Nama tanpa gelar dipakai di seluruh situs (pengurus, kegiatan, mesin waktu).
- `title` — nama lengkap dengan gelar, mis. `Dr.Eng. Siti Rahmawati, S.T., M.T.` (maks. 160 karakter). Hanya tampil di kartu, tabel, dan profil direktori alumni.
- `inst` — `tokyotech` | `tmdu` | `sciencetokyo`; `expat` — `true` untuk alumni asal Jepang atau WNA.
- `start` / `end` — tahun di kampus.
- `degrees[]` — `level` diisi `S1 S2 S3 RS EX PD VR ST`, ditambah `field` dan `year`.
- `links` — `linkedin`, `web`, `profile`, `scholar`, `orcid`, `researchgate`, `sinta`, `other`.
- `seed: true` — data awal dari sumber publik. Ganti menjadi `false` setelah dikonfirmasi pemiliknya.

Jika `start` kosong, mesin waktu memperkirakan tahun masuk dari tahun lulus. Perkiraan ini ditandai `~`.

## 4. Memperbarui kegiatan, pengurus, dan kas

- **Kegiatan / jadwal** — tambahkan objek di `data/events.js`.
  - `docs: true` membuat kegiatan tampil di halaman Kegiatan.
  - `tentative: true` menandainya "Tentatif"; tanggal boleh `"2027"` atau `"2027-03"`.
  - Foto: simpan sebagai `assets/img/gallery/<folder>/01.jpg, 02.jpg, …` beserta versi kecil di `thumb/` (lebar ±480 px), lalu isi `gallery: { dir, count }`. Gunakan foto berukuran ±1600 px agar situs tetap ringan.
- **Pengurus** — `data/people.js`. Isi `alumni: "<id>"` agar nama tertaut ke profil di database.
- **Kas** — tambahkan satu baris per transaksi di `data/kas.js` (`type: "in"` atau `"out"`, `amount` dalam rupiah). Saldo dan grafik dihitung otomatis. Isi `proof` dengan tautan bukti bila ada. Jangan mengunggah dokumen internal yang memuat data pribadi.

## 5. Teks & terjemahan

- Teks halaman ditulis langsung di HTML dalam tiga bahasa: `<span class="lx" lang="id">…</span><span class="lx" lang="en">…</span><span class="lx" lang="ja">…</span>`.
- Teks antarmuka yang dirender JavaScript ada di `assets/js/i18n.js`.
- Bahasa dipilih dari `?lang=id|en|ja`, pilihan terakhir pengunjung, atau bahasa browser.

## 6. Privasi & etika

- Database hanya menampilkan nama, masa di kampus, riwayat studi, dan tautan yang dipilih pemiliknya. Tidak ada email, nomor telepon, atau alamat.
- Entri `seed` disusun dari sumber publik (profil kampus, berita). Mintalah konfirmasi pemiliknya, dan hapus jika diminta.
- Foto pengurus di `assets/img/people/` dipotong dari poster resmi GA 2026. Ganti dengan foto yang disetujui masing-masing bila perlu.
- Dokumen internal (berita acara keuangan, invoice, nomor telepon panitia) sengaja **tidak** dimuat di situs.
