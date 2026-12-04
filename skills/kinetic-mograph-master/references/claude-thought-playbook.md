PLAYBOOK V2.1: BEDAH REFERENSI 30 FPS & ARSITEKTUR KINETIC MOGRAPH DI REMOTION ("CLAUDE THOUGHT")

Panduan sistematis untuk membedah video referensi hingga tingkat mikro 30 fps, menerjemahkannya ke aturan gerak berkode, dan membangun kinetic motion graphics kelas komersial di Remotion tanpa hasil kaku ala slide PowerPoint.

0. Prinsip Inti

1. Mograph adalah sistem gerak, bukan kumpulan elemen. PowerPoint menjawab "elemen apa yang muncul". Mograph menjawab "apa yang bergerak di setiap frame, bagaimana kecepatannya bersambung, dan elemen jembatan apa yang terbawa ke scene berikutnya".
2. Storyboard hanya menentukan isi; gerakan harus dirancang terpisah. Storyboard 100% akurat tanpa desain gerak tetap terasa seperti slide.
3. Visual di mata manusia selalu di atas angka metrik. Metrik near_static dan mean_jerk hanyalah radar deteksi awal, bukan tujuan akhir. Dilarang menyuntikkan goyangan Math.sin/Math.cos buatan demi mengejar angka 0%.
4. Referensi wajib diubah menjadi aturan yang bisa dikodekan (frame eksak 30 fps, kurva cubicBezier, jarak piksel, titik overlap), bukan kata sifat kabur ("keren", "smooth").
5. Pisahkan tegas gerak 1-arah vs multi-arah: gunakan Long-Tail Sharp Easing (keyframe panjang + kurva tajam) untuk gerak 1 arah dan Additive Keyframe Overlapping untuk gerak multi-arah.

1. Membedah Video Referensi (3 Lapis Wajib)

1a. Tiga Lapis Inspeksi
- Lapis 1, gambaran besar (2-3 fps): petakan struktur global - jumlah scene, urutan, ritme, palet, dan beat kontras.
- Lapis 2, mekanisme transisi (6-10 fps): petakan cara perpindahan - whip-pan, zoom-through, match-cut, portal morph, wipe.
- Lapis 3, bedah mikro (30 fps penuh, tanpa lompatan frame): wajib dilakukan pada momen kritis (stepped/staccato glitch 1-2 frame per pose, 3D flip, cursor click, match-cut, dan morfosis objek). Cacat 1 frame tidak akan pernah terlihat di 2 fps maupun 6 fps.
- Jangan menilai dari satu frame diam. Gerak hanya terlihat dari selisih antar frame berurutan.

1b. Pertanyaan Wajib untuk Setiap Momen

- Apa yang bergerak & apa parent-nya?
Contoh Jawaban Berkode (Umum): Header + tab kategori + grid konten di dalam 1 parent scroll container
- Gerak 1 arah atau multi-arah?
Contoh Jawaban Berkode (Umum): 1 arah (kartu/foto membesar: Long-Tail Sharp Easing) vs multi-arah (objek melambung lalu jatuh, atau kamera zoom -> pan: Additive Overlapping)
- Berapa frame & kurva apa?
Contoh Jawaban Berkode (Umum): 40-76 fr dengan EZ.expoPop (0.06, 0.96, 0, 1) untuk pop instan berekor halus, atau EZ.sharpMax (0.42, 0, 0, 1) untuk kamera panjang
- Urutan & titik overlap-nya?
Contoh Jawaban Berkode (Umum): Kata 1 masuk, jeda +/-6 fr kata 2 masuk; gerak kamera ke-2 mulai di 65%-84% progres gerak ke-1
- Apa jembatan (bridge) ke scene berikutnya?
Contoh Jawaban Berkode (Umum): Objek utama (logo/kartu) tetap di layar (true match-cut) sementara latar berubah lewat radial iris atau zoom-through

1c. Hal yang Harus Dicari
- Transisi: blur-whip, zoom-through, match-cut, radial iris, wipe. Catat durasi frame eksaknya.
- Cara teks muncul: per huruf, per kata, per baris, dari mask/blok, atau dari blur.
- Perilaku layout: apakah baris teks re-center saat kata bertambah, apakah ikon menggeser teks.
- Kamera & hierarki parent: apakah seluruh elemen satu halaman ikut bergerak bersama kamera, atau ada lapisan parallax.
- Ritme & kontras: kapan cepat, kapan menahan (settle ekor panjang), kapan ada beat kontras (misalnya satu scene gelap di antara scene terang).
- Apa yang sengaja tidak ada: referensi kelas komersial sering sangat bersih tanpa dekorasi berlebihan-hanya sedikit objek yang digerakkan dengan sangat presisi.

