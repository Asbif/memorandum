# Latimojong Academy — Jejak Alam & Tradisi Sulawesi Selatan

Platform e-commerce B2C/B2B & pembelajaran digital interaktif (100% digital, tanpa papan dadu/pion) untuk siswa SD kelas 1–6 (Fase A, B, C Kurikulum Merdeka) mengenal 5 gunung Sulawesi Selatan, bahasa daerah, survival hutan, dan 10 satwa endemik.

> **Catatan Demonstrasi:** Autentikasi siswa/orang tua, simulasi checkout QRIS/e-Wallet, verifikasi Gerbang Orang Tua, dan CRUD Admin berjalan di browser via `localStorage` untuk tujuan demonstrasi.

## Struktur Proyek

```text
latimojong-course/
├── index.html          # Landing page publik, preview anatomi satwa, paket B2C/B2B, cerita lapangan
├── login.html          # Gerbang masuk/daftar siswa (Fase A/B/C) & pemilihan/checkout paket
├── course.html         # Dasbor ekspedisi 5 gunung & pemutar modul 4 tahap (terlindung login + paket)
├── admin.html          # Portal Admin demo (admin@latimojong.id / demo1234): CRUD paket, cerita & log
├── css/
│   └── style.css       # Desain bento-grid responsif (#F6F1EB, #8B865C, #D87355, #0F1B36) + Mode Proyektor
├── js/
│   ├── data.js         # Data 5 sub-course gunung, 10 SVG satwa endemik, paket & cerita default
│   ├── auth.js         # Sesi demo localStorage, Gerbang Orang Tua, progres & kode voucher O2O
│   ├── motion.js       # Latar 3D gunung & kompas responsif scroll (WebGPU + Three.js WebGL fallback)
│   ├── app.js          # Logika landing page & preview interaktif
│   ├── course.js       # Pemutar pelajaran linier 4 tahap (Bahasa, Survival 5d, Anatomi SVG, Puncak)
│   └── admin.js        # CRUD Paket, CRUD Cerita Satwa & Log Pendaftaran/Pembelian siswa
├── vercel.json         # Konfigurasi static deploy Vercel (cleanUrls)
├── netlify.toml        # Konfigurasi Netlify (publish ".", security headers)
├── .nojekyll           # Menonaktifkan pemrosesan Jekyll di GitHub Pages
└── README.md           # Dokumentasi & panduan deploy
```

## Menjalankan Secara Lokal

Proyek ini murni HTML5, CSS3, dan Vanilla ES6+ tanpa build step maupun `npm install`.

1. **Langsung di Browser:** Klik dua kali `index.html` (seluruh aset dan skrip kompatibel dengan protokol `file://`).
2. **Via Static Server (opsional):**
   - Python: `python -m http.server 8080` lalu buka `http://localhost:8080`
   - VS Code Live Server: Klik kanan `index.html` → **Open with Live Server**.

## Panduan Deploy (Siap Pakai Tanpa Ubah Kode)

### 1. Vercel
1. Pastikan file `vercel.json` berada di root folder proyek.
2. Push folder proyek ke GitHub/GitLab/Bitbucket, lalu impor di [Vercel Dashboard](https://vercel.com/new) (Framework Preset: **Other**, Build Command: kosong, Output Directory: `.`).
3. Atau via Vercel CLI: jalankan `vercel --prod` di root folder proyek.

### 2. Netlify
1. Pastikan `netlify.toml` berada di root folder proyek.
2. Hubungkan repositori di [Netlify](https://app.netlify.com/) (Build command: kosong, Publish directory: `.`), atau drag-and-drop seluruh folder proyek ke Netlify Drop.

### 3. GitHub Pages
1. Pastikan file `.nojekyll` berada di root folder proyek.
2. Push seluruh isi folder ke branch `main` di repositori GitHub.
3. Buka **Settings → Pages → Build and deployment**, pilih **Deploy from a branch** (`main` / `/(root)`), lalu simpan.
