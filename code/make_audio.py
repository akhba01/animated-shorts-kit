# Procedural score, rain bed and SFX for the sakuga short (numpy only, 48 kHz stereo WAV).
import os, wave, struct
import numpy as np

SR = 48000
OUT = os.path.join('public', '05_last_minute', 'sfx')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def wav(path, x, peak=None):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    if peak is not None:
        m = np.max(np.abs(x)) or 1.0
        x = x * (peak / m)
    x = np.clip(x, -1, 1)
    pcm = (x * 32767).astype('<i2')
    with wave.open(path, 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes(pcm.tobytes())
    print('wrote', path, round(len(x) / SR, 2), 's')

def env(n, a, d, s=0.0, r=0.0):
    t = np.arange(n) / SR
    e = np.ones(n)
    ai = max(1, int(a * SR)); di = max(1, int(d * SR))
    e[:ai] = np.linspace(0, 1, ai)
    rel = np.exp(-t / max(d, 1e-3))
    e = np.minimum(e, rel)
    if s > 0:
        si = int(s * SR)
        e[-si:] *= np.linspace(1, 0, si)
    return e

def filt_lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y

def filt_hp(x, cutoff):
    return x - filt_lp(x, cutoff)

def fftconv(x, h):
    n = len(x) + len(h) - 1
    N = 1 << (n - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(h, N), N)[:len(x)]
    return y

def reverb_ir(dur=1.1, decay=3.2, seed=3):
    r = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n) / SR
    ir = r.standard_normal((n, 2)) * np.exp(-t * decay)[:, None]
    ir = np.stack([filt_lp(ir[:, 0], 6500), filt_lp(ir[:, 1], 6500)], 1)
    return ir / np.sqrt(np.sum(ir ** 2, 0))

IR = reverb_ir()
def verb(x, wet=0.28):
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    y = np.stack([fftconv(x[:, 0], IR[:, 0]), fftconv(x[:, 1], IR[:, 1])], 1)
    return x + wet * y

def piano(f, dur, amp=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    parts = [(1, 1.0), (2.003, 0.45), (3.0, 0.22), (4.01, 0.1), (5.02, 0.045)]
    x = sum(a * np.sin(2 * np.pi * f * m * t + 0.3 * m) for m, a in parts)
    e = np.exp(-t * 2.7) * np.minimum(1, t / 0.006)
    return amp * x * e

def pad(f, dur, amp=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * k * t + 0.5 * k) / k for k in range(1, 7))
    x += 0.4 * np.sin(2 * np.pi * f * 1.004 * t)
    e = np.minimum(1, t / 1.1) * np.exp(-t * 0.35)
    e[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))
    return amp * x * e

def bass(f, dur, amp=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)
    e = np.minimum(1, t / 0.02) * np.exp(-t * 1.1)
    return amp * x * e

# ---------------- music ----------------
BPM = 76
BEAT = 60 / BPM
TOTAL = 41.5
LEN = int(TOTAL * SR)
music = np.zeros((LEN, 2))
prog = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']]
NOTE = {'A2': 110.0, 'C3': 130.81, 'E3': 164.81, 'F2': 87.31, 'G3': 196.0, 'G2': 98.0, 'B2': 123.47, 'D3': 146.83, 'A3': 220.0, 'C4': 261.63, 'E4': 329.63, 'F3': 174.61, 'B3': 246.94, 'D4': 293.66, 'G4': 392.0}

def put(buf, x, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    n = min(len(x), len(buf) - i)
    buf[i:i + n] += gain * x[:n]

# intensity per bar (0..1)
def intensity(t):
    if t < 8: return 0.25
    if t < 18: return 0.55
    if t < 26: return 0.3
    if t < 33: return 0.65
    if t < 37: return 1.0
    return 0.5

bars = int(TOTAL / (4 * BEAT)) + 1
for b in range(bars):
    t0 = b * 4 * BEAT
    ch = prog[b % 4]
    k = intensity(t0)
    for j, name in enumerate(ch):
        put(music, pad(NOTE[name], 4 * BEAT * 1.05, 0.05 * k), t0, 1.0)
    put(music, bass(NOTE[ch[0]], BEAT * 1.8, 0.16 * k), t0, 1.0)
    put(music, bass(NOTE[ch[0]], BEAT * 1.4, 0.1 * k), t0 + 2 * BEAT, 1.0)
    arp = [ch[0], ch[1], ch[2], ch[1], ch[2], ch[0], ch[1], ch[2]]
    for e in range(8):
        t = t0 + e * BEAT / 2
        if t > TOTAL: break
        kk = intensity(t)
        if kk < 0.35 and e % 2: continue
        vel = 0.12 * kk * (1.0 if e % 4 == 0 else 0.7)
        put(music, piano(NOTE[arp[e]] * (2 if t > 33 else 1), BEAT * 2.6, vel), t, 1.0)
    if t0 > 33:
        put(music, piano(NOTE['E4'], BEAT * 3, 0.1), t0 + BEAT, 1.0)

# final resolve: soft high chime
put(music, piano(NOTE['A3'] * 2, 3.0, 0.12), 38.5)
music = verb(music, 0.35)
wav(os.path.join('public', '05_last_minute', 'music.wav'), music, 0.5)

# ---------------- rain bed ----------------
n = int(TOTAL * SR); t = np.arange(n) / SR
noise = rng.standard_normal((n, 2))
rain = np.stack([filt_lp(filt_hp(noise[:, 0], 300), 6000), filt_lp(filt_hp(noise[:, 1], 300), 6000)], 1) * 0.06
for _ in range(420):
    at = rng.uniform(0, TOTAL - 0.2)
    f = rng.uniform(700, 3200)
    d = rng.uniform(0.02, 0.08)
    m = int(d * SR)
    tt = np.arange(m) / SR
    ping = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 60) * rng.uniform(0.02, 0.08)
    ch = rng.integers(0, 2)
    i = int(at * SR)
    rain[i:i + m, ch] += ping[:len(rain[i:i + m])]
