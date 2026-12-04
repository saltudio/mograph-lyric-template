---
name: lyric-mograph
description: Saltudio pipeline for vertical 9:16 lyric music videos where each lyric line is carried by a VISUAL ELEMENT chosen to fit its meaning (chat bubble, maps search pill, calendar block, lock screen, slider, keyboard key, music card, 3D object such as a ferris wheel, paper, neon sign), not always code. Built from the user's song file, cut and verified lyrics. Use when the user asks for a lyric MV in mograph style, UI mograph like @subz.motion "This December", a lyric video with elements other than code, or wants lyric-code-mv / vscode-lyric-studio mixed with other elements. Code editor is only one element in the library, used when the song suits it.
---

# Lyric Mograph (Saltudio)

Element-driven lyric MV. The lyric is never a caption on top of a picture; it lives INSIDE an element (the UI label, the bubble, the sign, the gondola card). Each line gets the element whose meaning matches its words.

Built on: `lyric-code-mv` (timing, sync audit, Colab workflow), `vscode-lyric-studio` (code moments), `motion-craft` (phone UI, 3D card layouts, camera), Three.js skills (real 3D objects), `mg-styles-15` (flat styles), `cuboid-carousel`, `kinetic-typography`. Read the ones you use. Saltudio rules below win on conflict with any of them.

## 1. Inputs (all from the user, never guessed)
- Song file from the user and the cut (start/end, mm:ss is fine; convert to seconds yourself). If the user gives a link, take the audio from that link; tell him the source.
- Lyrics: verify against TWO valid sources, at least one official or licensed (artist/label official lyric video or description, Spotify or Apple Music lyrics, Musixmatch verified), plus one reputable lyrics site or LRCLIB. Record source URLs in prompt-final. Words no source agrees on are marked [DRAF]; never fill a gap with a guess.
- Reference video(s): study for motion only (timings, easing, element types). Never reuse its frames, art, handle or watermark.

## 2. Audio
- Default fades: 1 s in, 3 s out, sine curve (`afade=t=in:d=1:curve=qsin`, `afade=t=out:st=<end-3>:d=3:curve=qsin`). Picture fades match exactly.
- Do not change loudness unless asked; report LUFS and true peak.

## 3. Word timing and beat map
- Word times: faster-whisper medium (`~/workspace/tools/whisper-venv`, 16 kHz mono numpy input) with the verified lyrics as `initial_prompt`; whisper gives times only, wording comes from the sources.
- Snap each word to its measured vocal onset (vocal energy/flux), tolerance 80 ms, snap to the 1/16 beat grid when within 45 ms. Reject low-energy whisper matches.
- Beat map: tempo + downbeats (aubio venv `~/workspace/tools/aubio-venv` or the librosa scripts from earlier projects, e.g. `~/workspace/biang-lara/timings/beats.py`). Unsure downbeat = [DRAF].
- Output a sync table: word, start s, end s, start frame, element, confidence. Audit every word before render.

## 4. Element mapping (the core step)
For each lyric line, pick ONE carrier element by meaning and mood, then the motion. Rules:
- Meaning first: the element should echo the words (talking to someone = chat; place or direction = maps; time or date = calendar or clock; waiting or loneliness = lock screen, "Nothing scheduled"; turning or cycles = wheel, record, carousel; shouting or hero word = huge type, neon).
- Variety: a new element every 1 to 2 s in UI mograph, but repeat a "home" element 2 to 3 times so the video has a spine (for example the 3D wheel returns between UI moments).
- One continuous move: elements connect through camera (push-in, whip, cover-flow slide, zolly into a card), no hard cuts unless the beat calls for one.
- Hero words (max 8 to 14 per video) get the accent: glow, scale pop, colour flip. Everything else stays clean.
- Code editor only where the song or the user asks for it (for example only the opening line). Do not default to code.

### Element library

| Element | Use when the line is about | Motion | Component source |
|---|---|---|---|
| Chat bubble (iMessage / WhatsApp style, own fake contact) | talking, asking, replying, missing someone | type-on in input field with caret, send, bubble pops with spring | motion-craft `ChatAppShell`, `MobileViewport`, `TypeText` |
| Keyboard key pop + predictive text | a single word being chosen, hesitation | key enlarges, predictive bar shows the word | motion-craft `MobileViewport` + custom key layer |
| Maps search pill + location dot | places, going, leaving, distance | type in pill, map pans, dot pulses | custom layer in `MobileViewport`; camera `CameraRig` |
| Calendar block / date wheel | time, dates, waiting, plans | date wheel scroll, event block types in | custom; `CylinderCards3D` for the wheel |
| Lock screen big type + clock | loneliness, night, "when" lines | huge caps type-on, clock ticks | custom; `KineticWordStage` |
| Control-centre slider | rising emotion, "ohh" vocal runs | slider fills with the held vocal | custom; `AnimatedProgressBar` logic |
| Music card + progress ring | song title, opening, outro | ring fills to the beat | custom; `CounterReadout` style |
| Cover-flow of phone screens | transitions between UI moments | 3D slide, next card peeks, velocity blur | motion-craft `Coverflow3D`, `CameraRig` |
| Real 3D object (ferris wheel, record, clock) | turning, cycles, the song's central image | slow rotation, gondolas swing with gravity, camera orbit | Three.js (`threejs-animation`, `@remotion/three`); NOT `FerrisWheelCards` (flat CSS) |
| Cards on a 3D wheel / cylinder / helix | lists of lines, chorus repeats | step one card per line, ease-out + slight spring | motion-craft `CylinderCards3D`, `HelixCards3D`, `SphereCards3D`; `cuboid-carousel` |
| Paper / notebook | memories, writing, letters | handwriting reveal, page turn | motion-craft `RuledPaper`, `PageTurnBook`, `PolaroidDropTable` |
| Neon sign / poster type | hero line, chorus hook | flicker on, glow only here | `kinetic-typography`, `mg-styles-15` |
| Code editor | opening line, or songs about logic, loops, being stuck | type as code with caret, IntelliSense, terminal ending | `vscode-lyric-studio`, `lyric-code-mv` |
| Flat vector shapes | abstract moods, instrumental gaps | shape wipes, one hero at a time | `mg-styles-15` (01 flat vector) |

