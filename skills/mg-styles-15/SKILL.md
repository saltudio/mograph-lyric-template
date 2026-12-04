---
name: mg-styles-15
description: Database 15 gaya motion design (motion graphics/MG), masing-masing satu film 10 detik yang dibuat Claude Opus 5.5 dengan menulis kode: tonton filmnya, salin promptnya, baca source lengkapnya, lalu buat film baru dengan gaya yang sama. Gunakan skill ini setiap kali user meminta gaya motion tertentu ("coba gaya flat vector", "gaya Bauhaus", "gaya synthwave", "gaya pixel art", "gaya line boil", "gaya HUD cyberpunk"), meminta referensi gaya MG untuk video berikutnya, atau ingin film code-drawn (SVG/Canvas/WebGL/Three.js) dengan soundtrack yang disintesis dari kode, bukan dari gambar/video hasil generate. Juga gunakan bila user menyebut "mg-styles-15" atau "database style motion" dan ingin memakai salah satu dari 15 gaya ini.
license: MIT
metadata:
  author: Vincentwei1021
  author_url: https://github.com/Vincentwei1021
  version: "49052d8"
  updated: "2026-11-06"
  homepage: https://github.com/Vincentwei1021/mg-styles-15
---

# mg-styles-15 - 15 Motion Design Styles

**15 gaya, satu film 10 detik per gaya, semua dibuat Claude Opus 5.5 dengan menulis kode.**
Repo: `~/workspace/mg-styles-15-src` (commit `49052d8`, MIT). Skill ini adalah
peta jalan repo itu untuk kerja motion di workspace ini.

Setiap film dilengkapi: film jadi (`videos/`), catatan gaya, prompt lengkap
(`prompts/`), dan source lengkap (`demos/<slug>/`). Tidak ada image/video
generation: gambarnya kode (SVG, Canvas, WebGL, Three.js, Blender untuk film
3D), suaranya juga kode (`audio.py` mensintesis musik dan SFX dari
`cues.json` yang sama dengan gambarnya).

## Katalog 15 gaya

Nomor README adalah urutan showcase. Nomor demo adalah nomor pool asli
(11, 13-17, 21 tidak ada). Semua film 10.000 detik, 1920x1080, kecuali
18-hanazi (1080x1920 portrait). Skor adalah penilaian akhir juri AI
(rubric.md), skala 1-10.

