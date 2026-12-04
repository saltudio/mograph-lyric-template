---
name: kinetic-mograph-master
description: Master playbook dan engine v3.0 untuk membedah video referensi hingga 30 fps, menerapkan fisika Additive Keyframe Overlapping (multi-arah), Long-Tail Sharp Easing (1-arah ekor panjang), Exponential Optical Zoom, Velocity-Driven Motion Blur, serta kosakata craft komersial Alight Motion (Z-axis 3D parallax, whip-out curves, radial light-bloom, unfold size reveal, 3D vortex) di Remotion tanpa bias angka dan tanpa hasil kaku ala slide PowerPoint. Gunakan SETIAP KALI membuat, meniru, berinovasi, mengaudit, atau memperbaiki video mograph, kinetic typography, UI mograph, lyric video, atau animasi kamera di Remotion.
---

KINETIC MOGRAPH MASTER V3.0 (REMOTION + ALIGHT MOTION COMMERCIAL PHYSICS)

Skill ini menggabungkan metodologi bedah referensi 3 lapis (2 fps, 6 fps, dan 30 fps penuh), hukum fisika gerak Alight Motion (Additive Keyframe Overlapping multi-arah + Long-Tail Sharp Easing 1-arah ekor panjang + Exponential Optical Zoom + Velocity-Driven Motion Blur), arsitektur Unified Parented World Canvas, kosakata craft komersial terverifikasi dari proyek nyata (Project 4, 5, 21-23, Gemini 3, Project 86), komponen reusable Remotion, dan standar QA Visual Manusia > Angka.

Bundled Resources

- references/claude-thought-playbook.md: Playbook bedah referensi 3 lapis (2/6/30 fps), kosakata gerak berkode, aturan Unified Parenting, resep Stepped Glitch / True Match-Cut / Safe 3D Flip, kosakata craft komersial lanjutan (intuisi, bukan template), template instruksi agent, dan daftar anti-PowerPoint.
- references/keyframe-overlapping-physics.md: Bedah matematis terverifikasi atas New Project 4.xml, New Project 5.xml, New Project 21/22/23.xml, serta proyek komersial Gemini 3 & New Project 86 (60 fps), lengkap dengan tabel progres 17 kurva cubicBezier terverifikasi, hukum Exponential Optical Zoom, Velocity-Driven Motion Blur, 3D Vortex Swirl, dan aturan anti-looping wobble.
- references/remotion-pitfalls-and-pipeline.md: Pipeline render H.264 + audio muxing FFmpeg, 15 jebakan nyata produksi Remotion (termasuk anti-number-bias, bocor frame antar scene, boolean state snap, rotateY(90deg) vanishing frame, spring(0) setelah beat-hit, transformOrigin: '0 0', zoom linear, stroboskopik tanpa motion blur, dan handoff/minimize dobel).
- scripts/mograph_kit.tsx: Library TypeScript/Remotion v3.0 siap pakai (17 kurva EZ terverifikasi, add, longTail, prog, expZoom, expZoomFocus, velBlur, beatBloom, evalCamChain, evalCam6D, useF, measureTextWidth, Row, Tile, Trans, LiveWaveform).
- scripts/qa_and_audio_tools.py: Skrip Python untuk contact sheet, ekstraksi audio RMS 30 fps JSON, metrik near_static % & mean_jerk, serta subcommand radar (deteksi otomatis frozen dead-stop runs dan unnatural jump spikes vs referensi pada 30 fps).

Prinsip Inti

