# Stage Timer — Event Countdown Controller

Panel kontrol countdown untuk acara dengan tampilan dual-screen: satu layar untuk operator dan satu layar proyektor yang tersinkronisasi secara real-time. Dibuat untuk kebutuhan acara Pusba UMSurabaya.

## Fitur

- Timer countdown dengan tombol mulai/pause, reset, dan penyesuaian waktu (+/-).
- Preset cepat 1, 2, 3, 5, 10, 15, 30, 45, dan 60 menit.
- Input waktu manual (jam, menit, detik).
- Sinkronisasi ke jendela proyektor via `BroadcastChannel` dengan fallback `postMessage`.
- Tiga mode tampilan: preview di panel, jendela proyektor baru, atau layar penuh di tab yang sama.
- Pengaturan teks: label acara, teks saat waktu habis, skala timer, dan tampilan jam.
- Efek peringatan otomatis: kuning saat sisa <= 60 detik, merah berdenyut saat sisa <= 10 detik.
- Suara chime saat waktu habis.
- Footer informasi (WhatsApp, Instagram, website, YouTube) dan background kustom.
- Hotkey: `Space` untuk mulai/pause, `R` untuk reset, `Esc` untuk keluar layar penuh.
- Banner peringatan jika popup proyektor diblokir browser.
- Build menghasilkan satu file HTML mandiri berkat `vite-plugin-singlefile`.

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
npm run build       # build ke dist/index.html (single file)
npm run preview     # preview hasil build
```

## Cara Pakai

1. Buka aplikasi di browser.
2. Atur durasi lewat preset, tombol +/- , atau input manual.
3. Sesuaikan teks, desain, dan audio di panel pengaturan.
4. Klik **Buka Layar Proyektor (Window Baru)**, lalu pindahkan jendela tersebut ke layar proyektor dan masuk ke mode layar penuh.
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
│   └── useProjectorConnection.ts
├── lib/
│   ├── time.ts         # Format waktu & payload tampilan
│   └── chime.ts        # Suara chime
├── constants.ts
├── types.ts
├── App.tsx
└── main.tsx
```