| # | Demo dir | Gaya | Film | Tampilan | Signature features (yang bikin gaya ini dikenali) | Teknologi |
|---|---|---|---|---|---|---|
| 01 | 05-cel-boil | Frame-by-Frame / Line Boil | HAND MADE | Roh api matchstick gambar tangan di atas kertas hangat, garis terlihat mendidih | Line boil (garis digambar ulang dengan jitter tiap 2 frame), timing cel on-2s/on-3s, smear frame, FX cel gambar tangan (asap, percikan, speed line), grain kertas multiply 10-15 persen. Skor 8.07 | Canvas 2D, brush engine sendiri; 24 fps |
| 02 | 03-isometric | Isometric 2.5D | ISOPOLIS - Let the City Grow | Kota mini pastel yang membangun dirinya sendiri di pulau melayang | Proyeksi isometrik 30 derajat sejati tanpa vanishing point, gedung tumbuh (alas mendarat, dinding scaleY dengan overshoot, atap 2-3 frame kemudian), kamera parallel-slide tanpa rotasi, parallax 1:0.8:0.6. Skor 8.00 | Three.js OrthographicCamera; npm three, opentype.js |
| 03 | 01-flat-vector | Flat Vector | popwise - One Dot | Explainer flat-colour satu shot: satu titik menjadi matahari, kota, karakter, logo | Strictly flat (tanpa gradien), palet 5-6 warna, elastic overshoot easing, stagger 2-4 frame, satu hero bergerak dalam satu waktu, transisi shape-wipe, squash dan stretch sekitar 10 persen. Skor 7.64 | SVG dalam satu index.html; tanpa npm dep |
| 04 | 02-line-art | Line Art | ATELIER LINEA - One Line | Satu garis emas champagne menggambar benih, gedung, skyline, monogram di atas dasar midnight | Satu garis kontinu, draw-on stroke, lebar konstan 2-4 px, kecepatan gambar melambat di tikungan, momen line-to-fill, kamera virtual mengikuti ujung pena, segmen lama meredup ke sekitar 35 persen. Skor 7.64 | SVG path + Canvas; timing dari cues.json |
| 05 | 04-3d-render | 3D Render | soft. - Soft Landing | Huruf 3D lunak (s, o, f, t) jatuh, memantul, mendarat dengan slam bola | Material PBR soft-rubber/kaca/logam, cloner array, pencahayaan studio lembut + HDRI, depth of field dangkal, long-tail easing, rasa fisika. Skor 7.71 | Blender 5.1 Cycles (240 frame) + compositing web; HANYA demo yang butuh Blender |
| 06 | 08-morph | Shape Morph | morphe. - One Shape, Every Story | Satu bentuk mengalir terus: tetes ke cangkir ke matahari ke sunset ke burung camar ke pesawat ke pin ke hati ke "m" | Morph A-ke-B kontinu lewat bentuk jembatan lingkaran/kapsul, squash dan stretch 10-15 persen selama morph, colour-field wipe. Skor 7.64 | Canvas 2D + SVG, interpolasi titik demi titik |
| 07 | 19-paperclip | Sticker Explainer | How Many Elements Hide in a Phone? | Video ilmu ala PaperClip: stiker ponsel, chart elemen, peta dunia di satu kanvas raksasa | Stiker foto dengan outline putih tebal, ikon flat + chart data presisi, satu kanvas besar dengan camera fly/drift yang menghubungkan titik info, narasi padat mengikuti beat. Skor 7.71 | Canvas besar (world 2400x5900), D3 + TopoJSON |
| 08 | 22-hud | Cyberpunk HUD / FUI | KESTREL-9 - Target Acquired | Boot-up HUD sci-fi, radar, data bergulir, globe wireframe, target lock berubah ke alert oranye | Wireframe neon cyan/oranye, lock bracket snap 1.4 ke 1.0, radar sweep + blip, data roll monospace, hex grid, glow + scanline + glitch secukupnya. Skor 7.93 | Three.js globe wireframe + Canvas HUD + glow pass; npm three, d3, topojson-client |
| 09 | 06-collage | Collage / Cut-out | NOGGIN Quarterly | Kolase majalah surealis Dada: portrait cut-out dengan rahang berdecak, gunting, roket, mawar | Cut-out foto dengan tepi putih gunting + halftone, proporsi kepala-badan tidak seimbang, mulut sebagai frame pengganti terpisah, motion stepped 12 fps, tekstur kertas sobek dan newsprint. Skor 8.14 | Canvas 2D, stepped 12 fps; cut-out PNG sudah di-bake |
| 10 | 12-aurora-glass | Aurora & Glassmorphism | Aurora - Think in Light | Blob aurora melayang pelan di bawah kartu chat kaca buram, berakhir di orb bercahaya | Blob warna blur besar melayang, kartu kaca buram dengan highlight edge 1 px, warna tetangga low-contrast, ritme napas pelan. Skor 8.07 | WebGL2 shader aurora + refraksi kaca; audio.py juga menulis out/env.json agar waveform di layar mengikuti musik |
| 11 | 09-bauhaus | Geometric Bauhaus | KONSTRUKTION - 20 Beats | Poster mekanis: lingkaran, segitiga, batang mendarat tepat di grid mengikuti beat 120 BPM | Grid ketat 120 px, hanya merah/kuning/biru/hitam/putih, gerak dalam modul grid utuh, easing ditahan atau tanpa easing (tanpa overshoot, by design), motion modular mengikuti beat. Skor 7.71 | Canvas 2D; film.js membangun poster beat demi beat |
| 12 | 10-synthwave | 80s Synthwave / VHS | NEON DRIVE - Midnight 1986 | Title sequence outrun: grid neon, matahari gradien, huruf chrome, tape rewind, mobil meluncur | Grid perspektif menggulir, sunset gradien berlapis, glow lapis ganda pada huruf chrome, rantai VHS (RGB split, scanline, tape noise, tracking glitch). Skor 8.21, tertinggi | Three.js + UnrealBloom + custom VHS shader pass |
| 13 | 20-pixel | Pixel Art | PIXEL QUEST | Side-scroller retro: hero melompat, mengumpulkan koin, membuka peti, siang berganti malam | Canvas internal 320x180 di-integer-scale dengan nearest neighbour, palet 8-32 warna, animasi sprite 8-12 fps, dithering, palette cycling untuk siklus siang penuh, scanline CRT. Skor 8.07 | Canvas 2D; satu-satunya film dengan 0 instrument sample |
| 14 | 07-liquid | Liquid Motion | drop. - It All Starts with a Drop | Cairan glossy menuang, menyatu, membanjiri layar, lalu berkumpul menjadi wordmark drop. | SDF metaball liquid (stretch, drip, merge), wave-edge wipe, droplet sekunder mengikuti, kurva organik tanpa garis lurus, wordmark sendiri sebagai distance field sehingga menyatu dengan cairan. Skor 7.57, terendah | WebGL2 fragment shader, SDF metaball |
| 15 | 18-hanazi | Variety Captions | Miaowu Diary EP.07 | Variety edit vlog kucing: kucing tuxedo dan putih dengan caption hanazi melenting di empat shot | Tipografi outline berlapis membulat, entrance spring pop (scale 0 ke 1.15 ke 1.0), caption ganti warna dan bentuk mengikuti mood, dekorasi gambar tangan burst/keringat/sparkle, SFX hit di tiap caption. Skor 7.64 | DOM/SVG caption di atas foto plate; SATU-SATUNYA film portrait 1080x1920 |