1. Visual di mata manusia selalu nomor satu - JANGAN bias terhadap angka. Metrik seperti near_static, mean_jerk, atau radar 30 fps hanyalah alat deteksi awal. Jangan pernah menambahkan Math.sin/Math.cos wobble pada kamera atau osilasi rotateY bolak-balik demi mengejar near_static = 0%; di mata manusia itu terlihat aneh dan looping.
2. Pisahkan tegas dua hukum gerak Alight Motion:
- Multi-arah (2+ perubahan arah pada kamera atau objek yang sama) -> wajib Additive Keyframe Overlapping (P_total = P0 + Sum dP_i, overlap 65%-84%). Contoh: bola naik lalu turun (Project 4), kamera zoom -> whip-pan -> zoom-out (Project 23).
- Satu arah tunggal (1 perpindahan atau 1 perubahan skala) -> TIDAK perlu overlapping 2 keyframe, wajib Long-Tail Sharp Easing (Keyframe Ekor Panjang) (Project 5): panjangkan durasi keyframe (38-118 frame) sekaligus tajamkan kurvanya (x2 -> 0,0 atau expoPop) agar 20%-30% awal tetap cepat/punchy dan 70% sisanya terus meluncur halus tanpa pernah jatuh ke V = 0.
3. Jangan terpaku satu template kurva - dan JANGAN jadikan efek spesifik sebagai template! Pilih dan hitung kurva secara matematis sesuai durasi, kebutuhan kecepatan awal/keluar, dan intuisi editorial (lihat tabel 17 kurva terverifikasi di references/keyframe-overlapping-physics.md). Efek seperti shockwave, radial light-bloom, flip3, skew, atau liquid stretch hanya dipakai saat intuisi visual memang menuntutnya.
4. Unified Parenting wajib untuk semua elemen dalam satu ruang kamera. Jangan pernah memisahkan header, tab kategori, grid konten, atau kursor interaktif ke wrapper berbeda saat kamera bergerak/scroll-semua objek dalam satu dunia wajib berbagi satu container parent.
5. Zoom Optik Eksponensial + Velocity-Driven Motion Blur: Untuk perubahan skala besar (>2x), interpolasi skala secara eksponensial (s(t) = s_0 \cdot (s_1/s_0)^p) dengan focus-lock agar kecepatan zoom terasa konstan secara optik dan subjek tidak terlempar keluar frame. Pada whip-pan, swipe cepat, atau ledakan 3D (>120 px/frame), tambahkan SVG <feGaussianBlur> yang skalanya mengikuti kecepatan |val(f) - val(f-1)| (0 px saat lambat, halus saat cepat).
6. Berani Berinovasi seperti Editor Profesional: Pahami mengapa suatu teknik bekerja (misal Z-axis 3D parallax, size unfold reveal tanpa distorsi scale, beat-locked step 1.0 0.0 switch, atau radial exposure bloom) lalu terapkan secara organik sesuai mood lagu dan cerita-bukan sekadar menyalin mentah.

Alur Kerja End-to-End

Fase 1: Bedah Referensi 3 Lapis & Audio

1. Inspeksi metadata (ffprobe: resolusi, fps, durasi) dan ekstrak audio + RMS 30 fps JSON via scripts/qa_and_audio_tools.py audio.
2. Lapis 1 (2-3 fps): Petakan struktur global: jumlah scene, urutan, palet, dan beat kontras.
3. Lapis 2 (6-10 fps): Petakan mekanisme transisi, ritme kamera, dan jembatan (bridge) antar scene.
4. Lapis 3 (30 fps penuh, tanpa lompatan frame): Wajib dilakukan pada momen kritis-stepped/staccato glitch (muncul bertahap 1-2 frame per pose), 3D flip, match-cut, app-minimize, dan morfosis objek-agar tidak ada detail mikro yang salah tebak.

Fase 2: Pemilihan Fisika Gerak & Kurva Adaptif

Gunakan add(), longTail(), dan expZoom() dari scripts/mograph_kit.tsx:

P_total(t) = P0 + Sum(dP_i(t))  ==>  V_total(t) = Sum(V_i(t))

s(t) = s0 * (s1 / s0)^p,   w_focus(t) = (1/s(t) - 1/s0) / (1/s1 - 1/s0)

