# 쇼츠 배경 음악 만들기 (직접 작곡 · 악기 소리 FluidR3 GM, CC BY 3.0 → 영상 설명란에 표기)
# 사용: SF=<악기 js 폴더> python3 compose.py   → happy.wav(통기타·휘파람·박수) · funky.wav(슬랩베이스·브라스)
import os, re, base64, subprocess, wave
import numpy as np
SR = 44100; SF = os.environ.get('SF', '/home/claude/sf'); H = os.path.dirname(os.path.abspath(__file__)); rng = np.random.default_rng(7)
NM = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']; JS = {}; CA = {}
def note(ins, m):
    if (ins, m) in CA: return CA[ins, m]
    if ins not in JS: JS[ins] = open(f'{SF}/{ins}.js').read()
    k = f'"{NM[m % 12]}{m // 12 - 1}": "data:audio/mp3;base64,'; i = JS[ins].index(k) + len(k); b = base64.b64decode(JS[ins][i:JS[ins].index('"', i)])
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', '-', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], input=b, capture_output=True).stdout
    x = np.frombuffer(p, '<i2').astype(float) / 32768; on = np.argmax(np.abs(x) > .01); CA[ins, m] = x[max(0, on - 40):] / max(1e-6, np.max(np.abs(x))); return CA[ins, m]
class Song:
    def __init__(s, bpm, bars, swing=0): s.e = 30 / bpm; s.sw = swing; s.n = int((bars * 8 * s.e + 2.5) * SR); s.loop = int(bars * 8 * s.e * SR); s.L = np.zeros(s.n); s.R = np.zeros(s.n); s.W = np.zeros(s.n)
    def put(s, x, st, g, pan=0, wet=.15, ln=None):   # st = 8분음표 번호(소수 가능)
        t = (st + (s.sw if int(st) % 2 and st == int(st) else 0)) * s.e + rng.normal(0, .003); i = max(0, int(t * SR))
        if ln: q = int(ln * s.e * SR); x = x[:q + 2500].copy(); f = min(2500, len(x)); x[-f:] *= np.linspace(1, 0, f)
        j = min(s.n, i + len(x)); x = x[:j - i] * g * rng.uniform(.92, 1.05); s.L[i:j] += x * (1 - max(0, pan)); s.R[i:j] += x * (1 + min(0, pan)); s.W[i:j] += x * wet
    def out(s, f):
        k = np.zeros(int(1.1 * SR)); ir = [rng.standard_normal(len(k)) * np.exp(-np.arange(len(k)) / SR / .28) for _ in 'LR']; N = s.n * 2; F = np.fft.rfft(s.W, N)
        o = []
        for ch, r in ((s.L, ir[0]), (s.R, ir[1])): w = np.fft.irfft(F * np.fft.rfft(r, N))[:s.n]; y = ch + w * .02; y[:s.n - s.loop] += y[s.loop:]; o.append(y[:s.loop])   # 끝 울림을 앞에 겹쳐 이음매 없이 반복
        a = np.array(o); a = np.tanh(a / np.percentile(np.abs(a), 99.7) * .75) * .8; w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a.T * 32767).astype('<i2').tobytes()); w.close(); print(f, round(s.loop / SR, 2), '초')
def env(n, d): return np.exp(-np.arange(n) / SR / d)
def kick(): n = int(.3 * SR); f = 48 + 110 * env(n, .035); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .11)
def hp(x): return np.diff(x, prepend=0)
def hat(d): n = int(.12 * SR); return hp(hp(rng.standard_normal(n))) * env(n, d) * .35
def clap(): n = int(.25 * SR); x = hp(rng.standard_normal(n)) * env(n, .06); y = np.zeros(n + 1500); [y.__setitem__(slice(o, o + n), y[o:o + n] + x * g) for o, g in ((0, .6), (480, .7), (1000, 1))]; return y * .8
def snare(): n = int(.22 * SR); return hp(rng.standard_normal(n)) * env(n, .055) * .7 + np.sin(2 * np.pi * 190 * np.arange(n) / SR) * env(n, .05) * .6

