# Alur kerja lengkap

1. **Lagu dan potongan.** Pakai file audio milikmu (WAV 16-bit). Potong di awal baris lirik atau di downbeat. Audio penyanyi tidak diubah, hanya fade in/out.
2. **Lirik resmi.** Cek ejaan dari minimal 2 sumber (situs lirik, Shazam, LRCLIB). Tulis satu baris lirik per baris di `lirik.txt`. Tanda petik dihapus otomatis di layar.
3. **Beat.** `python tools/beats.py lagu.wav work/beats.json`. Downbeat yang dipilih otomatis bertanda [DRAF], dengar ulang.
4. **Sinkron kata.** `python tools/vocal_env.py lagu.wav work/` lalu `python tools/word_sync.py work/ lirik.txt work/beats.json template/public/song/song.json --lang id`. Kata bertanda `"draf": true` wajib didengar ulang dan dikoreksi di `song.json`. Target: tiap kata muncul dalam 80 ms dari saat dinyanyikan.
5. **Arah visual (bagian yang paling menentukan).** Untuk tiap baris isi di `song.json`:
   - `hero`: kata yang dibuat besar (1 sampai 2 kata per baris).
   - `entry`: `mask`, `blur`, `slam` atau `letters`. Jangan pakai mekanik yang sama di baris berurutan.
   - `element`: elemen pendukung yang sesuai MAKNA baris itu (lihat `skills/lyric-mograph`). Buat komponen baru di `template/src/elements/` kalau contoh bawaan tidak cocok.
   - Gaya warna dan font di blok `style`.
6. **Stills dulu.** `npm run still -- 2.5 8.0 15.2 ...` (satu detik per baris). Cek dengan mata: teks tidak menutupi elemen utama, tidak terpotong, tiap baris terasa beda.
7. **Preview gerak.** Render 10 sampai 15 detik (`--frames`). Gerak dinilai dengan mata, bukan dari still.
8. **Render penuh** di Colab (lihat `COLAB.md`), lalu `tools/mux.sh`.
9. **Posting.** Kalau lagunya berhak cipta, posting dengan sound resmi platform (TikTok/IG), bukan audio dari file video.

## Aturan gerak (dari KMMS v3)

- Kamera tidak pernah berhenti. Langkah kamera berikut mulai sebelum langkah sebelumnya selesai (overlap 65 sampai 82 persen).
- Selalu dua arah sekaligus: zoom + pan, atau zoom + rotasi.
- Teks besar dan berani, boleh terpotong tepi frame saat bergerak, lalu mendarat.
- Elemen dibangun di layar, keluar lewat terbang diagonal atau zoom-through, bukan fade.
- Event baru kira-kira tiap 1 detik, ganti scene tiap 3 sampai 5 detik.
- Angka atau panel tidak boleh menutupi visual utama saat diam. Kalau perlu, muncul sebentar lalu mengecil ke pojok.
