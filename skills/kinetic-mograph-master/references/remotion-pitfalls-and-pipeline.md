REMOTION PRODUCTION PIPELINE, 12 JEBAKAN NYATA & STANDAR QA 30 FPS

Catatan teknis lapangan yang sudah teruji langsung pada berbagai proyek komersial Remotion di lingkungan VM sandbox.

1. Dua Belas Jebakan Teknis Remotion yang Wajib Dihindari

1. Bias Metrik QA (near_static = 0%) yang Merusak Visual:
- Jebakan: Menyuntikkan Math.sin/Math.cos wobble pada kamera atau menggoyang rotateY bolak-balik demi membuat near_static menjadi 0,00%.
- Solusi: Hapus seluruh osilasi buatan. Gunakan Long-Tail Sharp Easing (keyframe panjang 38-118 frame + kurva tajam) untuk gerak 1 arah dan Additive Keyframe Overlapping untuk gerak multi-arah. Visual di mata manusia selalu di atas angka.
2. Bocor Frame & Pemotongan Latar Mendadak Antar Scene:
- Jebakan: Menyalakan backgroundColor opaque pada wrapper scene baru tepat di frame tertentu ketika elemen scene lama (misal baris terakhir grid yang sedang scroll) belum keluar penuh dari batas layar-sehingga elemen lama tampak "tiba-tiba terpotong/menghilang".
- Solusi: Pastikan jarak gerak/scroll scene lama membersihkan seluruh elemen di luar viewport (y < -200px) sebelum scene baru masuk penuh, dan biarkan wrapper scene baru transparent di atas kanvas dasar bersama.
3. Unparented Layers (Objek Tidak Ikut Kamera):
- Jebakan: Memisahkan elemen satu halaman/dunia (misal header, tab kategori, grid konten, atau kursor di atas kartu UI) ke dalam div berbeda dengan fungsi translateY/scale terpisah.
- Solusi: Bungkus seluruh elemen dalam satu ruang kamera ke satu parent container agar pergerakan kamera menggerakkan semuanya serentak dan presisi.
4. Boolean Color/State Snap 1-Frame (val > 0.45):
- Jebakan: Mengubah warna kartu/tombol/latar dengan kondisi boolean (misal isDark = morph > 0.45), menyebabkan lompatan visual kasar dalam 1 frame.
- Solusi: Tumpuk 2 lapisan (awal & akhir) dan animasikan opacity lapisan atas secara kontinu selama 6-9 frame.
5. 3D Flip Vanishing Frame (rotateY(90deg)):
- Jebakan: Pada rotasi rotateY(90deg) tepat, elemen 2D menipis menjadi lebar 0px, menciptakan 1 frame kosong mendadak di tengah transisi flip.
- Solusi: Batasi rentang sudut ke 0deg -> 72deg (keluar) dan -72deg -> 0deg (masuk) disertai apex motion blur (Math.sin(flipP * Math.PI) * 5px).
6. spring() dari scale(0) Setelah Hard Beat-Hit:
- Jebakan: Memulai kemunculan logo/teks dengan spring({frame: f - beat}) dari scale(0) tepat setelah flash 2 frame, menghasilkan 1-2 frame layar kosong gelap.
- Solusi: Gunakan inbound zoom-slam (scale 1.45 -> 1.0 + blur 15px -> 0) memakai EZ.expoPop atau EZ.sharpMax sehingga di frame pertama setelah flash objek sudah hadir penuh.
7. Salah Memakai cubicBezier(0.42, 0, 0, 1) untuk Pop-In Panjang:
- Jebakan: Pada durasi 76 frame, x1 = 0,42 baru mencapai 2,6% di t = 10% (7-8 frame awal masih tampak seperti titik kecil).
- Solusi: Untuk objek pop-in yang harus segera besar lalu tetap meluncur panjang, gunakan EZ.expoPop = cubicBezier(0.06, 0.96, 0.0, 1.0) (langsung mencapai 78,9% di t = 10%).
8. Black Flash di Tengah Transisi Crossfade (Trans Opacity Bug):
- Jebakan: Memakai opacity = inP * (1 - outP) pada scene lama dan baru sekaligus.
- Solusi: Biarkan scene lama tetap opaque (opacity = inP) sambil blur + sedikit membesar, sementara scene baru di atasnya melakukan fade-in dari blur.
9. <AbsoluteFill> Off-Center (inset: -80 & transformOrigin):
- Jebakan: <AbsoluteFill> memaksa width/height: 100% dan transformOrigin: '50% 50%', sehingga inset negatif atau rumus kamera translate(cx, cy) scale(s) translate(-cx, -cy) bisa bergeser ke kiri-atas.
- Solusi: Set eksplisit transformOrigin: '0 0' saat memakai rumus kamera berpusat (cx, cy), dan hindari inset negatif pada <AbsoluteFill>.
10. Error <Audio> ECONNREFUSED ::1:3000 & Batas --concurrency:
- Solusi: Render H.264 tanpa komponen <Audio>, lalu mux audio asli dengan FFmpeg:
          ffmpeg -y -i raw_video.mp4 -i audio.mp3 \
            -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest final_output.mp4