def happy():
    s = Song(126, 16, .1); CH = [(60, [64, 67, 72, 76]), (55, [62, 67, 71, 74]), (57, [64, 69, 72, 76]), (53, [65, 69, 72, 77])] * 2; CH = CH[:6] + [(53, [65, 69, 72, 77]), (55, [62, 67, 71, 74])]
    A = '76 79 . 76 79 . 81 . | 79 . 74 . 71 74 79 . | 81 84 . 81 84 . 83 81 | 81 . 79 . 77 81 79 . | 76 79 . 76 79 . 84 . | 83 . 81 . 79 . 74 . | 77 81 . 84 81 . 77 . | 79 . 79 79 . . . .'
    B = '84 . 83 . 79 . 76 . | 79 . 81 79 74 . . . | 81 . 83 . 84 . 81 . | 81 79 77 . 81 . . . | 84 . 83 . 79 . 84 . | 86 . 83 . 79 . . . | 81 81 . 84 . 81 79 77 | 79 . 83 . 86 . . .'
    for b in range(16):
        r, c = CH[b % 8]; o = b * 8; full = b >= 8
        for st, up, g in ((0, 0, .5), (2, 0, .62), (3, 1, .4), (5, 1, .42), (6, 0, .6), (7, 1, .4)):
            for k, m in enumerate(c[::-1] if up else c): s.put(note('acoustic_guitar_nylon', m), o + st + k * .035, g * .68, -.35, .2, 1.6)
        for st, m in ((0, r - 24), (3, r - 24 + 7), (4, r - 24), (6, r - 24 + 7)): s.put(note('acoustic_bass', m if m >= 28 else m + 12), o + st, .85, 0, .03, 1.7)
        for st in (0, 4) + ((3.5,) if b % 2 else ()): s.put(kick(), o + st, .95, 0, 0)
        for st in (2, 6): s.put(clap(), o + st, .5, .1, .5); 
        for st in range(8): s.put(hat(.03 if st % 2 == 0 else .018), o + st, .3 if st % 2 else .2, .4, .05)
        if b % 8 == 7: [s.put(snare(), o + q, .35 + .07 * i, 0, .3) for i, q in enumerate((5, 6, 6.5, 7, 7.5))]
        for i, x in enumerate((A if not full else B).split('|')[b % 8].split()):
            if x == '.': continue
            m = int(x); ln = 1
            row = (A if not full else B).split('|')[b % 8].split()
            while i + ln < 8 and row[i + ln] == '.' and ln < 3: ln += 1
            s.put(note('whistle', m), o + i, .42, .1, .7, ln * .95); s.put(note('glockenspiel', m), o + i, .16, .35, .6)
        if full:
            for st in (0, 1, 3, 4, 6): s.put(note('marimba', c[(st + b) % 4]), o + st, .4, -.5, .3)
            for st in (3, 7): [s.put(note('brass_section', m - 0), o + st, .3, .3, .4, .55) for m in c[1:]]
    s.out(H + '/happy.wav')
def funky():
    s = Song(112, 8, .06); CH = [(50, [65, 69, 72, 76]), (55, [65, 69, 71, 74]), (48, [64, 67, 71, 74]), (57, [64, 67, 72, 73])] * 2
    SX = {1: '. . 81 79 77 . 74 .', 3: '. 76 79 . 81 . 82 81', 5: '. . 83 81 79 . 77 .', 7: '81 . 79 . 76 . 74 73'}
    for b in range(8):
        r, c = CH[b]; o = b * 8; lo = r - 12 if r - 12 >= 36 else r
        for st, m, l in ((0, lo, .9), (1.5, lo, .4), (2.5, lo + 12, .4), (3, lo + 10, .5), (4.5, lo, .5), (5.5, lo + 7, .4), (6.5, lo + 10, .4), (7, lo + 12, .7)): s.put(note('slap_bass_1', m), o + st, .8, 0, .03, l)
        for st, l in ((1, .5), (2.5, .4), (4.5, .5), (5, .4), (7, .6)): [s.put(note('electric_piano_1', m), o + st, .3, -.35, .25, l) for m in c]
        for st in (0, 2.5, 4, 5.5): s.put(kick(), o + st, .95, 0, 0)
        for st in (2, 6): s.put(snare(), o + st, .75, 0, .3); s.put(clap(), o + st, .3, .1, .4)
        for q in range(16): s.put(hat(.045 if q % 4 == 2 else .015), o + q / 2, .3 if q % 4 == 2 else .17, .35, .04)
        if b % 2: [s.put(note('alto_sax', int(x)), o + i, .62, .15, .45, .95) for i, x in enumerate(SX[b].split()) if x != '.']
        if b % 4 == 3: [[s.put(note('brass_section', m), o + st, .42, .25, .4, .45) for m in c] for st in (4, 5.5, 7)]
        else: [s.put(note('brass_section', m), o + 3.5, .2, .25, .4, .4) for m in c]
    s.out(H + '/funky.wav')
happy(); funky()
