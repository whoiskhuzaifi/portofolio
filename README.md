# Portofolio Utsman Khuzaifi Abdillah

Website portofolio pribadi bertema koran vintage 1998 dengan karakter kartun klasik hitam-putih, kartu ID Lanyard 3D, karakter Badut Tinta 3D interaktif, Coverflow slider project, buku tamu Tinggalkan Jejak, dan optimasi ringan untuk HP.

## Isi Folder
- `index.html` — Halaman utama portofolio (siap langsung jalan tanpa build tambahan)
- `vercel.json` — Konfigurasi deploy otomatis untuk Vercel
- `CV-Utsman-Khuzaifi-Abdillah.pdf` — File CV terbaru
- `assets/` — Foto profil dan foto Lanyard
- `.gitignore` — Daftar file yang diabaikan Git

## Cara Upload ke GitHub & Deploy ke Vercel

### 1. Upload ke GitHub
Ekstrak file `.zip` ini, lalu jalankan di dalam foldernya:

```bash
git init
git add .
git commit -m "Deploy portofolio vintage 1998"
git branch -M main
git remote add origin https://github.com/whoiskhuzaifi/portofolio.git
git push -u origin main --force
```

*(Kalau belum pakai Git di terminal, bisa juga langsung upload semua file hasil ekstrak lewat tombol **Add file -> Upload files** di repositori GitHub kamu.)*

### 2. Deploy ke Vercel
1. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub kamu.
2. Klik **Add New -> Project**, lalu pilih repositori `portofolio`.
3. Biarkan **Framework Preset: Other** dan **Build Command** kosong (karena ini static site siap pakai).
4. Klik **Deploy** — dalam beberapa detik website langsung online.