## Cara pakai: membuat film dari prompt

Alur resmi repo (README "Make a film from a prompt"):

1. Pilih gaya dari katalog di atas. Baca `prompts/<slug>.md` sampai habis.
   Instruksi di prompt berbahasa Mandarin, promptnya berbahasa Inggris,
   catatan gaya campuran keduanya.
2. Kirim SELURUH blok prompt ke AI yang bisa menulis kode dan menjalankan
   perintah, di folder kosong.
3. Jadikan milik sendiri: HANYA `Creative seed` yang spesifik cerita.
   Ganti cerita, nama brand, copy, dan warnanya dengan milikmu, atau ubah
   `Output` ke vertikal 1080x1920 atau durasi lain. PERTAHANKAN
   `Signature features`: itulah yang membuat gaya dikenali sekilas.
4. Dorong lebih jauh: setelah film jadi, minta AI kedua mereview dengan
   `rubric.md`, tempel reviewnya untuk ronde revisi. Film asli melewati
   make -> review -> revise DUA kali.
5. Menulis gaya baru: isi empat bagian `template.md` (output spec,
   technical route, creative seed, signature features) dan salin bagian
   shared apa adanya.
6. Hemat tenaga: arahkan AI ke `harness/render.mjs` untuk rendering dan
   `lib/audio` untuk soundtrack, jangan bangun keduanya dari nol.

Aturan template.md yang paling penting: signature features harus CHECKABLE
(angka, kurva, jumlah frame), bukan kata sifat.

## Cara pakai: me-render film yang sudah ada

Semua perintah dari root repo `~/workspace/mg-styles-15-src`.

Prasyarat yang sudah terpasang di VM ini (terverifikasi 2026-11-06):
- `npm install` sudah jalan: d3 7.9.0, opentype.js 2.0.0,
  puppeteer-core 25.12.0, simplex-noise 4.0.3, three 0.186.1,
  topojson-client 3.1.0 (semua persis versi pin).