2. Dari Pengamatan Menjadi "Kosakata Gerak"

Ubah hasil bedah menjadi aturan konkret yang bisa langsung dikodekan:
- Teks masuk per kata: blur 14px -> 0, naik 18px -> 0, skala 0,94 -> 1, durasi 24-30 fr, EZ.expoPop.
- Kartu/foto pop-in (1 arah): scale 0,12 -> 1,0, durasi panjang 38-76 fr, EZ.expoPop (cepat di 6 frame awal, ekor terus mengembang halus tanpa V = 0).
- Objek berubah arah (misal melambung naik lalu jatuh): y = y0 + add(naik, EZ.sharpMax) + add(turun, EZ.fastGlide) dengan overlap 6-9 frame.
- Logo zoom-through / liquid wipe: skala eksponensial menyusut 12 -> 1 dalam 40-50 fr memakai EZ.expoPop + blur ringan 3-4px agar siluet tetap tajam.
- Kamera estafet multi-segmen: seluruh perpindahan dijumlahkan aditif dengan overlap 65%-84%, durasi panjang + kurva semakin tajam saat durasi makin panjang.

3. Mendesain Sistem Sebelum Menulis Kode

1. Durasi & fps: hitung dalam frame (misal 20 dtk x 30 fps = 600 frame).
2. Pecah jadi scene: beri tiap scene satu fungsi jelas (hook, reveal, demo UI, kontras, bukti, CTA) beserta jatah frame.
3. Rancang jembatan antar scene sebelum mengisi teks/aset.
4. Batasi palet (4-5 warna) dan tipografi (1 keluarga font, 2-3 bobot).
5. Satu fokus utama per scene; jangan semua elemen berteriak bersamaan.

4. Arsitektur Kode (Remotion & Unified Parenting)

- Komponen reusable (scripts/mograph_kit.tsx): add, longTail, evalCamChain, evalCam6D, useF, Row, Tile, Trans, LiveWaveform.
- Unified Parenting World Canvas: Semua elemen yang berada dalam satu ruang kamera/halaman (misal header + tab + grid kartu, atau kartu UI + kursor interaktif) WAJIB menjadi child dari SATU wrapper transform yang sama. Jangan pernah memisahkan transformasi kamera ke dua wrapper berbeda yang rawan desync.
- Set transformOrigin: '0 0' pada <AbsoluteFill> pembungkus kamera saat memakai rumus pusat kanvas translate3d(cx, cy, 0) scale(s) translate3d(-cx, -cy, 0).
- Ukur teks via Canvas 2D (measureTextWidth), jangan menebak agar animasi re-center presisi.
- Turunkan efek dari data: motion blur kamera proporsional dengan kecepatan (|pos(f) - pos(f-1)| x k), bukan angka statis.
- Hanya pakai remotion core bila memungkinkan agar tidak gagal dependency di sandbox.

5. Resep Teknik Teruji Produksi

