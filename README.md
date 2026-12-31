# Stage Timer — Event Countdown Controller

Panel kontrol countdown untuk acara dengan tampilan dual-screen: satu layar untuk operator dan satu layar proyektor yang tersinkronisasi secara real-time. Dibuat untuk kebutuhan acara Pusba UMSurabaya.

## Fitur

- Timer countdown dengan tombol mulai/pause, reset, dan penyesuaian waktu (+/-).
- Penyesuaian waktu sebelum timer dimulai mengubah durasi awal; saat berjalan atau dijeda hanya mengubah sisa waktu.
- Perkiraan waktu selesai (`Selesai ± HH:MM`) di kartu preview saat timer berjalan.
- Preset cepat 1, 2, 3, 5, 10, 15, 30, 45, dan 60 menit (bisa dipilih lewat tombol atau tombol angka `1`–`9`).
- Tombol reset meminta konfirmasi saat timer berjalan atau dijeda agar tidak ter-reset tanpa sengaja.
- Input waktu manual (jam 0–99, menit 0–59, detik 0–59).
- Durasi terakhir tersimpan otomatis di `localStorage`.
- Sinkronisasi ke jendela proyektor via `BroadcastChannel` dengan fallback `postMessage`, dilengkapi validasi struktur pesan.
- Tiga mode tampilan: preview di panel, jendela proyektor baru, atau layar penuh di tab yang sama.
- Tombol salin tautan layar proyektor (`#projector`) untuk dibuka di jendela lain.
- Pengaturan teks: label acara, teks saat waktu habis (ukuran font menyesuaikan otomatis mengikuti panjang teks), skala timer, dan tampilan jam.
- Efek peringatan otomatis: kuning saat sisa <= 60 detik, merah berdenyut saat sisa <= 10 detik.
- Indikator `DIJEDA` di layar proyektor saat timer dijeda di tengah durasi.
- Suara chime saat waktu habis (AudioContext digunakan ulang antar pemutaran).
- Footer informasi (WhatsApp, Instagram, website, YouTube) dan background kustom dengan validasi tipe gambar serta batas ukuran 2 MB.
- Screen Wake Lock: layar tidak tidur selama timer berjalan (jika didukung browser).
- Banner peringatan jika popup proyektor diblokir browser.
- Build menghasilkan satu file HTML mandiri berkat `vite-plugin-singlefile`.

## Pintasan Keyboard

| Tombol | Fungsi |
| --- | --- |
| `Space` | Mulai / jeda timer |
| `R` | Reset timer |
| `B` | Toggle blackout layar proyektor |
| `F` | Masuk / keluar layar penuh |
| `↑` / `↓` | Tambah / kurangi 1 menit |
| `1`–`9` | Pilih preset waktu (1, 2, 3, 5, 10, 15, 30, 45, 60 menit) |
| `Esc` | Keluar dari layar penuh, atau matikan blackout |

Pintasan diabaikan saat tombol modifier (`Ctrl`, `Cmd`, `Alt`) ditekan agar pintasan browser tetap berjalan normal. Tab pengaturan juga mendukung navigasi keyboard (`←`, `→`, `Home`, `End`). Di jendela proyektor, `F` atau klik dua kali untuk masuk/keluar layar penuh, dan `Esc` untuk keluar dari layar penuh.

## Teknologi

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- BroadcastChannel API & Window postMessage

## Menjalankan

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run typecheck   # cek tipe TypeScript
npm test            # jalankan unit test
npm run test:watch  # unit test mode watch
npm run build       # build ke dist/index.html (single file)
npm run preview     # preview hasil build
```

## Cara Pakai

1. Buka aplikasi di browser.
2. Atur durasi lewat preset, tombol +/- , atau input manual.
3. Sesuaikan teks, desain, dan audio di panel pengaturan.
4. Klik **Buka Layar Proyektor (Window Baru)** atau **Salin Tautan Proyektor** lalu buka tautannya di jendela lain, pindahkan jendela tersebut ke layar proyektor, dan masuk ke mode layar penuh (`F`, klik dua kali, atau tombol layar penuh).
5. Tekan **Mulai** atau `Space` untuk menjalankan timer.

Jika popup diblokir, gunakan tombol **Layar Penuh (Tab Ini)** sebagai alternatif.

## Versi Standalone

`event_countdown_controller_layar_proyektor.html` adalah versi satu file tanpa proses build. File ini bisa dibuka langsung di browser dan memiliki tombol unduh untuk penggunaan offline. Versi React di `src/` adalah implementasi utama yang lebih mudah dikembangkan.

## Struktur Proyek

```
src/
├── components/
│   ├── stage/          # Tampilan proyektor (background, footer, timer)
│   ├── settings/       # Tab pengaturan teks, desain, audio
│   ├── Header.tsx
│   ├── TimerControls.tsx
│   ├── PreviewCard.tsx
│   └── ...
├── hooks/
│   ├── useCountdown.ts
│   ├── useDocumentTitle.ts
│   ├── useKeyboardShortcuts.ts
│   ├── useProjectorConnection.ts
│   └── useWakeLock.ts  # Screen Wake Lock saat timer berjalan
├── lib/
│   ├── chime.ts        # Suara chime
│   ├── clipboard.ts    # Salin teks dengan fallback
│   ├── image.ts        # Validasi gambar background
│   ├── storage.ts      # Persistensi pengaturan & durasi
│   ├── sync.ts         # Validasi pesan sinkronisasi
│   └── time.ts         # Format waktu, ETA & payload tampilan
├── constants.ts
├── types.ts
├── App.tsx
└── main.tsx
```
