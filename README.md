# A Little Story About Us
Website confession statis (HTML/CSS/JS), siap GitHub Pages.

## Menjalankan lokal
`python3 -m http.server 8000` di folder ini, lalu buka http://localhost:8000
## Mengubah nama penerima / pengirim / judul / pesan
Edit `js/config.js` (`recipientName`, `senderName`, dll). Teks "Khanza" di `index.html` ikut diganti manual jika nama penerima berubah.
## Mengubah isi surat
Edit array `LETTER` di `js/config.js` (satu item = satu paragraf).
## Mengganti ilustrasi
Edit/ganti `assets/illustrations/scene.svg` (SVG original, tanpa foto).
## Menambah musik Dreamy Ambient
Simpan file legal/bebas royalti sebagai `assets/music/background.mp3`. Musik hanya main setelah tombol ♪ ditekan. Tanpa file, website tetap normal.
## Upload ke GitHub & aktifkan Pages
1. Buat repository baru di github.com, upload seluruh isi folder `love-confession` (index.html di root repo).
2. Settings → Pages → Source: "Deploy from a branch" → Branch `main` / folder `/ (root)` → Save.
3. Tunggu 1–2 menit. URL: `https://USERNAME.github.io/NAMA-REPO/`
