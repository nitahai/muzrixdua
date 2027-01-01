# Muzrixdua

UI baru Muzrix (sidebar melayang, hero gradasi biru, player kapsul blur
floating, bottom navigation kapsul blur, loading shimmer) dengan fitur
lengkap dari app.js: login/register dan sinkron akun, lagu disukai,
playlist, riwayat, artis diikuti, album tersimpan, unduh MP3, lirik,
antrean, statistik, dan Pengaturan penuh.

- `public/index.html`, `public/styles.css`, `public/app.js` — UI + fitur
- `public/logo.svg` — logo header/splash/login (tanpa lingkaran)
- `public/logo-musrix.svg` — favikon dan ikon manifest
- `public/manifest.webmanifest`, `public/sw.js` — PWA
- `server.js` + `api/index.js` — API lagu (`/api/home`, `/api/charts`,
  `/api/moods`, `/api/search`, `/api/browse`, `/api/lyrics`, dll.)
- `vercel.json` — `/api/*` ke server, file statis dari `public/`,
  rute lain (`/`, `/login`, `/settings`, ...) ke `public/index.html`

Akun dan analitik memakai Worker yang sama dengan Muzrix, jadi akun yang
sudah ada bisa dipakai masuk di sini.
