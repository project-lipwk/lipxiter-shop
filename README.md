# LipXiter Shop — Vercel

## Struktur
- `index.html` — halaman toko
- `style.css` — desain Liquid Glass hitam/putih
- `script.js` — kategori, produk, loading, animasi scroll
- `admin/index.html` — panel admin prototipe

## Deploy ke Vercel
Upload folder ini ke GitHub lalu import repository tersebut di Vercel.
Tidak membutuhkan build command karena ini website static.

## Penting tentang panel admin
Versi bawaan menggunakan localStorage, sehingga perubahan hanya tersimpan di browser yang dipakai.
Untuk panel admin online yang benar-benar mengubah produk untuk semua pengunjung, perlu database + autentikasi. Struktur frontend ini sudah dipisahkan sehingga backend dapat ditambahkan kemudian.
