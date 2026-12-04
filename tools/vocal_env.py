"""Langkah 1 sinkron: pisahkan vokal kasar + hitung energi vokal (numpy + scipy, tanpa internet).

Pakai: python tools/vocal_env.py lagu.wav work/
Hasil: work/vocal16.wav (vokal 16 kHz untuk whisper) dan work/vocal-env.npz (envelope 100 fps).
Cara: mask tengah stereo (mid/side) x mask harmonik (HPSS median) x band 180-5000 Hz.
Lagu mono tetap jalan, hanya tanpa mask tengah.
"""
import os, sys, wave
import numpy as np
from scipy.ndimage import median_filter
from scipy.signal import istft, resample_poly, stft

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
w = wave.open(src); sr, ch = w.getframerate(), w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32).reshape(-1, ch) / 32768
L, R = x[:, 0], x[:, -1]
n, hop = 2048, sr // 100
kw = dict(nperseg=n, noverlap=n - hop, boundary=None, padded=False)
f, t, ZL = stft(L, sr, **kw)
_, _, ZR = stft(R, sr, **kw)
M, S = (ZL + ZR) / 2, (ZL - ZR) / 2
aM = np.abs(M) + 1e-9
centre = np.clip(1 - 1.4 * np.abs(S) / aM, 0, 1) ** 2 if ch > 1 else 1.0
H = median_filter(aM, size=(1, 17)); P = median_filter(aM, size=(25, 1))
harm = H ** 2 / (H ** 2 + P ** 2 + 1e-12)
band = ((f > 180) & (f < 5000)).astype(np.float32)[:, None]
V = M * centre * harm * band
_, v = istft(V, sr, nperseg=n, noverlap=n - hop, boundary=False)
v = v / (np.abs(v).max() + 1e-9) * 0.9
from math import gcd
g = gcd(16000, sr)
v16 = resample_poly(v, 16000 // g, sr // g).astype(np.float32)
o = wave.open(os.path.join(out, "vocal16.wav"), "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(16000)
o.writeframes((np.clip(v16, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
b2 = (f > 250) & (f < 3500)
E = np.convolve(np.log1p(200 * (np.abs(V[b2]) ** 2).sum(0)), np.ones(3) / 3, "same")
np.savez(os.path.join(out, "vocal-env.npz"), t=t, E=E)
print("ok", len(t), "frame, vokal disimpan di", out)