Instrumental gaps: move the camera or the home element; never invent lyric text.

## 5. Style presets
- **UI mograph** (ref studied 2026-12-03: @subz.motion "This December", After Effects): one continuous camera move through phone screens; the lyric is the UI label; type-on with blinking caret; snappy ease-out with slight spring on arrival, brief hold to read (about 0.4 to 0.8 s), motion-blurred whip to the next; flat, clean, soft shadows, no grain, no heavy bloom; system-UI palette (for example #0A84FF, #25D366, #4285F4, #FFD60A, near-black and white); new UI about every 1 to 2 s; loops cleanly.
- **Code lyric**: the existing `lyric-code-mv` / `vscode-lyric-studio` look. Use only when chosen.
- **3D object world**: one real 3D object as home (Three.js, lit, shadows, perspective), lyric cards hang on or orbit it; UI moments cut in through zolly or push-in.
- **Flat vector**: `mg-styles-15` 01, 5 to 6 colours, shape-wipe transitions.
Presets can mix (for example code only for the first line, then UI mograph, with a 3D wheel as home).

## 6. Rules (Saltudio)
- Gate: prompt-final (every scene: time range, exact on-screen text, element, motion, transition, asset source) + 6 to 8 full-res stills + labelled contact sheet + sync table go to the user as ONE package. Full render only after his go.
- Layout: 1080x1920, safe area 48 px, 24 px gaps, nothing clipped at hold (check stills at hold frames, not only mid-move). Camera that follows a caret must keep the line start inside the safe area.
- Visual-first: text or panels never cover the key visual at hold; pop, shrink to a corner chip, slide, or reframe.
- Motion blur on whips: sub-frame accumulation or velocity blur (`CameraRig`), not a blur filter on still frames.
- Lyric order and wording exact; no invented lyrics; [DRAF] marks stay until the user's ear check.
- Copyright: the song is copyrighted; deliver the with-song video for review and advise posting with the platform's official sound. Lyrics live in project files only.
- Renders: stills on the VM; full render on Colab T4 with keepalive and Drive backup per `lyric-code-mv` and `~/workspace/goals/lany-stuck-lyric-mv/files/workflow-mv-lirik-kode/PLAN-COLAB-RENDER-AMAN.md`. Register the session in `~/workspace/tools/colab-registry.jsonl` first.
- User-visible text: Indonesian when the user writes Indonesian, no em dashes, no invented facts.
- Avoid phone-UI monotony (lesson from Biang Lara v2, user 2026-12-04: "jangan semuanya layar hp, kamu harus kreatif"). Mix element families across the video: world objects (gondola board, ticket, balloons), signage (neon, marquee bulbs), light (rim bulbs, spotlight on the floor, fireworks), paper, reflections, and UI. UI and code together max about 25 percent of lines; place them where the lyric meaning calls for a screen.
- 3D objects keep their real form: ferris wheel gondolas are cabins (roof, windows, door, hanger), never phones or flat cards. Lyrics can ride on the object (a sign on the cabin) instead of replacing it.
- Keep every element in one continuous world so the camera can whip between them; reference build: `~/workspace/biang-lara/mograph-v3/` (`elems.js` has reusable drawers: neon, marquee bulb text, painted board, karcis, bulb glyphs, floor spotlight, balloon word, puddle).

## 7. Planner template
Fill this before building. One row per lyric line.

| # | Time (s) | Lyric line (project file only) | Meaning / mood | Element | Motion in | Hold | Motion out | Hero word | Component |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.0 to 3.2 | ... | ... | ... | ... | ... | ... | ... | ... |

Then a transitions row list: from element, to element, camera move, frame range.

## 8. Worked example: Perunggu "Biang Lara" (53 s TikTok cut, 2026-12-04)
Structure of the cut: verse from 1.2 s, bridge, then reff to the end (see `~/workspace/biang-lara/sync-table.md`; timings there, lyrics verified in that project).

| Section | Element choice | Why |
|---|---|---|
| Opening line (verse starts, "biang lara berputar...") | code editor for the first line only, then whip out | user asked for code only at the start |
| Rest of verse | real 3D ferris wheel as home; each gondola is a phone-screen card holding one line; wheel turns slowly and steps one gondola per line | the lyric's turning image; user asked for a 3D bianglala |
| Bridge | chat bubbles and keyboard key pop | the lines speak to someone |
| Reff | cover-flow of phone UIs (lock screen, calendar, slider), returning to the wheel for the last line, then picture fade 3 s | UI mograph energy, home element closes the loop |

Lessons from v1 (2026-12-03): full-code treatment was rejected ("jangan pakai code terus"); macro camera following the caret cut line starts at the frame edge; wide shot cropped edge cards; whips had no motion blur. Check these in every stills pass.
