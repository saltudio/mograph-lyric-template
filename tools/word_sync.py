"""Langkah 2 sinkron: detik tiap kata dinyanyikan, ditulis ke song.json.

Pakai:
  python tools/vocal_env.py lagu.wav work/            (sekali, butuh scipy)
  python tools/word_sync.py work/ lirik.txt beats.json public/song/song.json --lang id

lirik.txt: satu baris lirik per baris, ejaan resmi (cek minimal 2 sumber lirik).
Cara kerja: faster-whisper (model medium) mendengar vokal hasil pisah, dipandu teks lirik,
memberi jendela kasar tiap kata. Kata lirik dicocokkan ke kata yang didengar dengan
difflib (tahan kata hilang/salah dengar). Onset = awal kenaikan energi vokal pertama
di dalam jendela, lalu di-snap ke grid 1/16 beat kalau selisih <= 45 ms.
Whisper hanya bukti timing, bukan keputusan. Kata bertanda draf=true wajib dengar ulang
dan koreksi manual di song.json.
Butuh: pip install faster-whisper numpy
"""
import argparse, difflib, json, os, re, wave
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument("work"); ap.add_argument("lyrics"); ap.add_argument("beats"); ap.add_argument("song")
ap.add_argument("--model", default="medium"); ap.add_argument("--lang", default=None)
a = ap.parse_args()

lines = [l.strip() for l in open(a.lyrics, encoding="utf8") if l.strip()]
w = wave.open(os.path.join(a.work, "vocal16.wav"))
x16 = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
model = WhisperModel(a.model, device="cpu", compute_type="int8")
# whisper sering "tuli" setelah ~30 dtk pada lagu: dengar per potongan 20 dtk (langkah 15 dtk)
heard, CH, ST = [], 20.0, 15.0
dur = len(x16) / 16000
s0 = 0.0
while s0 < dur:
    seg = x16[int(s0 * 16000):int(min(dur, s0 + CH) * 16000)]
    segs, _ = model.transcribe(seg, word_timestamps=True, initial_prompt=" ".join(lines), language=a.lang,
                               vad_filter=False, beam_size=5, condition_on_previous_text=False)
    keep_from = 0 if s0 == 0 else 2.5   # buang tepi kiri (sudah tercakup potongan sebelumnya)
    keep_to = CH if s0 + CH >= dur else ST + 2.5
    for sg in segs:
        for wd in sg.words:
            if keep_from <= wd.start < keep_to:
                heard.append(dict(w=wd.word.strip(), s=s0 + wd.start, e=s0 + wd.end, p=wd.probability))
    s0 += ST
print("whisper mendengar", len(heard), "kata")

d = np.load(os.path.join(a.work, "vocal-env.npz")); t = d["t"]; E = np.convolve(d["E"], np.ones(5) / 5, "same")
E = (E - E.min()) / (E.max() - E.min() + 1e-9)
def peaks(e, prom=0.06, dist=8):
    out = []
    for i in range(dist, len(e) - dist):
        if e[i] == e[i - dist:i + dist + 1].max() and e[i] - min(e[max(0, i - 40):i].min(), e[i:i + 40].min()) >= prom:
            out.append(i)
    return out
ons = []
for p in peaks(E):
    i = p
    while i > 0 and E[i - 1] < E[i] and E[i] > E[p] * 0.45:
        i -= 1
    ons.append(float(t[i]))

B = json.load(open(a.beats)); beats = np.array(B["beats"]); per = B["period_s"]
grid = np.sort(np.concatenate([beats + k * per / 4 for k in range(4)]))
norm = lambda s: re.sub(r"[^\w]", "", s.lower())
lyr = [(li, wd) for li, text in enumerate(lines) for wd in text.split()]
sm = difflib.SequenceMatcher(None, [norm(w) for _, w in lyr], [norm(h["w"]) for h in heard], autojunk=False)
match = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size):
        match[blk.a + k] = blk.b + k
times = []
for i, (li, wd) in enumerate(lyr):
    if i in match:
        h = heard[match[i]]
        c = [o for o in ons if h["s"] - 0.12 <= o < h["e"] - 0.05]
        on = c[0] if c else h["s"]
        g = float(grid[np.argmin(abs(grid - on))])
        times.append(dict(w=wd, t=round(g if abs(g - on) <= 0.045 else on, 2), draf=bool(not c or h["p"] < 0.3)))
    else:
        times.append(dict(w=wd, t=None, draf=True))
# kata tanpa pasangan: interpolasi dari tetangga
for i, x in enumerate(times):
    if x["t"] is None:
        pv = next((times[j]["t"] for j in range(i - 1, -1, -1) if times[j]["t"] is not None), 0.0)
        nx = next((times[j]["t"] for j in range(i + 1, len(times)) if times[j]["t"] is not None), pv + 0.5)
        x["t"] = round(pv + (nx - pv) / 2, 2)
out_lines = []
for li, text in enumerate(lines):
    ws = [times[i] for i, (l2, _) in enumerate(lyr) if l2 == li]
    out_lines.append(dict(text=text, start=ws[0]["t"], end=round(ws[-1]["t"] + 0.9, 2), words=ws))

song = json.load(open(a.song))
old = song.get("lines", [])
for i, l in enumerate(out_lines):  # pertahankan hero/entry/element yang sudah diisi
    if i < len(old):
        for key in ("hero", "entry", "element", "layout"):
            if key in old[i]:
                l[key] = old[i][key]
song["lines"] = out_lines
song["beats"], song["downbeats"] = B["beats"], B["downbeats"]
json.dump(song, open(a.song, "w"), indent=1, ensure_ascii=False)
d = sum(x["draf"] for l in out_lines for x in l["words"])
print(f"{len(out_lines)} baris, {sum(len(l['words']) for l in out_lines)} kata, {d} kata [DRAF] perlu dengar ulang")