- Pop-in Kartu / Grid (1 arah)
Cara Implementasi (Terverifikasi 30 fps): Long-Tail Sharp Easing: longTail(f, start, 38..76, 0.12, 1.0, EZ.expoPop) + placeholder solid (bukan transparan)
- Gerak 2 Arah Objek (Arc)
Cara Implementasi (Terverifikasi 30 fps): Additive Keyframe Overlapping (Project 4): y = y0 + add(naik, EZ.sharpMax) + add(turun, EZ.fastGlide) dengan overlap 6-9 frame
- Blur-in Kata + Re-center
Cara Implementasi (Terverifikasi 30 fps): opacity, blur(14px -> 0), translateY(18 -> 0), scale(0.94 -> 1) selama 24-30 fr (EZ.expoPop), hitung lebar efektif dengan measureTextWidth
- Stepped / Staccato Glitch
Cara Implementasi (Terverifikasi 30 fps): Blok aksen muncul bertahap (stepped 1-2 frame per pose) tepat di ujung teks yang sedang terbuka-bukan digeser linear
- True Match-Cut Antar Mode
Cara Implementasi (Terverifikasi 30 fps): Pertahankan objek utama sebagai 1 entitas DOM yang sama, ubah latar di baliknya lewat clipPath: circle(r% at 50% 50%) (radial iris) - nol ghosting
- Perubahan Warna Kartu/Tombol
Cara Implementasi (Terverifikasi 30 fps): Tumpuk 2 lapisan (awal & akhir) lalu animasikan opacity kontinu 6-9 fr (dilarang sakelar boolean val > 0.45)
- Safe 3D Flip (rotateY)
Cara Implementasi (Terverifikasi 30 fps): Batasi sudut maksimum +/-72deg + apex motion blur (Math.sin(p * Math.PI) * 5px) agar tidak hilang 1 frame di 90deg
- Reveal Setelah Hard Beat-Hit
Cara Implementasi (Terverifikasi 30 fps): Inbound zoom-slam (scale 1.45 -> 1.0 + blur 15px -> 0, EZ.expoPop) - jangan spring dari scale(0)
- Logo Akhir / Wordmark
Cara Implementasi (Terverifikasi 30 fps): Long-Tail Sharp Easing (50-66 fr, EZ.expoPop) + micro lockup scale (0.94 -> 1.04) agar tidak berhenti kaku sebelum fade-out
- Garis Digambar / Ring Progress
Cara Implementasi (Terverifikasi 30 fps): SVG pathLength=1, animasikan strokeDashoffset dengan kurva adaptif

6. Daftar "Anti-PowerPoint"

Setiap elemen utama harus memiliki tiga fase yang jelas:
1. Gerak masuk (Long-Tail Sharp Easing expoPop, blur-in, inbound slam, atau SVG path draw)
2. Gerak hidup (ekor perlambatan panjang dari Long-Tail Sharp Easing, perpindahan kamera berarah, atau interaksi UI - bukan goyangan looping sin/cos)
3. Gerak keluar (whip-pan, match-cut, radial iris, atau keluar penuh melewati batas viewport)

Aturan keras:
- Tidak ada momen elemen berhenti mati secara janggal (V = 0) di tengah sambungan gerak atau di akhir reveal logo.
- Tidak ada layar kosong atau hard cut tak disengaja antar scene.
- Setiap scene membawa minimal satu jembatan visual (bridge) dari scene sebelumnya.
- Tidak ada pola "fade-in polos lalu diam kaku".
- Tidak ada satu jenis kurva/transisi dipakai seragam untuk semua elemen-sesuaikan kurva dengan durasi dan karakter gerak.
- Ritme bervariasi: ada bagian cepat-punchy, ada bagian settle ekor panjang, dan ada beat kontras.

7. QA Visual 30 fps (Anti-Bias Angka)

1. Tonton hasil render dalam strip 30 fps penuh berdampingan (R/M) dengan referensi pada setiap transisi, morfosis, glitch, dan akhir logo.
2. Periksa cacat visual nyata: objek tertinggal kamera (unparented), bocor frame / potongan latar mendadak antar scene, boolean snap 1 frame, vanishing frame rotateY(90deg), 1-2 frame kosong setelah beat-hit, double cursor, atau goyangan looping sin/cos.
3. Audit tepi: teks terpotong, elemen keluar layar sebelum waktunya, atau font fallback melebarkan teks.
4. Gunakan metrik qa_and_audio_tools.py metrics hanya sebagai pemeriksaan sekunder (pada --fps yang sama persis dengan referensi, cek CENTER 50%x50%). Revisi selalu berdasar temuan visual nyata, bukan demi mengejar angka 0%.

8. Template Instruksi untuk Agent di Context Window Baru

Kamu membuat kinetic motion graphics di Remotion. Sebelum menulis kode:
1. Bedah referensi dalam 3 lapis (2-3 fps untuk struktur, 6-10 fps untuk transisi, dan 30 fps penuh untuk glitch, 3D flip, match-cut, serta morfosis mikro).
2. Ringkas jadi 8-12 aturan gerak berkode (frame eksak, kurva cubicBezier, jarak piksel, dan hierarki parenting).
3. Pisahkan tegas dua hukum fisika:
- Multi-arah (2+ perubahan arah) -> pakai Additive Keyframe Overlapping (P_total = P0 + Sum dP_i, overlap 65%-84%).
- Satu arah tunggal -> pakai Long-Tail Sharp Easing (1 keyframe panjang 38-118 fr + kurva tajam EZ.expoPop untuk pop instan atau EZ.sharpMax untuk kamera panjang).
4. Bangun dengan Unified Parenting (semua elemen dalam satu ruang kamera berada di satu parent container) dan komponen reusable dari scripts/mograph_kit.tsx.

