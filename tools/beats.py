"""Deteksi tempo, beat dan downbeat dari file WAV (numpy saja, tanpa internet).

Pakai: python tools/beats.py lagu.wav beats.json
Hasil: tempo_bpm, beats, downbeats. Pilihan downbeat = [DRAF], cek dengan telinga.
"""
import json, sys, wave
import numpy as np

src, out = sys.argv[1], sys.argv[2]
w = wave.open(src)
sr, ch = w.getframerate(), w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768
hop, n = sr // 100, 2048  # envelope 100 fps
nf = (len(x) - n) // hop
frames = np.lib.stride_tricks.as_strided(x, (nf, n), (x.strides[0] * hop, x.strides[0]))
S = np.abs(np.fft.rfft(frames * np.hanning(n).astype(np.float32), axis=1))
f = np.fft.rfftfreq(n, 1 / sr)
flux = np.maximum(0, np.diff(np.log1p(100 * S), axis=0))
full = flux.sum(1)
low = flux[:, (f < 150)[: flux.shape[1]]].sum(1)

def norm(e):
    e = np.maximum(e - np.convolve(e, np.ones(40) / 40, "same"), 0)
    return e / (e.max() + 1e-9)

full, low = norm(full), norm(low)
env = 0.5 * full + 0.5 * low
fps = sr / hop
ac = np.correlate(env, env, "full")[len(env) - 1 :]
lags = np.arange(len(ac))
bpm = 60 * fps / np.maximum(lags, 1)
wgt = np.exp(-0.5 * (np.log2(bpm / 110) / 0.6) ** 2)
cand = np.where((bpm > 70) & (bpm < 180))[0]
best = cand[np.argmax(ac[cand] * wgt[cand])]
y0, y1, y2 = ac[best - 1], ac[best], ac[best + 1]
P = best + 0.5 * (y0 - y2) / (y0 - 2 * y1 + y2)
N = len(env)
score, back = env.copy(), -np.ones(N, int)
for i in range(N):
    lo, hi = max(int(i - 2 * P), 0), int(i - P / 2)
    if hi <= lo:
        continue
    js = np.arange(lo, hi)
    pen = -100 * np.log((i - js) / P) ** 2
    k = np.argmax(score[js] + pen)
    score[i] = env[i] + score[js[k]] + pen[k]
    back[i] = js[k]
i = int(np.argmax(score[-int(P) :])) + N - int(P)
beats = []
while i >= 0:
    beats.append(i)
    i = back[i]
beats = np.array(beats[::-1]) / fps
at = lambda e, t: e[np.clip((t * fps).astype(int), 0, len(e) - 1)]
ph = int(np.argmax([at(low, beats[p::4]).mean() for p in range(4)]))
res = dict(tempo_bpm=round(60 * fps / P, 2), period_s=round(P / fps, 4), beats=beats.round(3).tolist(),
           downbeat_phase=ph, downbeats=beats[ph::4].round(3).tolist(), note="downbeat [DRAF], cek dengan telinga")
json.dump(res, open(out, "w"), indent=1)
print("tempo", res["tempo_bpm"], "beats", len(beats), "downbeat phase", ph)
