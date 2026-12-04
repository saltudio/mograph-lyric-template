FISIKA GERAK ALIGHT MOTION: ADDITIVE KEYFRAME OVERLAPPING & LONG-TAIL SHARP EASING

Dokumen ini membedah secara matematis seluruh proyek Alight Motion referensi (New Project 4.xml varian halus & cepat, New Project 5.xml, serta New Project 21/22/23.xml) yang telah diverifikasi presisi pada 30 fps.

1. Pembeda Utama: Kapan Pakai Overlapping vs Long-Tail Sharp Easing

Kesalahan paling umum AI adalah memaksa semua hal memakai overlapping atau memaksa satu template kurva untuk semua kebutuhan. Pisahkan tegas dua teknik berikut:

- Additive Keyframe Overlapping
Kapan Dipakai: Gerak multi-arah (objek/kamera mengubah arah 2x atau lebih); Mekanisme Matematika: P(t) = P0 + Sum(dP_i(t)), segmen baru mulai di 65%-84% segmen lama; Contoh Nyata: Bola naik lalu turun (Project 4), kamera zoom -> whip-pan -> zoom-out (Project 23)
- Long-Tail Sharp Easing (Keyframe Ekor Panjang)
Kapan Dipakai: Gerak 1 arah tunggal (hanya butuh 1 keyframe dari A ke B tanpa berbalik arah); Mekanisme Matematika: 1 keyframe panjang (38-118 frame) + kurva sangat tajam (x2 -> 0,0 atau expoPop); Contoh Nyata: Foto/tile tumbuh dari kecil -> besar, search bar stretch, geser logo akhir (Project 5)

2. Bedah New Project 4.xml - Object Overlapping & Varian Cepat-Halus

Pada New Project 4.xml (totalTime = 2599 ms, 30 fps), sebuah lingkaran (Circle 1) bergerak NAIK (-410,65 px), lalu parent-nya (Null 1) menariknya TURUN (+393,67 px).

Varian A - Smooth Hang-Time (New Project 4 Versi 1)
- Child (Circle 1): 16,0 ms -> 1116,0 ms (durasi 1100,0 ms = 33,0 frame), kurva cubicBezier(0.42, 0.0, 0.3676, 1.0).
- Parent (Null 1): 916,0 ms -> 2116,0 ms (durasi 1200,0 ms = 36,0 frame), kurva cubicBezier(0.42, 0.0, 0.58, 1.0).
- Overlap terverifikasi: Move turun mulai pada 81,8% progres gerak naik (overlap 200,0 ms = 6,0 frame).

Varian B - Cepat tetapi Tetap Smooth (New Project 4 Versi 2)
- Child (Circle 1): 16,0 ms -> 1116,0 ms (durasi 1100,0 ms = 33,0 frame), kurva cubicBezier(0.42, 0.0, 0.0, 1.0) (x2 = 0,0, lemparan awal sangat tegas).
- Parent (Null 1): 850,0 ms -> 2532,0 ms (durasi 1682,0 ms = 50,5 frame), kurva cubicBezier(0.42, 0.0, 0.1407, 1.0) (mendarat cepat lalu melambat panjang).
- Overlap terverifikasi: Move turun mulai pada 75,8% progres gerak naik (overlap 266,0 ms = 8,0 frame).

Larangan Keras (Anti-Pola if/else):
Jangan pernah menulis gerak bola naik-turun secara piecewise (f < 118 ? naik : turun). Pola itu membuat bola membeku di puncak (V = 0). Selalu tulis secara aditif:
    const ballY =
      startY +
      add(f, 88, 116, -196, EZ.sharpMax) +   // Naik cepat, ekor lembut
      add(f, 107, 130, +128, EZ.fastGlide);  // Mulai di 68% gerak naik (overlap 9 frame!)

3. Bedah New Project 5.xml - Hukum Durasi vs Ketajaman Kurva (Long-Tail Sharp Easing)

Pada New Project 5.xml (totalTime = 5666 ms, 30 fps), durasi keyframe sengaja diperpanjang drastis agar kecepatan tidak pernah menyentuh V = 0, lalu diimbangi dengan kurva yang semakin tajam agar awal gerak tidak terasa lambat:

- Null 1 (Move 1)
Waktu Mulai -> Selesai: 16,0 ms -> 2183,4 ms; Durasi (ms / 30 fps): 2167,4 ms (65,0 frame); Kurva cubicBezier: (0.42, 0.0, 0.1851, 1.0)
- Null 2 (Move 2)
Waktu Mulai -> Selesai: 1716,0 ms -> 5650,0 ms; Durasi (ms / 30 fps): 3934,0 ms (118,0 frame); Overlap: 467,4 ms (14,0 frame) - mulai di 78,4% Move 1; Kurva cubicBezier: (0.42, 0.0, 0.0, 1.0)

