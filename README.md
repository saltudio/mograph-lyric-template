# Mograph Lyric Template

Template Remotion untuk membuat video lirik bergaya motion graphics (kinetic typography) untuk lagu apa saja. Format bawaan 1080x1920, 60 fps, cocok untuk TikTok, Reels dan Threads.

Data lagu (lirik, detik tiap kata, beat, warna, font, elemen per baris) ada di satu file: `template/public/song/song.json`. Ganti file itu, kode tidak perlu diubah. Gaya dan gerak disesuaikan per lagu.

## Showcase: Perunggu, "Biang Lara"

![Preview Biang Lara](showcase/biang-lara-preview.gif)

Video lengkap (53 detik, dengan lagu): https://www.threads.com/@achdfaizal/post/Dgg29g0lSaa

![Contact sheet Biang Lara](showcase/biang-lara-contact-sheet.jpg)

Yang dipakai di video itu:
- Kamera estafet KMMS v3 yang tidak pernah berhenti, tiap gerak dua arah.
- Kata hero besar (Anton, Poppins 900) yang dipecah per suku kata, satu aksen kode (JetBrains Mono).
- Satu elemen pendukung per baris sesuai makna lirik: bianglala 3D, gondola beku di tengah angin dan hujan, speedometer, lampu taman, balon hati, tirai.
- Tiap kata muncul pada detik ia dinyanyikan (toleransi 80 ms), teks berdenyut di beat.
- Render di Google Colab, dua sesi GPU (L4 dan T4).

Lagu "Biang Lara" milik Perunggu. Repo ini hanya berisi kode dan gambar pratinjau tanpa audio.

## Isi repo

```
template/        proyek Remotion siap pakai
  src/kit.tsx      KMMS v3 mograph_kit (easing, kamera estafet, zoom optik, motion blur, beat bloom)
  src/camera.ts    kamera otomatis dari timing lirik
  src/Typo.tsx     4 mekanik teks: mask, blur, slam, letters
  src/elements/    elemen pendukung per baris (ring, burst, card, wave) + tempat elemen barumu
  public/song/     song.json + contoh lirik
  public/fonts/    Anton, Poppins 900, Plus Jakarta Sans, JetBrains Mono (lisensi OFL)
tools/
  beats.py         tempo, beat, downbeat dari WAV
  vocal_env.py     pisah vokal kasar + energi vokal
  word_sync.py     detik tiap kata dinyanyikan, ditulis ke song.json
  mux.sh           gabung video + audio dengan fade, plus salinan kecil untuk dibagikan
skills/          13 skill motion yang dipakai (baca SKILL.md tiap folder)
docs/WORKFLOW.md alur lengkap dan aturan gerak
docs/COLAB.md    render penuh di Colab GPU
```

## Cara pakai

Butuh: Node 20+, Python 3 dengan numpy dan scipy, ffmpeg. Untuk sinkron kata: `pip install faster-whisper`.

```bash
cd template
npm install

# 1. beat
python ../tools/beats.py lagu.wav ../work/beats.json

# 2. sinkron kata (lirik.txt = satu baris lirik per baris, ejaan resmi)
python ../tools/vocal_env.py lagu.wav ../work/
python ../tools/word_sync.py ../work/ lirik.txt ../work/beats.json public/song/song.json --lang id

# 3. isi arah visual per baris di public/song/song.json (hero, entry, element, style)

# 4. cek still di beberapa detik
npm run still -- 2.5 8.0 15.2

# 5. preview gerak 10 detik, lalu render penuh
npx remotion render src/index.ts LyricMV out/preview.mp4 --gl=swangle --frames=0-599
npm run render

# 6. gabung audio (fade in 1 dtk, fade out 3 dtk)
../tools/mux.sh out/video-noaudio.mp4 lagu.wav 1.0 3.0 out/final.mp4
```

Edit langsung sambil lihat hasil: `npm run studio`.

## Format song.json

```json
{
  "title": "Judul", "artist": "Artis",
  "fps": 60, "width": 1080, "height": 1920, "duration": 53.0,
  "fadeIn": 1.0, "fadeOut": 3.0,
  "style": {"bg": "#0E0B1F", "bg2": "#2A1F55", "fg": "#F4EEDC",
            "accent": "#FFB547", "accent2": "#FF5C8A",
            "heroFont": "Hero", "bodyFont": "Body", "grain": true},
  "beats": [0.24, 0.73],
  "downbeats": [1.22],
  "lines": [
    {"text": "Biang lara berputar pelan", "start": 1.22, "end": 5.1,
     "words": [{"w": "Biang", "t": 1.22}, {"w": "lara", "t": 1.95}],
     "hero": ["BERPUTAR"], "entry": "slam", "element": "ring"}
  ]
}
```

Font yang tersedia: `Hero` (Anton), `Punch` (Poppins 900), `Body` (Plus Jakarta Sans 800), `Mono` (JetBrains Mono).

## Menyesuaikan gaya dan gerak

- **Warna dan font**: blok `style` di song.json.
- **Mekanik teks**: `entry` per baris. Selang-seling, jangan sama di baris berurutan.
- **Elemen pendukung**: elemen bawaan hanya contoh. Untuk lagu baru, buat komponen di `src/elements/` yang sesuai makna liriknya (objek 3D, UI chat, peta, kalender, kertas, neon), daftarkan di `ELEMENTS`, isi namanya di `element`. Aturannya ada di `skills/lyric-mograph`: campur jenis elemen, UI paling banyak sekitar 25 persen baris, kode paling banyak sekali.
- **Kamera**: pola langkah dan kurva di `src/camera.ts`. Kurva lain ada di `EZ` (`src/kit.tsx`): `expoPop`, `sharpMax`, `impactSlam`, `cardUnfold`, `whipExit`, dan lainnya.
- **Referensi gaya**: bedah video referensi 3 lapis (2, 6 dan 30 fps) sebelum menulis gerak. Caranya di `skills/kinetic-mograph-master`.

## Catatan jujur

- `word_sync.py` diuji pada Biang Lara: 21 dari 34 kata jatuh dalam 80 ms dari versi yang sudah dicek dengan telinga, sisanya meleset 0,1 sampai 1,9 detik dan sebagian besar ditandai draf. Tetap dengar ulang semua kata draf.
- Pilihan downbeat otomatis bisa salah satu ketukan. Cek dengan telinga.
- Elemen contoh sengaja sederhana. Kualitas video ditentukan oleh elemen per baris yang kamu desain untuk lagunya.
- Render di komputer tanpa GPU lambat (sekitar 1 detik per frame atau lebih). Untuk video penuh pakai Colab.

## Kredit

- `kit.tsx` dan skill `kinetic-mograph-master`: KMMS v3 oleh @saptakusuma03 (TikTok).
- `motion-craft`: RajaskaJanuardani, MIT.
- `mg-styles-15`: MIT.
- Font: SIL Open Font License (lihat `template/public/fonts/OFL.txt`).
- Lisensi skill lain mengikuti sumber masing-masing. Cek sebelum repo ini dibuat publik.
