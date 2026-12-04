# Render penuh di Google Colab (GPU)

VM tanpa GPU merender sekitar 1 sampai 8 detik per frame. Untuk video 60 detik 60 fps (3.600 frame) render penuh dijalankan di Colab.

## Yang terbukti jalan (Biang Lara PRO3, 4 Des 2026)

- Sesi NVIDIA L4 (12 vCPU, concurrency 6): sekitar 0,09 detik per frame.
- Sesi Tesla T4 (2 vCPU, concurrency 2): sekitar 0,3 detik per frame.
- 3.180 frame selesai sekitar 4 menit setelah setup, 2,52 compute unit, dibagi dua sesi.

## Langkah

1. Upload folder `template/` (tanpa `node_modules`) ke sesi, lalu `npm install`.
2. Tulis NVIDIA Vulkan ICD dan EGL vendor JSON, set `LD_LIBRARY_PATH=/usr/lib64-nvidia`, SEBELUM worker jalan.
3. Chrome bawaan Remotion dengan `gl=vulkan` jatuh ke SwiftShader (CPU). Pakai chrome-headless-shell dari puppeteer lewat wrapper yang memaksa:
   `--use-gl=angle --use-angle=vulkan --enable-features=Vulkan`
4. Cek log worker: renderer harus berbunyi `ANGLE (NVIDIA, Vulkan ... Tesla T4)` atau `... L4`. Kalau tertulis SwiftShader atau llvmpipe, berhenti dan perbaiki langkah 2 sampai 3.
5. Render per segmen 60 frame (`--frames=0-59`, `60-119`, dan seterusnya), tarik tiap segmen ke komputer begitu selesai.
6. Jaga kernel tetap aktif: perintah blocking yang mencetak sesuatu tiap 20 detik. Render yang jalan di background (nohup) TIDAK dihitung aktif, dan Colab mengambil kembali sesi yang kernelnya diam 15 sampai 40 menit. Semua file di sesi ikut hilang.
7. Gabung segmen dengan ffmpeg concat, lalu `tools/mux.sh` untuk audio.

Jangan campur frame dari sesi CPU dan GPU dalam satu video: tampilannya bisa beda.