Aturan keras: visual manusia > angka metrik; dilarang menambah Math.sin/Math.cos wobble pada kamera; dilarang piecewise if/else untuk gerak 2 arah; dilarang sakelar boolean warna 1-frame; dilarang rotateY(90deg) tanpa batas aman; pastikan elemen scene lama keluar penuh dari viewport sebelum transisi.

Setelah render: inspeksi visual 30 fps penuh berdampingan dengan referensi pada seluruh transisi dan objek kunci, perbaiki setiap cacat mikro maupun makro sebelum menyerahkan hasil final.

9. Kesalahan Umum yang Bikin Hasil Jadi Slide / Terasa Aneh

- Menulis scene sebagai layout statis lalu hanya memberi fade-in.
- Bias terhadap angka near_static = 0% sehingga menambahkan wobble sin/cos atau goyangan rotateY bolak-balik yang terlihat looping di mata manusia.
- Memaksa satu template kurva untuk semua kebutuhan (misal memakai (0.42, 0, 0, 1) pada pop-in 76 frame sehingga objek tampak kecil terlalu lama di awal).
- Memakai keyframe pendek (8-20 fr) untuk gerak 1 arah sehingga objek langsung berhenti mati (V = 0) sebelum scene berakhir.
- Memisahkan elemen satu halaman UI ke wrapper berbeda (unparented) sehingga ada objek tertinggal saat kamera bergerak.
- Memakai if/else piecewise untuk menyambung dua arah gerak objek yang sama sehingga objek membeku di puncak.
- Tidak pernah menonton hasil render sendiri di 30 fps penuh sebelum diserahkan.

Kosakata Craft Komersial Lanjutan (Gunakan dengan Intuisi, BUKAN Template!)

Teknik berikut ditemukan langsung dari pembedahan proyek komersial Alight Motion skala penuh (Gemini 3 & New Project 86). Peringatan keras: jangan jadikan efek-efek ini template wajib di setiap video-pakai hanya ketika intuisi editorial, mood lagu, dan struktur visual memang membutuhkannya:

- Jembatan Silau Cahaya (lift + exposure / beatBloom): Alih-alih kotak putih solid keras, gunakan radial screen light-bloom lembut (exposure 0 -> 2 -> 0 atau beatBloom()) yang memuncak tepat di beat cut agar gambar seolah menyala dari dalam.
- Unfold Reveal via width/height (size), Bukan scale: Untuk memunculkan kartu foto, search bar, atau pil UI tanpa membuat gambar/border tampak gepeng, kunci scale tetap dan animasikan width/height memakai EZ.cardUnfold (0.34, 0, 0, 1) atau EZ.sharpMax.
- Masking Baseline Bersih (blending="exclude" / overflow: hidden): Teks judul yang muncul naik dari garis tak terlihat terasa jauh lebih bersih dibanding fade-in datar; padukan dengan EZ.expoPop atau elastic lembut.
- Double-Stacked Glow (drop-shadow Sempit + Lebar): Untuk teks hero neon/putih di atas latar gelap, tumpuk 2 lapis glow (radius sempit terang + radius lebar lembut) agar isi huruf tetap terbaca tajam di tengah pendaran.
- Kartu 3D flip3 + Tarikan Miring skewX: Saat beberapa kartu foto menyebar di ruang 3D, berikan sudut engsel rotateX/Y berbeda per kartu dan sedikit skewX saat kamera menarik mundur untuk sensasi kecepatan perspektif.
- Garis Coretan 2-Titik (drawing.progress Center-Out): Untuk garis bawah aktif atau pita aksen 3D, gerakkan start: 100% -> 0% dan end: 0% -> 100% bersamaan agar garis mekar dari tengah ke dua sisi.
- cyclic Micro-Wiggle Lokal Hanya pada Ikon Aksen: Boleh memberi goyangan mikro singkat pada ikon kecil yang sedang ditarik/interaktif-tetapi tetap dilarang keras pada kamera utama.