Panduan Matematis Memilih Kurva (17 Kurva Terverifikasi - Ringkasan Inti):

- Impact Slam (impactSlam)
Kurva cubicBezier: (0.00, 1.00, 0.000, 1.0); t=10%: 84,6%; t=25%: 94,9%; t=50%: 99,1%; t=90%: 100,0%; Kapan Dipakai: Hantaman skala ekstrem di beat (scale 5.3->0.26, Gemini 3 outro)
- Pop Instan (expoPop)
Kurva cubicBezier: (0.06, 0.96, 0.000, 1.0); t=10%: 78,9%; t=25%: 93,1%; t=50%: 98,7%; t=90%: 100,0%; Kapan Dipakai: Foto/tile/kartu tumbuh cepat lalu meluncur panjang (38-76 fr)
- Knot Snap (knotSnap)
Kurva cubicBezier: (0.00, 0.27, 0.000, 1.0); t=10%: 55,4%; t=25%: 76,0%; t=50%: 91,7%; t=90%: 99,7%; Kapan Dipakai: Tarikan balik ujung vektor <knot> atau snap elastis terkendali
- Impact Out (impactOut)
Kurva cubicBezier: (0.00, 0.00, 0.000, 1.0); t=10%: 44,6%; t=25%: 69,1%; t=50%: 89,0%; t=90%: 99,7%; Kapan Dipakai: Shockwave ripple, ghost echo, langsung melesat tanpa ease-in
- Card Unfold (cardUnfold)
Kurva cubicBezier: (0.34, 0.00, 0.000, 1.0); t=10%: 4,3%; t=25%: 49,2%; t=50%: 86,7%; t=90%: 99,6%; Kapan Dipakai: Mekar width/height kartu foto tanpa distorsi scale (Project 86)
- Long-Tail Tajam (sharpMax)
Kurva cubicBezier: (0.42, 0.00, 0.000, 1.0); t=10%: 2,6%; t=25%: 34,9%; t=50%: 86,0%; t=90%: 99,6%; Kapan Dipakai: Kamera estafet panjang (60-118 fr), lemparan cepat objek naik
- Long-Tail Zoom (sharpDeep)
Kurva cubicBezier: (0.42, 0.00, 0.080, 1.0); t=10%: 2,5%; t=25%: 28,9%; t=50%: 83,0%; t=90%: 99,6%; Kapan Dipakai: Macro zoom/pan 45-60 fr yang butuh ease-in rapi namun cepat tiba
- Fast-Smooth (fastGlide)
Kurva cubicBezier: (0.42, 0.00, 0.1407, 1.0); t=10%: 2,4%; t=25%: 25,1%; t=50%: 80,2%; t=90%: 99,5%; Kapan Dipakai: Gerak jatuh objek (Project 4 Null 1), zoom-out cepat berekor halus
- Estafet Kamera (p5Null1-amSmooth)
Kurva cubicBezier: (0.42, 0.00, 0.185-0.498, 1.0); t=10%: 2,0%-2,4%; t=25%: 14%-23%; t=50%: 55,6%-77,9%; t=90%: 98,6%-99,5%; Kapan Dipakai: Rantai kamera estafet multi-segmen (Project 5, Project 23)
- S-Curve Seimbang (amSym)
Kurva cubicBezier: (0.42, 0.00, 0.580, 1.0); t=10%: 2,0%; t=25%: 13,0%; t=50%: 50,0%; t=90%: 98,0%; Kapan Dipakai: Gerak tarik-ulur simetris durasi pendek-menengah (20-36 fr)
- Whip Exit (whipExit)
Kurva cubicBezier: (0.63, 0.00, 0.350, 1.0); t=10%: 1,0%; t=25%: 7,6%; t=50%: 52,1%; t=90%: 99,1%; Kapan Dipakai: Rotasi & zoom keluar scene menuju babak baru (Project 86 Null 4)
- Hyper Exit (hyperExit)
Kurva cubicBezier: (0.8918, 0.00, 0.3185, 1.0); t=10%: 0,5%; t=25%: 3,5%; t=50%: 25,1%; t=90%: 99,2%; Kapan Dipakai: Tahan lama di awal lalu terbang menembus kamera di akhir (Project 86 Null 5)
- Ultra Whip (ultraWhip)
Kurva cubicBezier: (1.00, 0.00, 0.3905, 1.0); t=10%: 0,4%; t=25%: 2,7%; t=50%: 16,4%; t=90%: 98,9%; Kapan Dipakai: Swipe keluar ekstrem di ujung scene (Project 86 Null 1)
- Arc Tension (arcTension)
Kurva cubicBezier: (1.00, 0.00, 0.000, 1.0); t=10%: 0,4%; t=25%: 3,0%; t=50%: 50,0%; t=90%: 99,6%; Kapan Dipakai: Loading ring / ketegangan ekstrem sebelum melesat di tengah (Gemini 3)