- Sesuaikan --concurrency pada Remotion CLI dengan jumlah core CPU VM (nproc, misal --concurrency=2).
11. Sinkronisasi Audio Waveform Tanpa <Audio>:
- Ekstrak envelope RMS per frame (30 fps) menjadi file JSON memakai scripts/qa_and_audio_tools.py audio, lalu aktifkan "resolveJsonModule": true di tsconfig.json agar komponen <LiveWaveform> atau elemen audio-reactive bisa langsung mengimpor data amplitudo akurat per frame.
12. Aset Visual / Meme / Poster Referensi Spesifik:
- Jika pencarian gambar web hanya mengembalikan foto stok generik yang tidak cocok dengan meme atau visual spesifik pada referensi, ekstrak dan potong bersih dari frame referensi (pastikan area teks/UI lama di tepi dibersihkan agar tidak muncul ghost text) atau bangun ulang sebagai komponen vektor/editorial SVG yang tajam.

2. Standar QA 30 fps yang Jujur

1. Inspeksi Visual 30 fps Penuh (Wajib Utama): Ekstrak frame 30 fps pada setiap transisi, morph, glitch, dan akhir logo, lalu bandingkan berdampingan (R/M) dengan referensi. Pastikan tidak ada jeda mati V = 0, tidak ada objek unparented, tidak ada bocor frame, dan tidak ada double cursor.
2. Audit Metrik Sekunder (Setara Sampling FPS): Gunakan qa_and_audio_tools.py metrics pada --fps yang sama persis dengan referensi (--fps 10 atau --fps 30) dan selalu periksa CENTER (50%x50%) - bukan sebagai target yang dipalsukan dengan wobble, melainkan untuk memastikan tidak ada segmen subjek utama yang terlewat membeku.

13. Zoom Linear (s0 + (s1 - s0) * p) pada Perubahan Skala Besar (>2x):
- Jebakan: Menginterpolasi scale secara linear dari 7.3 -> 1.08 membuat 2 frame awal anjlok drastis dan melempar posisi fokus subjek keluar layar.
- Solusi: Gunakan expZoom(s0, s1, p) dan expZoomFocus() dari mograph_kit.tsx (s = s0 (s_1/s_0)^p) sehingga kecepatan zoom optik konstan dan subjek terkunci presisi.
14. Efek Stroboskopik pada Whip-Pan / Swipe Cepat (0 px Blur):
- Jebakan: Perpindahan 150-400 px dalam 1 frame pada 30 fps tanpa motion blur terlihat patah-patah di mata manusia.
- Solusi: Hitung kecepatan lewat finite difference (velBlur(now, prev, gain, cap)) dan terapkan SVG <feGaussianBlur stdDeviation="bx by" /> dinamis (hanya aktif saat blur > 0.5px).
15. Hard Cut Tersembunyi Antar-Babak & Ikon Dobel Saat App-Minimize:
- Jebakan: Melepas (unmount) Act lama saat koordinat kameranya belum persis sama dengan Act baru memicu lonjakan diff > 50 (kedipan gelap). Begitu pula mengecilkan layar app di depan ikon statis pada scale = 1.0 memicu ikon dobel.
- Solusi: Pastikan koordinat (focusX, focusY, scale) identik di frame handoff, lakukan app-minimize saat kamera Home Screen masih zoomed-in (scale ~1.7-2.4) tepat ke slot ikon, lalu crossfade ikon statis masuk setelah kartu selesai mengecil.