- Audio venv: `~/workspace/tools/mg-styles-15-venv/bin/python`
  (numpy 2.4.6, scipy 1.16.3, soundfile 0.14.0, numba 0.66.0,
  pedalboard 0.9.25, pyloudnorm 0.2.0, matplotlib 3.9.1, librosa 0.11.0).
  JANGAN pakai system python3 untuk audio.py: scipy/matplotlib bawaannya
  rusak (ABI error lawan numpy 2.x) dan 5 paket tidak ada.
- Chrome: `MG_CHROME=$HOME/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome`
  (Chrome for Testing 156.0.8078.4). WAJIB di-set di Linux: default
  render.mjs adalah path macOS. Jangan pakai Chrome Flow
  (`~/.flow-mcp/chrome-profile`, port 9333) untuk render.
- ffmpeg 8.1.2, Node 24.22.1.

```bash
# 1. Soundtrack (dari folder demo) -> out/audio.wav (10.000 detik) + out/audio_spec.png
cd ~/workspace/mg-styles-15-src/demos/01-flat-vector
~/workspace/tools/mg-styles-15-venv/bin/python audio.py

# 2. Stills cepat (cek halaman mau load dan __ready jalan) -> out/stills/tXX.XX.png
cd ~/workspace/mg-styles-15-src
MG_CHROME=$HOME/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome \
  node harness/render.mjs demos/01-flat-vector --stills 0.5,2,5,8

# 3. Render penuh (300 frame @30fps) -> out/video.mp4, audio.wav ikut ter-mux otomatis
MG_CHROME=$HOME/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome \
  node harness/render.mjs demos/01-flat-vector

# Preview tanpa render: python3 -m http.server 8000, buka
# harness/preview.html?demo=<slug> (scrub renderAt(t) + putar out/audio.wav)
```

Flag berguna render.mjs: `--scale 0.5` (preview resolusi rendah cepat),
`--workers N`, `--from/--to`, `--out`, `--crf`, `--w/--h/--fps/--duration`,
`--mkv` (lossless ffv1, tanpa audio), `--noaudio`, `--audio path.wav`.

Cara kerja render: tiap film adalah halaman web dengan kontrak
`window.renderAt(t)` + `window.DEMO = { width, height, fps, duration,
motionBlur }`. Renderer menyalakan HTTP server lokal di 127.0.0.1,
membuka halaman di headless Chrome, menunggu `window.__ready === true`,
lalu screenshot tiap frame dan mux dengan ffmpeg (H.264 CRF 14, AAC 320k
48 kHz, `-shortest`). Kontrak audio: `audio.py` membaca `cues.json` yang
sama dengan gambar, memakai toolkit `lib/audio/mgaudio` (recipe seperti
`recipes.pop(bpm, key, drop, outro)`, SFX lewat `m.sfx(sound, at=t)`,
finish `m.export(path, lufs=-14)`), 103 instrument sample di
`lib/audio/samples/`.

## Font: wajib dipasang manual

Font TIDAK ada di repo (lisensi berbeda, file CJK besar). Daftar lengkap
dan jalurnya ada di `assets/fonts/README.md` (43 file + 4 file statis
per-demo). Tanpa font, browser fallback ke system font dan hurufnya
berbeda dari film asli. Lebih dari itu: demo yang `await
document.fonts.load(...)` di boot-nya akan GAGAL TOTAL (promise reject
-> NetworkError -> `window.__ready` tidak pernah true -> render timeout
300 detik). Ini sudah terbukti di demo 01 sebelum font dipasang.

Status di VM ini: HANYA 2 file untuk demo 01 yang sudah dipasang
(per 2026-11-06):
- `assets/fonts/latin/fredoka/Fredoka-VF.ttf` - ASLI (OFL, dari
  google/fonts). 159.184 byte.
- `assets/fonts/cjk/resourcehanrounded/ResourceHanRoundedCN-Bold.ttf` -
  STAND-IN: isinya Noto Sans SC variable (OFL, dari google/fonts),
  17.772.300 byte. Tagline Mandarin demo 01 tampil dengan sans
  non-rounded, bukan Resource Han Rounded asli. Font asli tidak
  ditemukan sumber unduhannya saat instalasi; ganti dengan yang asli
  bila ketemu.