Peringatan Matematis Kritis: Jangan memakai cubicBezier(0.42, 0.0, 0.0, 1.0) untuk objek pop-in berdurasi panjang (misal 76 frame) yang harus langsung besar dalam 6-8 frame pertama! Karena x1=0.42, y1=0.0 baru mencapai 2,6% di t=10%, objek akan tampak diam kecil terlalu lama. Gunakan EZ.expoPop (0.06, 0.96, 0.0, 1.0) (78,9% di t=10%) atau EZ.impactSlam (0.0, 1.0, 0.0, 1.0) (84,6% di t=10%).

Fase 3: Arsitektur Remotion & Unified Parenting

1. Satu World Container per Ruang Kamera: Semua elemen yang ikut bergerak saat kamera pan/zoom/scroll wajib di-parent di bawah satu wrapper dengan transformOrigin: '0 0' saat memakai rumus translate3d(cx, cy, 0) scale(s) translate3d(-fx, -fy, 0).
2. Dilarang if/else piecewise untuk menyambung dua fase gerak objek yang sama (misal f < 118 ? naik : turun) karena memicu jeda mati di puncak. Gunakan penjumlahan aditif y = y0 + add(naik) + add(turun).
3. Render H.264 tanpa <Audio>, lalu mux audio asli dengan FFmpeg (-c:v copy -c:a copy -shortest atau -c:a aac -b:a 192k -shortest) agar bebas error ECONNREFUSED ::1:3000.

Fase 4: QA Visual 30 fps & Motion Radar (Anti-Bias Angka)

1. Ekstrak frame 30 fps penuh pada setiap transisi kritis dan objek utama, lalu tonton langsung berdampingan dengan referensi (side-by-side R/M).
2. Jalankan scripts/qa_and_audio_tools.py radar untuk mendeteksi otomatis jendela beku (diff < 0.8 saat referensi bergerak) dan lonjakan hard-cut palsu.
3. Periksa khusus 8 cacat mikro/makro:
- Apakah ada objek tertinggal dari kamera (unparented)?
- Apakah ada bocor frame, hard cut saat handoff antar-babak, atau ikon dobel saat app-minimize?
- Apakah ada hard snap 1 frame tak disengaja akibat kondisi boolean (val > 0.45)?
- Apakah ada 1 frame kosong saat rotateY(90deg) atau spring dari scale(0) setelah beat-hit?
- Apakah ada jeda mati V = 0 pada akhir logo / puncak bola / jeda antar pan?
- Apakah zoom >2x masih memakai skala linear sehingga subjek meleset di frame awal?
- Apakah whip-pan/ledakan cepat terasa patah-patah karena 0 px motion blur?
- Apakah ada goyangan aneh/looping akibat Math.sin/Math.cos pada kamera?
4. Perbaiki setiap cacat visual sebelum menyerahkan video final.
