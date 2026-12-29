# Profile Utsman Khuzaifi Abdillah

Website portofolio statis bertema koran vintage 1998 yang sudah dipecah menjadi struktur folder modular agar mudah diubah, dikembangkan, dan di-deploy langsung ke **GitHub + Vercel**.

## Struktur Folder

```text
portofolio-utsman-khuzaifi/
├── index.html                        # Struktur utama halaman (bersih tanpa CSS/JS menumpuk)
├── vercel.json                       # Pengaturan hosting statis & cache Vercel
├── database.rules.json               # Aturan keamanan Firebase Realtime Database (siap tempel)
├── CV-Utsman-Khuzaifi-Abdillah.pdf   # File CV
├── css/
│   └── styles.css                    # Seluruh styling tema koran vintage 1998 & optimasi GPU
├── js/
│   ├── config.js                     # URL Firebase Live Chat & path semua gambar/audio
│   ├── data-projects.js              # Daftar Tools & 25 Project / Reels Instagram
│   ├── live-chat.js                  # Fitur Live Chat "Tulis Jejakmu" & "Jejak Pengunjung"
│   ├── scene-lanyard.js              # Animasi 3D Physics Lanyard (Three.js)
│   ├── scene-clown.js                # Animasi 3D Badut Tinta + tombol Pukul + audio prikitiw
│   └── main.js                       # Navigasi, Coverflow Project, Maskot SVG, & Scroll
└── assets/
    ├── audio/
    │   └── prikitiw.mp3              # Suara efek pukul Badut Tinta
    └── images/
        ├── newspaper-bg.webp         # Background koran vintage
        ├── utsman-hero.webp          # Foto profil utama
        ├── khuzaifi-lanyard.webp     # Foto di kartu 3D Lanyard
        ├── unpam-logo.webp           # Logo UNPAM
        ├── ppkn-logo.webp            # Logo PPKn
        └── reels/
            └── reel-cover-1..6.webp  # Thumbnail project Reels Instagram
```

## Panduan Cepat Saat Ingin Mengubah Isi Website

- **Ubah URL Firebase Live Chat atau ganti foto/audio:** edit `js/config.js`.
- **Tambah/ubah Project, link Instagram Reels, caption, atau thumbnail:** edit `js/data-projects.js`.
- **Ubah tampilan, warna, atau layout:** edit `css/styles.css` dan `index.html`.
- **Ubah fitur Live Chat:** edit `js/live-chat.js`.
- **Ubah 3D Lanyard atau 3D Badut Tinta:** edit `js/scene-lanyard.js` atau `js/scene-clown.js`.

## Aktivasi Live Chat Global (Firebase Realtime Database)

URL database kamu sudah terpasang otomatis di `js/config.js`:
- `https://portofolio-utsman-default-rtdb.asia-southeast1.firebasedatabase.app`

Agar pesan dari semua pengunjung bisa tersimpan dan tampil real-time:
1. Buka **Firebase Console** → **Realtime Database** → tab **Rules**.
2. Salin seluruh isi file `database.rules.json` ke editor Rules lalu klik **Publish**.

## Menjalankan Lokal & Deploy ke Vercel

Karena memakai file aset eksternal (`fetch` audio & gambar), jalankan lewat local server (bukan double-click `file://`):

```bash
npx serve .
```

Untuk deploy, cukup push seluruh isi folder ini ke repositori GitHub (`whoiskhuzaifi/portofolio`), lalu Vercel akan otomatis membangun ulang tanpa perlu build command.
