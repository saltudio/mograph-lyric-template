---
name: lyric-code-mv
description: Saltudio pipeline for vertical 9:16 lyric music videos where the lyrics are typed live as code in a dark editor inside a 3D scene (three.js perspective camera, breathing zoom, cursor-follow pan, parallax layers, soft glow, beat sync), built from a song file, a cut range and one or more reference videos. Use when the user asks for a lyric MV, a "coding lyrics" video, lyrics typed in VS Code style, or to study a reference lyric video for its glow, zoom and camera motion. Stills plus prompt-final go to the user as one review package before any full render; full renders run in parallel on Colab plus the VM.
---

# Lyric Code MV (Saltudio)

Built from real projects: Neck Deep "In Bloom" v1 to v3 (`~/workspace/neckdeep-lyric/inbloom/`), LANY "Stuck" (`~/workspace/lany-stuck/`), and the motion study of the Threads @andihandikaaaa video (`~/workspace/andihandika-study/STUDI.md`).

Full workflow (Indonesian, per-stage checklists, pitfalls, skills table): `~/workspace/your_files/workflow-mv-lirik-kode/WORKFLOW-MV-LIRIK-KODE.md`
Copy-paste prompts for the user: `~/workspace/your_files/workflow-mv-lirik-kode/PROMPT-MV-LIRIK-KODE.md` and WhatsApp bubbles in `CHAT-READY.txt` (same folder).

## Condensed workflow

1. Intake: song file, cut start/end, reference links, OFL font, 1080x1920 60 fps, upgrades (3D camera, parallax, beat sync, glow level). Song version only.
2. Reference study: watch, pause about every 1 s, write a timeline of zoom, camera, glow, blur, typing speed, cursor, UI details. Technique only; never use reference media or code as assets. Safety-flagged repos are never opened, run or copied.
3. Audio: cut from the original file, equal-power fades (about 1 s in, 3 s out), loudness unchanged unless the user orders it, report LUFS and true peak.
4. Lyric timing: faster-whisper medium (`~/workspace/tools/whisper-venv`, numpy 16 kHz input) for word times only; wording checked against two published lyric sources; unsure items [DRAF].
5. Beat grid: own numpy tracker (spectral flux, autocorrelation, DP); downbeat [DRAF] until checked by ear; hit list (beat pulse, downbeat punch, biggest hits on chorus key words).
6. Code concept: map song sections to code structures (chorus loop = `while (true)`, bridge = `try/finally`), lyrics inside strings, only true credits in tabs/title.
7. Scene: deterministic `window.render(t)` in `scene/film.html` + `film.js`, resumable `render.cjs` with frame ranges; vendor libs copied from disk (three 0.187 + UnrealBloom, simplex-noise, gsap, opentype); precomputed spring camera with lookahead; small glow budget (white only in cursor core); palette crossfades about 0.5 s; 48 px safe area; visual-first overlay rule; fonts via local `@font-face`; never blur per draw call.
8. Review gate: 8 to 10 stills + labelled contact sheet + `prompt-final.md` as ONE package; full render only after the user's go.
9. Audits: out-of-bounds lyric (target 0 frames), caret off-screen, glow luminance, black/freeze, seam frame diff at every range boundary, loudness after mux.
Sync rule (user 2026-12-03 after LANY v1): every lyric word starts typing at its measured vocal onset (whisper + vocal energy/flux, reject garbled whisper matches with low vocal energy), tolerance 80 ms, snap to 1/16 beat grid when within 45 ms; active line text pulses on every beat, stronger on downbeats; key-word hits on measured onsets. Audit every word before render.
10. Render: append a line to `~/workspace/tools/colab-registry.jsonl` before every Colab session; Chrome on Colab T4 CAN use the GPU (verified 2026-12-03, ANGLE Vulkan on Tesla T4, ~1.6 s/frame vs ~6 s on VM), so render everything on Colab T4 GPU workers, not the VM; after setup write the NVIDIA Vulkan ICD + EGL vendor json (`render/colab/gpu2.py` / `fixgpu.py` in lany-stuck) BEFORE launching workers, else Chrome silently picks Mesa llvmpipe (CPU); check the "GL ANGLE (NVIDIA ... Tesla T4)" line in each worker log; rebalance after about 25 frames; VM restarts every 2 to 2.5 h; progress report every 30 min; stop sessions and log CU. Session-reclaim lesson (2026-12-03, three losses on LANY v2): Colab reclaims a session when its KERNEL is idle; a background nohup render does not count, and all frames on the session disk are lost. Keep the kernel busy for the whole render with a blocking keepalive exec printing every 20 s (exec client kills after 30 s of silence), and back up finished frames off-session: small packs of at most 200 frames, or a Drive copy after a successful drivemount (drivemount must wait for the user's consent before pressing Enter). After a VM restart, restart the keepalive immediately. Execs queue behind the keepalive exec, so allow several minutes for a count check; use `colab ls` (Contents API, bypasses the kernel) for file lists.
11. Mux: CRF 18 master + CRF 20 share copy under about 90 MB (105 MB fails upload with 413); no ffmpeg amix.
12. Deliver: raw link + expiry date + known issues + [DRAF] list; suggest posting with the platform's official sound.

## Related skills

kinetic-typography, animation-principles, ffmpeg, transcribe-recordings (system), beat-sync-editing, threejs-fundamentals, threejs-postprocessing, threejs-animation, threejs-debug-profiler, color-motion, canvas-procedural-animation, bang-motion, camera-cinematography (optional, Blender-oriented), ponytail, file-hosting (system).
