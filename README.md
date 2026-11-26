# Matan al-Binā' — Ruang Belajar 35 Bab Sharaf (v3)

Versi penggabungan desain editorial yang bersih dan tenang dengan materi lengkap **35 Bab Matan al-Binā' wa al-Asās**, visualisasi **3D huruf asli & ziyādah**, **audio pelafalan Arab**, serta **kuis adaptif 4 level**.

## Fitur Utama
- **Desain Editorial Ringan & Responsif:** Mempertahankan estetika kertas hangat (`#fbfaf6`), hijau hutan (`#153b30`), dan aksen emas (`#c3a66b`) dengan pola *master-detail* agar fokus pada satu bab tanpa halaman yang terlalu panjang.
- **35 Bab Lengkap dalam 5 Fase:**
  - Fase 1: 6 Bab *Tsulātsī Mujarrad*
  - Fase 2: 3 Bab *Tsulātsī Mazīd* +1 Huruf
  - Fase 3: 5 Bab *Tsulātsī Mazīd* +2 Huruf
  - Fase 4: 4 Bab *Tsulātsī Mazīd* +3 Huruf
  - Fase 5: 17 Bab *Rubā'ī* & *Mulḥaq*
- **Visualisasi 3D Interaktif (Three.js):** Menampilkan balok huruf Arab asli (akar kata `ف ع ل` + huruf tambahan *ziyādah* sesuai bab), tombol **Flip Wazan ↔ Mauzūn**, serta jeda otomatis (*IntersectionObserver*) agar *scroll* tetap ringan.
- **Audio & Toggle Harakat:** Pelafalan Arab (`ar-SA`) untuk setiap bab dan soal kuis, plus sakelar Harakat / Gundul.
- **Kuis 4 Level & Radar Bab Lemah:** Level 1 (Wazan), Level 2 (Ciri), Level 3 (Faedah), Level 4 (Gundul), lengkap dengan skor, *streak*, penyimpanan `localStorage`, dan mode latihan ulang bab lemah.
- **Scroll & Animasi Halus:** GSAP + ScrollTrigger dan Lenis yang disinkronkan langsung ke `gsap.ticker`.

## Cara Menjalankan & Deploy
1. Ekstrak `matan-bina-v3.zip`.
2. Buka `index.html` di browser (butuh koneksi internet untuk Google Fonts, GSAP, Lenis, dan Three.js).
3. Untuk deploy, upload keempat file (`index.html`, `styles.css`, `app.js`, `README.md`) ke GitHub lalu hubungkan ke Vercel.
