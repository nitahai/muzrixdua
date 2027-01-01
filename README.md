# Muzrix — UI Baru (index2)

Repo terpisah untuk UI baru Muzrix, dipisahkan dari repo index awal pada 1 Januari 2027.
Index awal di muzrix.xyz tidak disentuh.

## Isi
- `public/index2.html`, `public/styles2.css`, `public/app2.js` — UI baru (shimmer + halaman Pengaturan), sama persis versi yang disetujui
- `public/logo2.svg`, `public/logo-musrix.svg` — logo header + favicon
- `server.js` + `api/index.js` — API yang sama seperti index awal (UI memanggil `/api/home`, `/api/charts`, `/api/moods`, `/api/search`, `/api/browse`, `/api/lyrics`); satu baris fallback diarahkan ke `index2.html`
- `vercel.json` — `/` dan `/index2` membuka UI baru, `/api/*` ke server
- `package.json`, `package-lock.json`, `.gitignore`

## Catatan
- Tombol Masuk mengarah ke `/index2/login` seperti versi sekarang; halaman login khusus UI baru belum dibuat.