wav(os.path.join('public', '05_last_minute', 'rain.wav'), rain, 0.35)

# ---------------- SFX ----------------
def sfx_tick():
    n = int(0.09 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 90) + 0.6 * rng.standard_normal(n) * np.exp(-t * 160)
    return verb(np.stack([x, x], 1), 0.15)
def sfx_whoosh(dur=0.5, up=True):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    x = filt_lp(filt_hp(x, 250 if up else 600), 3500 if up else 1200)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return verb(np.stack([x * e, x * e * 0.9], 1), 0.25)
def sfx_impact():
    n = int(1.1 * SR); t = np.arange(n) / SR
    f = 110 * np.exp(-t * 3.5) + 38
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.0)
    x += 0.5 * rng.standard_normal(n) * np.exp(-t * 14)
    x += 0.25 * np.sin(2 * np.pi * 820 * t) * np.exp(-t * 9)
    return verb(np.stack([x, x], 1), 0.3)
def sfx_step():
    n = int(0.16 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 45) + 0.4 * rng.standard_normal(n) * np.exp(-t * 90)
    return np.stack([x, x], 1)
def sfx_chime():
    n = int(2.2 * SR); t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(880, 1, 1.6), (1320, .5, 2.0), (1760, .3, 2.4), (2640, .15, 3.0)])
    return verb(np.stack([x, x], 1), 0.4)
def sfx_paper():
    n = int(0.5 * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t)) * np.exp(-t * 5)
    return np.stack([filt_hp(x, 1500), filt_hp(x, 1200)], 1)
def sfx_glass():
    n = int(0.6 * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * dd) for f, dd in [(2400, 14), (3170, 18), (4010, 22), (5230, 26)])
    return verb(np.stack([x, x], 1), 0.25)
def sfx_train():
    n = int(2.4 * SR); t = np.arange(n) / SR
    horn = sum(np.sign(np.sin(2 * np.pi * f * t + 0.2 * np.sin(2 * np.pi * 5 * t))) for f in [233, 311]) * 0.25
    horn *= np.minimum(1, t / 0.08) * np.exp(-t * 0.8)
    horn = filt_lp(horn, 1800)
    chug = np.zeros(n)
    for k in range(8):
        i = int(k * 0.28 * SR); m = int(0.1 * SR)
        chug[i:i + m] += rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 30) * 0.3
    return verb(np.stack([horn + chug, horn + chug], 1), 0.3)
def sfx_heart():
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 55 * t) * np.exp(-t * 12) + 0.7 * np.sin(2 * np.pi * 48 * np.maximum(0, t - 0.22)) * np.exp(-np.maximum(0, t - 0.22) * 14)
    return np.stack([x, x], 1)
def sfx_magic():
    n = int(1.6 * SR); t = np.arange(n) / SR
    sweep = rng.standard_normal(n) * np.minimum(1, t / 0.9) * np.exp(-np.maximum(0, t - 0.9) * 4)
    shimmer = sum(np.sin(2 * np.pi * f * t + 1.5 * np.sin(2 * np.pi * 7 * t)) * np.exp(-t * 2) for f in [1046, 1318, 1568, 2093]) * 0.15
    x = filt_hp(sweep, 800) * 0.5 + shimmer
    return verb(np.stack([x, x], 1), 0.35)

for name, fn in [('tick', sfx_tick), ('whoosh', sfx_whoosh), ('whoosh_out', lambda: sfx_whoosh(0.45, False)),
                 ('impact', sfx_impact), ('step', sfx_step), ('chime', sfx_chime), ('paper', sfx_paper),
                 ('glass', sfx_glass), ('train', sfx_train), ('heart', sfx_heart), ('magic', sfx_magic)]:
    wav(os.path.join(OUT, name + '.wav'), fn(), 0.85)
