"""Nhạc nền piano nhẹ, tự tổng hợp bằng numpy (không dùng nhạc có bản quyền).
Chạy: python3 music.py <file.wav> <số giây>
Vòng hòa âm C - Am - F - G (Cmaj7, Am7, Fmaj7, G6), 72 nhịp/phút, rải hợp âm móc đơn, bass giữ, thêm vang."""
import sys, wave
import numpy as np

SR = 44100
out, dur = sys.argv[1], float(sys.argv[2])
bpm = 72.0
beat = 60.0 / bpm
N = int(SR * (dur + 3))
buf = np.zeros(N)
rng = np.random.default_rng(7)

def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)

def piano(m, t0, length, vel):
    f = hz(m)
    n = int(SR * length)
    t = np.arange(n) / SR
    # vài họa âm giảm dần + hơi lệch tần số cho ấm, tắt dần theo hàm mũ (nốt cao tắt nhanh hơn)
    tone = np.zeros(n)
    for k, a in ((1, 1.0), (2, 0.42), (3, 0.18), (4, 0.09), (5, 0.04)):
        tone += a * np.sin(2 * np.pi * f * k * 1.0007 ** (k - 1) * t) * np.exp(-t * (1.6 + 0.9 * k) * (f / 400) ** 0.35)
    att = np.minimum(1, t / 0.006)
    rel = np.clip((length - t) / 0.25, 0, 1)
    s = int(SR * t0)
    e = min(N, s + n)
    buf[s:e] += vel * (tone * att * rel)[: e - s]

prog = [
    (48, [60, 64, 67, 71, 72, 71, 67, 64]),   # Cmaj7
    (45, [57, 60, 64, 67, 69, 67, 64, 60]),   # Am7
    (41, [57, 60, 64, 65, 69, 65, 64, 60]),   # Fmaj7
    (43, [55, 59, 62, 64, 67, 64, 62, 59]),   # G6
]
melody = [76, None, 74, None, 72, None, None, None, 72, None, 71, None, 69, None, None, None,
          69, None, 72, None, 76, None, 74, None, 74, None, 71, None, 67, None, None, None]

bar = 4 * beat
t = 0.0
bi = 0
while t < dur + 1:
    bass, arp = prog[bi % 4]
    piano(bass - 12, t, bar * 1.1, 0.30)
    piano(bass, t, bar * 1.05, 0.16)
    for i, m in enumerate(arp):
        piano(m, t + i * beat / 2 + rng.uniform(0, 0.012), beat * 2.2, 0.085 + 0.02 * (i % 2 == 0))
    if bi >= 4 and (bi // 4) % 2 == 1:  # giai điệu nhẹ ở các vòng lẻ
        for j in range(8):
            m = melody[(bi % 4) * 8 + j]
            if m:
                piano(m, t + j * beat / 2, beat * 2.5, 0.11)
    t += bar
    bi += 1

# vang đơn giản: vài tiếng dội trễ
wet = np.zeros(N)
for d, g in ((0.031, 0.35), (0.047, 0.3), (0.071, 0.25), (0.113, 0.2), (0.167, 0.16), (0.241, 0.12), (0.353, 0.08)):
    k = int(SR * d)
    wet[k:] += g * buf[:-k]
mix = buf + 0.6 * wet
# lọc thông thấp nhẹ cho êm
mix = np.convolve(mix, np.ones(5) / 5, mode='same')
mix = mix[: int(SR * dur)]
fade_in, fade_out = int(SR * 2), int(SR * 4)
mix[:fade_in] *= np.linspace(0, 1, fade_in)
mix[-fade_out:] *= np.linspace(1, 0, fade_out)
mix = mix / (np.abs(mix).max() + 1e-9) * 0.5
st = np.stack([mix, np.roll(mix, int(SR * 0.012)) * 0.97], 1)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('nhạc nền', out, f'{dur:.1f} giây')