Hukum Matematika yang Terbukti:
- Semakin panjang durasi keyframe (65 fr -> 118 fr), semakin kecil/tajam nilai x2 (0,185 -> 0,0).
- Mengapa? Karena pada durasi 118 frame (~4 detik), kurva simetris (0.42, 0, 0.58, 1) baru menempuh 50,0% jarak di tengah (t=50%) sehingga terasa lamban. Dengan x2 = 0,0, di t=50% jarak sudah mencapai 86,0% (tetap cepat & responsif di awal), lalu sisa 14% jarak disebar meluncur mulus di separuh durasi terakhir tanpa pernah berhenti mati (V = 0).

4. Tabel Verifikasi Matematis Kurva cubicBezier

Dihitung langsung melalui solusi numerik kurva Bezier kubik Bx(u) = t ==> y(t) = By(u):

- EZ.expoPop
Parameter (x1, y1, x2, y2): (0.06, 0.96, 0.000, 1.0); t=10%: 78,9%; t=20%: 90,5%; t=30%: 95,1%; t=50%: 98,7%; t=75%: 99,8%; t=90%: 100,0%; Karakter & Kegunaan Utama: Pop instan + ekor panjang (1 arah): foto/tile tumbuh dari kecil ke besar (38-76 fr), chips, logo akhir
- EZ.sharpMax
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.000, 1.0); t=10%: 2,6%; t=20%: 17,6%; t=30%: 55,6%; t=50%: 86,0%; t=75%: 97,4%; t=90%: 99,6%; Karakter & Kegunaan Utama: Kamera/transisi sangat panjang (60-118 fr): Project 5 Null 2, lemparan cepat Project 4
- EZ.sharpDeep
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.080, 1.0); t=10%: 2,5%; t=20%: 14,7%; t=30%: 46,1%; t=50%: 83,0%; t=75%: 96,9%; t=90%: 99,6%; Karakter & Kegunaan Utama: Macro zoom/pan 45-60 fr yang butuh ease-in rapi namun cepat tiba
- EZ.fastGlide
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.1407, 1.0); t=10%: 2,4%; t=20%: 13,2%; t=30%: 39,6%; t=50%: 80,2%; t=75%: 96,5%; t=90%: 99,5%; Karakter & Kegunaan Utama: Gerak jatuh objek (Project 4 Null 1), zoom-out cepat berekor halus
- EZ.p5Null1
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.1851, 1.0); t=10%: 2,4%; t=20%: 12,3%; t=30%: 35,6%; t=50%: 77,9%; t=75%: 96,1%; t=90%: 99,5%; Karakter & Kegunaan Utama: Segmen kamera awal panjang (50-70 fr, Project 5 Null 1)
- EZ.amTail
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.3556, 1.0); t=10%: 2,2%; t=20%: 10,0%; t=30%: 25,4%; t=50%: 66,5%; t=75%: 93,7%; t=90%: 99,1%; Karakter & Kegunaan Utama: Estafet kamera Move 1 (Project 23)
- EZ.amMid
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.4388, 1.0); t=10%: 2,1%; t=20%: 9,2%; t=30%: 22,4%; t=50%: 60,1%; t=75%: 91,9%; t=90%: 98,9%; Karakter & Kegunaan Utama: Estafet kamera standar Move 2 & 4 (Project 23)
- EZ.amSmooth
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.4984, 1.0); t=10%: 2,0%; t=20%: 8,7%; t=30%: 20,7%; t=50%: 55,6%; t=75%: 90,1%; t=90%: 98,6%; Karakter & Kegunaan Utama: Settle & drift kamera (Project 23 Move 5)
- EZ.amSym
Parameter (x1, y1, x2, y2): (0.42, 0.00, 0.5800, 1.0); t=10%: 2,0%; t=20%: 8,2%; t=30%: 18,7%; t=50%: 50,0%; t=75%: 87,1%; t=90%: 98,0%; Karakter & Kegunaan Utama: S-curve simetris untuk gerak pendek-menengah (20-36 fr)

Perbedaan Kritis EZ.expoPop vs EZ.sharpMax:
Pada durasi 76 frame (2,5 detik), di frame ke-7 (t ~ 10%), EZ.sharpMax baru bergerak 2,6% (karena x1=0.42, y1=0.0 menahan akselerasi awal), sehingga foto pop-in akan tampak seperti titik kecil terlalu lama. Sedangkan EZ.expoPop langsung mencapai 78,9% di frame ke-7 lalu terus membesar halus dari 79% -> 100% selama 69 frame berikutnya!