Semua font lain (41 file + 4 statis per-demo) BELUM dipasang: render demo
lain akan gagal di boot atau hurufnya fallback. Pasang font yang
dibutuhkan demo itu SEBELUM me-render demo tersebut.

## Batas dan yang TIDAK bisa

- Demo 04-3d-render TIDAK bisa di-render dari repo apa adanya: frame
  sequence Blender (240 frame) tidak ada di repo; butuh build scene +
  render ulang Cycles. Blender 5.2.0 LTS ada di VM
  (`~/workspace/tools/blender-5.2.0-linux-x64/blender`, CPU Cycles saja,
  tanpa GPU/OPTIX/Metal), repo mendokumentasikan Blender 5.1.
- Demo WebGL/Three.js (03-isometric, 07-liquid, 10-synthwave,
  12-aurora-glass, 22-hud) BELUM terverifikasi di VM ini: flag GPU Linux
  render.mjs mengasumsikan NVIDIA EGL dengan WebGL2 hardware; VM ini
  SwiftShader CPU saja. Demo 2D/SVG/Canvas murni aman.
- Semua demo 100 persen lokal saat render (nol URL eksternal di semua
  file demo, terverifikasi dengan grep): tidak ada Google Fonts, CDN,
  unpkg, jsdelivr. Masalah CDN Chrome headless di VM ini TIDAK berlaku
  di sini, selama `node_modules` terpasang.
- Satu run prompt biasanya TIDAK mencapai finish film asli; film asli
  melewati beberapa ronde iterasi + 2 ronde review rubric. Rencanakan
  ronde revisi.
- Film asli 10 detik; durasi lain hanya lewat mengubah `Output` di
  prompt dan membangun ulang (bukan stretch video jadi).
- Foto asli film 06-collage dan 18-hanazi TIDAK ada di repo (hanya
  hasil bake/cutout); regenerasi butuh rantai prep di luar repo
  (rembg/BiRefNet untuk 18-hanazi). 19-paperclip lengkap (stiker +
  peta included).
- Tidak ada CREDITS.md di demo mana pun, padahal prompt mewajibkannya;
  asal aset hanya tercatat di paragraf lisensi README dan script prep.
- Prompt 19-paperclip punya satu baris garbled di Creative seed
  (dua replacement character di tengah teks Mandarin).
- Lisensi: kode, prompt, docs, dan film di repo ini MIT. File pihak
  ketiga tetap di lisensinya masing-masing (sample instrumen VCSL, HDRI,
  tekstur kertas, foto, data peta Natural Earth: CC0/public domain;
  `site/vendor/highlight.min.js`: BSD-3-Clause; outline glyph dari font
  OFL, tetap OFL). Pakai hanya aset berlisensi komersial (CC0, OFL)
  untuk film baru.

## Kapan memakai skill lain

- lemo-opuscar: 66 gaya film code-made (bukan 15), pipeline berbeda
  (bukan harness/render.mjs ini). Pilih mg-styles-15 bila gaya yang
  dicari ada di katalog 15 ini, atau bila butuh soundtrack tersintesis
  mgaudio.
- bang-motion: deliverable satu index.html (GSAP + Three.js) yang
  autoplay dan loop seperti video; pilih itu untuk opener/promo/kinetic
  typography web. mg-styles-15 adalah film 10 detik dengan renderer
  frame-by-frame ke MP4, bukan halaman autoplay.
- cartoon-3d-short / Remotion (pipeline house): untuk video explainer
  60 detik dengan VO dan subtitle (Wiretap, Ijazah, Como). mg-styles-15
  adalah database gaya dan mesin render film pendek; gaya dari sini
  bisa diadaptasi ke shot Remotion, tapi jangan campur pipeline
  rendernya tanpa diputuskan Lead.