5. Bedah New Project 21, 22, 23.xml - Estafet Kamera (Ping-Pong Null Rig)

- Project 21 (SALAH / KAKU): 4 keyframe di 1 layer dengan jeda diam 234 ms (V = 0) di tengah.
- Project 22 (BENAR): Gerak 1 di Child (0 -> 1152 ms), Gerak 2 di Parent Null 1 mulai di 521 ms (overlap ~55%).
- Project 23 (ESTAFET 5 MOVE): Null 1 -> Null 1 Copy -> Null 1 Copy 2 dipakai bergantian dengan overlap 65%-84% (242-500 ms) sehingga menghasilkan 0 ms jeda mati dan belokan melengkung organik (inertia arc):
- Move 1 (Null 1): 0 -> 1500 ms, (0.42, 0, 0.356, 1)
- Move 2 (Null 1 Copy): 1039 -> 2455 ms (69% Move 1), (0.42, 0, 0.439, 1)
- Move 3 (Null 1 Copy 2): 1955 -> 3512 ms (65% Move 2), (0.42, 0, 0.580, 1)
- Move 4 (Null 1 Copy): 3270 -> 4612 ms (84% Move 3), (0.42, 0, 0.403, 1)
- Move 5 (Null 1 Copy 2): 4296 -> 5623 ms (76% Move 4), (0.42, 0, 0.498, 1)

6. Aturan Anti-Wobble & Anti-Looping

1. Dilarang memakai Math.sin(f * ...) / Math.cos(f * ...) pada kamera demi memalsukan near_static = 0%. Di mata manusia, osilasi sinusoidal terlihat seperti goyangan looping mabuk laut.
2. Dilarang menggoyangkan rotateY bolak-balik di tempat (-3deg -> +4deg -> -3deg). Kamera harus punya niat ruang yang jelas (mendorong masuk, whip-pan ke objek berikutnya, atau settle tenang dengan Long-Tail Sharp Easing).
3. Kapan freeze diperbolehkan: jeda dramatis yang memang mengikuti hening/drop audio, atau beat-hit 2 frame yang disengaja.

7. Hukum Zoom Optik Eksponensial & Focus-Lock (expZoom)

Kesalahan besar saat membuat zoom ekstrem (misal scale: 7.30 -> 1.08 dari cover album ke layar penuh) adalah menginterpolasi skala secara linear (s0 + (s1 - s0) * p). Secara optik, penurunan dari 7.3 -> 4.2 terlihat jauh lebih lambat dibanding 4.2 -> 1.1, dan titik fokus (fx, fy) akan meleset sehingga subjek terlempar ke pinggir layar di frame 2-4!

Formula Optik Eksponensial Terverifikasi:
s(p) = s0 * (s1 / s0)^p
w_focus(p) = (1/s(p) - 1/s0) / (1/s1 - 1/s0),   x_focus(p) = x0 + (x1 - x0) * w_focus(p)

Pembuktian Matematis:
- Pada p = 0: s = s0, w_focus = 0 ==> (x_focus, y_focus) = (x0, y0).
- Pada p = 1: s = s1, w_focus = 1 ==> (x_focus, y_focus) = (x1, y1).
- Laju perubahan optik d(ln s)/dp = ln(s1 / s0) = konstan, dan lintasan titik layar subjek bergerak lurus sempurna tanpa melengkung liar ke tepi frame.

8. Studi Proyek Komersial Asli (Gemini 3 & New Project 86, 60 fps)

Bedah forensik terhadap dua proyek komersial Alight Motion skala penuh (1920x1080 @ 60 fps, 53 layer, 12-Null master chain dan 1080x1350 @ 60 fps, 71 layer, 4 klaster Null) memperluas pustaka kurva kita menjadi 17 kurva terverifikasi:

- EZ.impactSlam
Parameter (x1, y1, x2, y2): (0.00, 1.00, 0.000, 1.0); t=5%: 74,8%; t=10%: 84,6%; t=25%: 94,9%; t=50%: 99,1%; t=75%: 99,9%; t=90%: 100,0%; Sumber & Intuisi Pemakaian: Gemini 3 outro (scale 5.3->0.26): hentakan beat ekstrem lebih ganas dari expoPop
- EZ.knotSnap
Parameter (x1, y1, x2, y2): (0.00, 0.27, 0.000, 1.0); t=5%: 42,6%; t=10%: 55,4%; t=25%: 76,0%; t=50%: 91,7%; t=75%: 98,3%; t=90%: 99,7%; Sumber & Intuisi Pemakaian: Gemini 3 <knot> stretch: tarikan balik ujung vektor tanpa terlalu kaku
- EZ.impactOut
Parameter (x1, y1, x2, y2): (0.00, 0.00, 0.000, 1.0); t=5%: 30,7%; t=10%: 44,6%; t=25%: 69,1%; t=50%: 89,0%; t=75%: 97,6%; t=90%: 99,7%; Sumber & Intuisi Pemakaian: Gemini 3 shockwave Arc 1 & ghost echo: melesat langsung tanpa ease-in
- EZ.cardUnfold
Parameter (x1, y1, x2, y2): (0.34, 0.00, 0.000, 1.0); t=5%: 1,1%; t=10%: 4,3%; t=25%: 49,2%; t=50%: 86,7%; t=75%: 97,5%; t=90%: 99,6%; Sumber & Intuisi Pemakaian: Project 86 kartu foto size.x: 0->256: mekar tegas tanpa distorsi scale
- EZ.whipExit
Parameter (x1, y1, x2, y2): (0.63, 0.00, 0.350, 1.0); t=5%: 0,2%; t=10%: 1,0%; t=25%: 7,6%; t=50%: 52,1%; t=75%: 93,0%; t=90%: 99,1%; Sumber & Intuisi Pemakaian: Project 86 Null 4: akselerasi zoom + rotasi keluar menuju babak baru
- EZ.hyperExit
Parameter (x1, y1, x2, y2): (0.8918, 0.00, 0.3185, 1.0); t=5%: 0,1%; t=10%: 0,5%; t=25%: 3,5%; t=50%: 25,1%; t=75%: 92,5%; t=90%: 99,2%; Sumber & Intuisi Pemakaian: Project 86 Null 5: tahan lama lalu terbang menembus kamera di akhir
- EZ.ultraWhip
Parameter (x1, y1, x2, y2): (1.00, 0.00, 0.3905, 1.0); t=5%: 0,1%; t=10%: 0,4%; t=25%: 2,7%; t=50%: 16,4%; t=75%: 88,5%; t=90%: 98,9%; Sumber & Intuisi Pemakaian: Project 86 Null 1: swipe kiri ekstrem -910 px mengakhiri babak
- EZ.arcTension
Parameter (x1, y1, x2, y2): (1.00, 0.00, 0.000, 1.0); t=5%: 0,1%; t=10%: 0,4%; t=25%: 3,0%; t=50%: 50,0%; t=75%: 97,0%; t=90%: 99,6%; Sumber & Intuisi Pemakaian: Gemini 3 Arc 1 Copy: ketegangan penuh lalu menyentak cepat di titik tengah

Tiga Prinsip Baru yang Terbukti dari Kedua Proyek Komersial:
1. True 3D Z-Axis Camera (location.z + perspective): Alih-alih 2D scale, kamera komersial menggerakkan Null di sumbu Z (z: -1231 -> +1803) sementara layer tersebar pada kedalaman Z berbeda (z = -1885 hingga +3760), menghasilkan paralaks 3D otomatis dan proyeksi perspektif organik.
2. Intentional step 1.0 0.0 Beat-Switch: Berbeda dari accidental boolean snap (bug), step 1.0 0.0 yang sengaja dipasang tepat pada beat bookmark efektif untuk: (a) pergantian warna + nyala double glow serentak di 1 frame, (b) camera cut-teleport via 1 Null ber-step yang langsung disambung Null berikutnya, dan (c) menurunkan motionblur.tune dari 2.5 -> 1.0 saat objek stabil.
3. Liquid Stretch (<knot> + elastic): Untuk logo/bentuk ikonik yang meluncur cepat, menarik 1-2 ujung vertex <knot> dengan kurva elastic menciptakan ekor comet organik yang jauh lebih hidup daripada sekadar scaleX.

9. Velocity-Driven Motion Blur & 2-Stage 3D Vortex Swirl

- Velocity-Driven Motion Blur (velBlur): Pada perpindahan >120 px/frame (whip-pan, swipe Recents, ledakan 3D), 0 px blur membuat video 30 fps tampak patah-patah (stroboscopic). Hitung kecepatan per frame via finite difference v(f) = |x(f) - x(f-1)| lalu pasang SVG <feGaussianBlur stdDeviation="bx by" /> hanya saat b > 0.5 px (otomatis 0 px saat kamera lambat!).
- 2-Stage 3D Vortex Swirl Finale: Untuk ledakan elemen 3D di akhir video, jangan terbangkan ikon dalam garis lurus. Gabungkan 2 fase overlapping: (1) tarikan pusaran ke dalam (vortexPull = inP * (1 - releaseP), rotateZ/Y cepat + radial blur), disambung tumpang-tindih dengan (2) ledakan keluar 3D + 50-frame Long-Tail zero-gravity drift (0.56 * expoPop + 0.44 * sharpMax) agar ikon melambat mulus hingga frame terakhir tanpa pernah membeku.
