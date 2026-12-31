# 새 쇼츠 묶음 · NAME=cliff|king|oly|trans [VER=rl] [CHECK=0,1,..] [AUDIO=1] python make_mix.py
import os, sys, json, subprocess, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(H, '..', '..', 'video'); NAME = os.environ['NAME']; W = os.path.join(H, 'work_' + NAME + ('_rl' if os.environ.get('VER') == 'rl' else '')); os.makedirs(W, exist_ok=True); SR = 44100
P = {'cliff': 'G', 'king': 'K', 'oly': 'O', 'trans': 'R', 'sub': 'S', 'box': 'X', 'mount': 'N', 'ramen': 'W', 'hosp': 'H', 'vow': 'Y', 'wc': 'T', 'ex': 'L', 'mind': 'YA', 'buy': 'YB', 'gap4': 'YC', 'oneday': 'YD', 'fill': 'YE', 'crash': 'YF', 'lead': 'YG'}[NAME]; V = {k: v for k, v in json.load(open(H + '/voice.json')).items() if k.startswith(P) and (len(P) == 2 or not k.startswith(('YA', 'YB', 'YC', 'YD', 'YE', 'YF', 'YG', 'YH'))) and k != 'R1'}; D = {}; SP = {'oly': 1.24, 'trans': 1.16, 'box': 1.24, 'sub': 1.24, 'mount': 1.22, 'ramen': 1.24, 'hosp': 1.24, 'vow': 1.34, 'wc': 1.34, 'ex': 1.34, 'mind': 1.2, 'buy': 1.24, 'gap4': 1.3, 'oneday': 1.28, 'fill': 1.32, 'crash': 1.34, 'lead': 1.34}.get(NAME, 1.15)
for k in V:
    subprocess.check_call(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f'{H}/voice/{k}.mp3', '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={SP}', '-ar', str(SR), '-ac', '1', f'{W}/{k}.wav'])
    D[k] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{W}/{k}.wav'])), 3)
GAP = {'lead': [.25, .3, .35, .3, .75, .75, 2.0], 'crash': [.25, .2, .3, .3, .7, .45, .35, 2.0], 'fill': [.25, .2, .3, .3, .7, .45, .3, 2.0], 'oneday': [.2, .3, .35, .35, .5, .45, .75, .4, 2.2], 'gap4': [.25, .6, .35, .5, .55, .75, .6, .75, .4, .45, 2.2], 'buy': [.35, .3, .3, .55, .5, .3, .15, .3, .35, 2.2], 'mind': [.2, .3, .35, .75, .45, .3, .2, .7, 2.2], 'vow': [.35, .45, .4, .4, .4, .55, .3, .3, .4, 2.1], 'wc': [.3, .4, .5, .45, .55, .45, .6, .25, .45, 2.1], 'ex': [.35, .35, .35, .3, .5, .3, .4, .45, .45, .4, 2.1], 'cliff': [.15, .45, .15, .3, .15, .45, .5, 2.4], 'king': [.45, .5, .5, .15, .8, .35, .5, .35, .7, 2.6], 'oly': [.2, .25, .3, .35, .25, .5, .4, .3, 2.5], 'trans': [.1, .4, .1, .4, .1, .5, .1, .45, .15, .45, .1, 2.4], 'sub': [.15, .5, .35, .3, .5, .75, .5, .3, .5, 2.5], 'mount': [.25, .3, .15, .4, .35, .6, .15, .3, .3, .5, 2.4], 'ramen': [.25, .4, .3, .3, .5, .35, .7, .2, .35, .6, 2.4], 'hosp': [.3, .25, .45, .4, .3, .5, .3, .35, .5, .45, 2.4], 'box': [.35, .55, .4, .55, .45, .3, .6, .3, .5, 2.5]}[NAME]
T = {}; t = .05
for k, gp in zip(V, GAP): T[k] = round(t, 3); t += D[k] + gp
END = t
if NAME in ('cliff', 'mount'):
    h = [x for x in json.load(open(H + '/journey_1224.json')) if x[0] >= '2026-09-23']; b = 100 + h[0][3]; T['H'] = [[x[0], round(((100 + x[3]) / b - 1) * 100, 2), x[1]] for x in h]; T['LOW'] = min(range(len(h)), key=lambda i: h[i][3])
if NAME == 'oneday': T['BR'] = (dd := json.load(open(H + '/day_1104_one.json')))['b']; T['EV'] = dd['e']
if NAME == 'crash': dd = json.load(open(H + '/day_1105.json')); T['SL'] = dd['s']; T['KL'] = dd['k']
if NAME == 'lead': T['H'] = json.load(open(H + '/journey_1230.json'))
if NAME == 'fill': T['SL'] = [[x[0], x[1], x[2]] for x in json.load(open(H + '/day1124.json'))]; T['KP'] = json.load(open(H + '/kospi_1124.json'))
F = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
defs = '<linearGradient id="bg6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2f6b"/><stop offset="1" stop-color="#0b1533"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient>'
html = f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:P;src:url(file://{F}/Pretendard-Black.woff2);font-weight:900}}@font-face{{font-family:P;src:url(file://{F}/Pretendard-Bold.woff2);font-weight:700}}body{{margin:0}}svg{{display:block}}text{{font-family:P,"Noto Color Emoji",sans-serif;white-space:pre}}</style><body><div style="font-family:P;font-weight:900;position:absolute;opacity:0">가<b style="font-weight:700">나</b></div><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>{defs}</defs><g id="s"></g></svg><script>const T={json.dumps(T)},D={json.dumps(D)},END={END},VER={json.dumps(os.environ.get('VER','yt'))};</script><script>{open(H + '/lib.js').read()}{open(H + '/lib2.js').read()}{open(f'{H}/{NAME}.js').read()}render(0)</script>'''
PG = W + '/page.html'; open(PG, 'w').write(html); print(NAME, '길이', round(END, 2), {k: v for k, v in T.items() if isinstance(v, float)})
env = dict(os.environ, NODE_PATH=VID + '/node_modules'); ck = os.environ.get('CHECK')
if ck: subprocess.check_call(['node', H + '/../sshot.cjs', PG, W + '/s', '0', ck], env=env); raise SystemExit
sys.path.insert(0, H + '/../music'); from bed import bed
N = int(SR * END); sfx = np.zeros(N); voc = np.zeros(N); rng = np.random.default_rng(3); e = lambda k, f=1: T[k] + D[k] * f
def add(b, s, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(s))
    if i < N and j > i: b[i:j] += s[:j - i] * g
def tone(f, d, dec, h=.0): x = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * x) + h * np.sin(4 * np.pi * f * x)) * np.minimum(1, x / .006) * np.exp(-x / dec)
def sweep(a, b, d, dec): n = int(d * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x / dec)
def whoosh(d): n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(24) / 24, 'same'); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def crowd(d): n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(9) / 9, 'same'); return x * np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (SR * .25))
thud = lambda: sweep(150, 45, .4, .12) * 1.3
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
def cash(t, i=0, g=.4): f = nt(83 + [0, 2, 4, 5, 7, 9, 11, 12][i % 8]); add(sfx, tone(f, .4, .12, .3), t, g); add(sfx, tone(f * 1.335, .5, .16, .3), t + .07, g)
def fan(t, g=.32): [add(sfx, tone(f, .7, .25, .2), t + i * .07, g) for i, f in enumerate((523, 659, 784, 1047, 1319))]
def sad(t): [add(sfx, tone(nt(m), .5, .3, .3), t + i * .26, .38) for i, m in enumerate((62, 61, 60, 59))]
if NAME == 'cliff':
    add(sfx, sweep(1100, 120, T['G2'] + .3, 2.0), 0, .4); [add(sfx, thud(), T['G2'] + .25 + i * .09, .8) for i in range(6)]; add(sfx, sweep(300, 900, .5, .4), T['G3'] + .15, .3); fan(T['G4'], .3)
    a, b = T['G3'] + .2, e('G6', .55); n = len(T['H']); [cash(a + (b - a) * i / (n - 1), i // 5, .22) for i in range(4, n, 5) if a + (b - a) * i / (n - 1) > T['G4']]; fan(b); fan(e('G8') + .35)
    S = [(0, T['G2'] + .2, .9, '테이프'), (T['G4'], T['G8'] - .1, 1.2, '테이프'), (e('G8') + .35, END, 1.2, '페이드')]; M = 'happy'
elif NAME == 'king':
    add(sfx, thud(), .5, 1.2); add(sfx, thud(), e('K1', .75), .9); [add(sfx, whoosh(.18), e('K2', .35) + i * .28, 2.2) for i in range(4)]; fan(T['K3'] + .5, .3); add(sfx, sweep(300, 900, .7, .5), T['K4'], .3); add(sfx, sweep(900, 90, 1.0, .8), T['K5'] - .1, .6); sad(T['K5'] + .15)
    a, b = T['K6'] + D['K6'] * .3, T['K7'] - .1; [cash(a + (b - a) * (i + .9) / 4, i) for i in range(4)]; fan(e('K7', .6)); add(sfx, tone(880, .3, .1), T['K8'], .3)
    [add(sfx, whoosh(.14), T['K10'] + i * .13, 2.4) for i in range(int((D['K10'] + .3) / .13))]; fan(e('K10') + .55)
    S = [(0, T['K5'] - .1, .75, '테이프'), (T['K6'], T['K9'] - .1, 1.15, '테이프'), (T['K10'] - .1, END, 1.2, '페이드')]; M = 'funky'
elif NAME == 'oly':
    add(sfx, crowd(END - .1), 0, .16); add(sfx, crowd(1.8), 0, .35); add(sfx, thud(), e('O3', .55), 1.3); [add(sfx, tone(2600, .5, .3, .4), e('O4', .5) + i * .16, .3) for i in (0, 1)]
    a, b = T['O5'] + D['O5'] * .3, T['O7'] - .3; [cash(a + (b - a) * (i + .5) / 9, i, .35) for i in range(9)]; fan(e('O6', .45)); fan(T['O7'] + .2); add(sfx, crowd(2.4), T['O7'], .4); sad(e('O9') + .02); fan(e('O9') + .75)
    S = [(0, T['O8'] - .1, 1.05, '테이프'), (e('O9') + .6, END, 1.2, '페이드')]; M = 'funky'
elif NAME == 'sub':
    ding = lambda t: [add(sfx, tone(f, .6, .3, .2), t + i * .2, .3) for i, f in enumerate((784, 988, 1175))]
    for k in ('S1', 'S3', 'S6', 'S10'): ding(max(0, T[k] - .35))
    add(sfx, thud(), e('S2', .35), 1.1); add(sfx, whoosh(.7), T['S3'] - .6, 1.6); add(sfx, sweep(500, 110, 2.2, 1.6), T['S5'], .4); fan(T['S6'] + .2); sad(T['S7'] - .1)
    a, b = T['S8'] + D['S8'] * .22, T['S9'] - .05; [cash(a + (b - a) * (i + .65) / 5, i, .42) for i in range(5)]; fan(e('S9', .6)); [add(sfx, whoosh(.2), T['S10'] + i * .3, 1.0) for i in range(8)]; fan(e('S10') + .5)
    S = [(0, T['S7'] - .15, .9, '테이프'), (T['S8'] - .1, T['S10'] - .4, 1.2, '테이프'), (T['S10'], END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'mount':
    add(sfx, whoosh(.5), 0, 1.5); a, b = T['N3'], e('N4', .75); add(sfx, sweep(1000, 110, b - a, 3), a, .4); [add(sfx, thud(), a + i * .39, .7) for i in range(int((b - a) / .39))]; add(sfx, thud(), b, 1.4); [add(sfx, thud(), T['N5'] - .1 + i * .09, .22) for i in range(int((T['N7'] - T['N5']) / .09))]; fan(T['N7'])
    a, b = T['N7'] + .5, T['N9'] + .35; [cash(a + (b - a) * (i + .7) / 23, i, .3) for i in range(23)]; fan(e('N9', .75)); sad(T['N11']); fan(e('N11') + .4)
    S = [(0, T['N5'] - .15, .95, '테이프'), (T['N7'] - .1, T['N11'] - .15, 1.2, '테이프'), (e('N11') + .1, END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'ramen':
    pr = lambda t, d: add(sfx, whoosh(d), t, 1.5)
    fan(0, .3); pr(0, T['W2']); pr(e('W2', .62), T['W3'] - e('W2', .62)); pr(e('W3', .45), T['W4'] - e('W3', .45)); [cash(e('W4', f) + j * .12, j, .22) for f in (.02, .36, .68) for j in range(6)]; add(sfx, sweep(800, 100, .4, .3), T['W5'] - .1, .6); fan(T['W5'] + .05); add(sfx, thud(), T['W7'] - .05, 1.5); sad(e('W7') + .02)
    a, b = T['W8'], T['W9'] - .1; [add(sfx, tone(520 + 60 * i, .2, .06), a + (b - a) * (i + .5) / 5, .5) for i in range(5)]; [cash(T['W9'] + i * .24, i, .32) for i in range(int((T['W10'] - T['W9']) / .24))]; fan(e('W10', .7)); fan(e('W11') + .4)
    S = [(0, T['W6'] - .15, .95, '테이프'), (T['W8'] - .1, T['W11'] - .15, 1.2, '테이프'), (T['W11'], END, 1.1, '페이드')]; M = 'funky'
elif NAME == 'hosp':
    [add(sfx, tone(f, .3, .5, .3), i * .3, .22) for i, f in enumerate((960, 770) * 5) if i * .3 < T['H2']]; add(sfx, whoosh(T['H2']), 0, 1.2); sad(e('H3') - .1); add(sfx, tone(1500, .3, .1), T['H4'] - .1, .3); add(sfx, thud(), e('H4', .55), 1.2); add(sfx, whoosh(.3), e('H5', .45), 1.6); add(sfx, thud(), e('H5', .62), 1.4); add(sfx, sweep(300, 800, .4, .4), T['H6'], .3); fan(T['H7'] + .2)
    [(add(sfx, tone(1200, .12, .05), t_, .35), cash(t_ + .1, i, .25)) for i, t_ in enumerate(np.arange(T['H8'], T['H10'] - .1, .5))]; fan(e('H9', .8)); sad(e('H11') + .0); fan(e('H11') + .45)
    S = [(0, T['H4'] - .15, .9, '테이프'), (T['H5'], T['H6'] - .1, .9, '테이프'), (T['H7'] - .1, T['H11'] - .1, 1.2, '테이프'), (e('H11') + .3, END, 1.1, '페이드')]; M = 'funky'
elif NAME == 'vow':
    fan(0, .3); add(sfx, whoosh(.5), T['Y2'] + .55, 1.8); add(sfx, thud(), T['Y2'] + 1.15, 1.2); fan(T['Y2'] + 1.5, .3); add(sfx, sweep(900, 160, 1.6, 1.4), e('Y3', .45), .35); add(sfx, sweep(420, 80, D['Y4'], 2.5), T['Y4'], .5); [add(sfx, tone(880 + 90 * i, .14, .05), T['Y5'] + .3 + i * .16, .28) for i in range(int((D['Y5'] - .3) / .16))]; add(sfx, thud(), T['Y6'] - .1, 1.5); sad(e('Y6') - .1); fan(T['Y7'] + .1, .3)
    a, b = T['Y8'], T['Y9'] - .1; [cash(a + (b - a) * (j - .35) / 6, i, .42) for i, j in enumerate((3, 5, 6))]; [cash(T['Y9'] + i * .16, i, .28) for i in range(int(D['Y9'] * .8 / .16))]; fan(e('Y9', .8)); add(sfx, tone(180, .5, .3, .5), T['Y10'] - .1, .3); fan(e('Y10') + .4)
    S = [(0, T['Y6'] - .15, .95, '테이프'), (T['Y7'] - .1, T['Y10'] - .15, 1.2, '테이프'), (T['Y10'], END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'wc':
    [add(sfx, tone(1500 if i % 2 else 1200, .1, .03), i * .5, .22) for i in range(int(T['T3'] / .5))]; [[add(sfx, tone(f, .5, .2, .3), T['T3'] - .05 + j * .06 + i * .13, .26) for i, f in enumerate((1047, 1319, 1568))] for j in range(4)]; fan(T['T4']); [cash(T['T4'] + .2 + i * .1, i, .28) for i in range(5)]; sad(T['T5'] - .1); add(sfx, whoosh(1.9), T['T6'] + .1, 3.2); add(sfx, sweep(700, 90, 1.2, 1.0), e('T6', .5), .5); add(sfx, thud(), T['T7'] + .2, 1.2); add(sfx, thud(), e('T7', .55), 1.5); fan(T['T8'] + .6, .3)
    [cash(e('T9', .45) + i * .15, i, .3) for i in range(int(D['T9'] * .5 / .15))]; fan(e('T9', .93)); [add(sfx, thud(), T['T10'] - .1 + i * .2, .5) for i in range(5)]; sad(e('T10', .55)); fan(e('T10') + .4)
    S = [(0, T['T3'] - .15, .9, '컷'), (T['T4'] - .05, T['T7'] - .1, 1.1, '테이프'), (T['T8'] - .1, T['T10'] - .15, 1.2, '테이프'), (e('T10') + .1, END, 1.1, '페이드')]; M = 'funky'
elif NAME == 'ex':
    add(sfx, thud(), .3, 1.3); sad(e('L1') - .5); add(sfx, sweep(700, 120, 1.6, 1.4), T['L3'] + .35, .45); [add(sfx, thud(), T['L4'] + .3 + i * D['L4'] / 5, .8) for i in range(4)]; fan(T['L5'], .22); add(sfx, sweep(1100, 90, 1.0, .9), e('L5', .55), .6)
    [add(sfx, tone(520 + 90 * i, .2, .07), T['L6'] + i * .18, .4) for i in range(4)]; add(sfx, sweep(300, 900, .7, .6), T['L7'] + .2, .3); [cash(e('L7', .42) + i * .13, i, .4) for i in range(4)]; [cash(T['L8'] + .1 + i * .16, i, .28) for i in range(int(D['L8'] * .85 / .16))]; fan(e('L8', .9)); fan(e('L9', .5)); add(sfx, tone(1500, .15, .05), e('L10', .45), .5); add(sfx, thud(), e('L10', .5), 1.6); add(sfx, whoosh(2.2), T['L11'] + .2, 2.2); add(sfx, sweep(200, 1400, 2.0, 2.0), T['L11'] + .3, .3); fan(e('L11') + .4)
    S = [(0, T['L5'] - .05, .95, '테이프'), (T['L6'] - .1, T['L10'] - .1, 1.2, '테이프'), (T['L11'] - .1, END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'mind':
    for a, z in ((0, T['YA3'] - .15), (T['YA9'] - .1, e('YA9') + .3)): [(add(sfx, thud(), t_, .9), add(sfx, thud(), t_ + .13, .5)) for t_ in np.arange(a, z, .42)]
    [add(sfx, tone(900 if i % 2 else 1200, .12, .05), T['YA2'] + i * .36, .35) for i in range(int((T['YA3'] - T['YA2']) / .36))]; add(sfx, sweep(1000, 110, 1.3, 1.0), T['YA3'], .45); add(sfx, whoosh(.9), e('YA3', .55), .8)
    [add(sfx, whoosh(.12), t_, 1.8) for t_ in np.linspace(T['YA4'], T['YA5'] - .4, 11)]; sad(e('YA4') + .05); [cash(e('YA5', .24) + i * .05, i, .16) for i in range(15)]; [add(sfx, tone(420, .1, .04), e('YA5', .62) + i * .05, .3) for i in range(10)]
    fan(T['YA6'] + .1); a, b = T['YA7'] - .05, e('YA8', .72); [add(sfx, tone(260 - 14 * i, .16, .06), a + (b - a) * (i + .62) / 8.999, .5) for i in range(9)]; [(cash(a + (b - a) * (j - .38) / 8.999, i * 2, .5)) for i, j in enumerate((3, 6, 9))]; fan(e('YA8', .75)); fan(e('YA9') + .4)
    S = [(0, T['YA3'] - .1, .8, '테이프'), (T['YA3'] + .4, T['YA5'] - .1, .9, '테이프'), (T['YA6'] - .1, T['YA9'] - .15, 1.2, '테이프'), (e('YA9') + .2, END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'gap4':
    slide = lambda t, d=.5: add(sfx, sweep(900, 110, d, d), t, .5); buzz = lambda t: [add(sfx, tone(f, .45, .3, .6), t, .34) for f in (155, 164)]
    add(sfx, sweep(300, 800, .7, .7), 0, .3); add(sfx, tone(1500, .3, .12), e('YC1', .28), .4); slide(T['YC2'] + D['YC2'] * .2, .8); add(sfx, thud(), T['YC2'] + D['YC2'] * .2 + .55, 1.3)
    [add(sfx, tone(620 - 55 * i, .18, .07), t_, .5) for i, t_ in enumerate([T['YC3'] + .25] + [e('YC3', f) for f in (.54, .66, .8, .95)])]; add(sfx, tone(784, .5, .3, .3), T['YC4'], .3)
    P = [(T['YC5'] + .12, e('YC5', .38)), (e('YC7', .3), e('YC7', .62)), (e('YC8', .35), e('YC8', .6))]
    for i, (a, b) in enumerate(P): add(sfx, sweep(300, 900, b - a + .3, 1), a - .2, .3); cash(a, i * 2, .5); cash(b, i * 2 + 1, .5); buzz(b + .12); add(sfx, thud(), b + .1, .9 + i * .2)
    slide(e('YC6') + .1, .6); slide(e('YC7') + .1, .5); slide(e('YC8') + .1, .8); sad(e('YC9', .12)); [cash(e('YC9', .62) + i * .13, i, .36) for i in range(6)]; fan(e('YC9', .95)); add(sfx, thud(), T['YC10'], .8); fan(e('YC10', .42), .28); add(sfx, tone(1500, .3, .12), T['YC11'], .35); fan(e('YC11') + .4)
    S = [(0, T['YC2'] + .1, .95, '테이프'), (T['YC3'] - .1, e('YC8', .6) + .1, 1.15, '컷'), (T['YC9'] - .1, T['YC11'] - .15, 1.2, '테이프'), (T['YC11'], END, 1.1, '페이드')]; M = 'funky'
elif NAME == 'crash':
    R0, R1 = T['YF2'] - .05, e('YF2', .55)
    KY = [(T['YF3'] - .15, 32400), (e('YF3', .2), 32405), (e('YF3', .55), 32560), (e('YF3', 1), 32800), (T['YF4'] - .1, 33300), (e('YF4', .5), 41000), (e('YF4', 1), 48000), (T['YF5'] - .15, 52000), (e('YF5', .12), 55800)]   # crash.js 의 KEY 와 같게
    add(sfx, thud(), 0, 1.6); add(sfx, sweep(1300, 90, 1.1, 1.2), 0, .5); add(sfx, sweep(260, 1500, 2.1, 3), 0, .3); [cash(i * .075, i, .3) for i in range(27)]; add(sfx, thud(), 2.05, 1.4); fan(2.05, .36)
    add(sfx, sweep(1600, 200, R1 - R0, 2), R0, .45); [add(sfx, tone(1900 if i % 2 else 1500, .05, .02), R0 + i * .06, .3) for i in range(int((R1 - R0) / .06))]; add(sfx, thud(), R1 + .1, 1.4)
    last = -9; j = 0
    for c_, _, a_ in sorted(T['SL']):
        t_ = float(np.interp(c_, [q[1] for q in KY], [q[0] for q in KY]))
        if t_ - last > .055 or a_ > 9000: cash(t_, j, .5 if a_ > 9000 else .3); j += 1; last = t_
        if a_ > 9000: add(sfx, thud(), t_, 1.0)
    add(sfx, tone(1568, .7, .35, .4), T['YF5'] - .05, .3); fan(e('YF5', .32), .32); add(sfx, thud(), e('YF5', .3), 1.4); fan(e('YF5', .95), .36); sad(e('YF6', .55)); add(sfx, sweep(900, 110, 1.0, .8), T['YF7'] + .1, .35); fan(e('YF7', .6), .3); add(sfx, tone(1500, .3, .12), T['YF8'], .35); fan(e('YF8') + .35)
    S = [(0, R0, 1.2, '컷'), (T['YF3'] - .15, T['YF6'] - .1, 1.3, '테이프'), (T['YF7'] - .1, END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'lead':
    E5 = e('YG5') + .5; M5 = e('YG5', .45); A5 = T['YG5'] - .05; lp = lambda a, b, k: a + (b - a) * k   # lead.js 의 path5 와 같게
    [add(sfx, tone(155 if j % 2 else 185, .11, .09, .7), i * .52 + j * .12, .5) for i in range(5) for j in range(3) if i * .52 + j * .12 < T['YG2'] - .15]; [add(sfx, tone(1319, .35, .1, .4), t_, .4) for t_ in (0, .3, .65)]
    add(sfx, sweep(300, 1200, .7, .6), T['YG2'] - .1, .35); cash(e('YG2', .3) - .05, 5, .45); add(sfx, sweep(1300, 80, 1.5, 1.5), e('YG2', .3) + .12, .55); add(sfx, thud(), e('YG2') + .2, 1.5)
    add(sfx, tone(1568, .4, .12, .3), T['YG3'], .35); add(sfx, tone(520, .3, .12, .4), e('YG3', .42), .35); sad(e('YG3', .7))
    add(sfx, thud(), T['YG4'] + .18, 1.9); fan(T['YG4'] + .2, .34); add(sfx, whoosh(.25), e('YG4', .5), 2); add(sfx, tone(1568, .4, .12, .3), e('YG4', .56), .4)
    [add(sfx, thud(), t_, .9) for t_ in (A5 + (M5 - A5) * .3, A5 + (M5 - A5) * .62, M5)]
    for i, t_ in enumerate((lp(M5, E5, .24), lp(M5, E5, .48), lp(M5, E5, .99))): cash(t_, i * 2 + 2, .6); add(sfx, thud(), t_, .8)
    a_, b_ = T['YG6'], e('YG6', .72); [cash(a_ + (b_ - a_) * i / 24, i, .26) for i in range(24)]; add(sfx, sweep(250, 1500, b_ - a_, 3), a_, .22); add(sfx, thud(), b_, 1.4); fan(b_, .4)
    [add(sfx, tone(155 if j % 2 else 185, .11, .09, .7), T['YG7'] + j * .11, .5) for j in range(4)]; add(sfx, whoosh(.2), T['YG7'] + .3, 2); add(sfx, thud(), T['YG7'] + .6, 1.6); fan(e('YG7') + .3)
    S = [(0, e('YG2', .3), 1.15, '컷'), (T['YG4'], T['YG6'] - .1, 1.25, '테이프'), (T['YG6'], END, 1.25, '페이드')]; M = 'funky'
elif NAME == 'fill':
    R0, R1 = T['YE2'] - .05, e('YE2', .55)
    KY = [(T['YE3'] - .15, 32400), (e('YE3', .42), 32475), (e('YE3', .7), 33300), (e('YE3', 1), 37500), (T['YE4'] - .1, 39600), (e('YE4', .35), 42600), (e('YE4', .8), 47500), (T['YE5'] - .15, 52000), (e('YE5', .12), 55800)]   # fill.js 의 KEY 와 같게
    add(sfx, thud(), 0, 1.5); add(sfx, sweep(260, 1500, 2.1, 3), 0, .3); [cash(i * .075, i, .3) for i in range(27)]; add(sfx, thud(), 2.05, 1.4); fan(2.05, .36)
    add(sfx, sweep(1600, 200, R1 - R0, 2), R0, .45); [add(sfx, tone(1900 if i % 2 else 1500, .05, .02), R0 + i * .06, .3) for i in range(int((R1 - R0) / .06))]; add(sfx, thud(), R1 + .1, 1.4)
    last = -9; j = 0
    for c_, _, a_ in sorted(T['SL']):
        t_ = float(np.interp(c_, [q[1] for q in KY], [q[0] for q in KY]))
        if t_ - last > .055 or a_ > 60000: cash(t_, j, .5 if a_ > 60000 else .3); j += 1; last = t_
        if a_ > 60000: add(sfx, thud(), t_, 1.0)
    add(sfx, tone(1568, .7, .35, .4), T['YE5'] - .05, .3); fan(e('YE5', .32), .32); add(sfx, thud(), e('YE5', .3), 1.4); fan(e('YE5', .95), .36); sad(e('YE6', .55)); add(sfx, sweep(900, 110, 1.0, .8), T['YE7'] + .1, .35); fan(e('YE7', .6), .3); add(sfx, tone(1500, .3, .12), T['YE8'], .35); fan(e('YE8') + .35)
    S = [(0, R0, 1.2, '컷'), (T['YE3'] - .15, T['YE6'] - .1, 1.3, '테이프'), (T['YE7'] - .1, END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'oneday':
    KY = [(T['YD2'] + .1, 540), (e('YD2', .72), 545.5), (T['YD3'] - .05, 549), (e('YD3', .5), 571), (e('YD3', .82), 583), (T['YD4'] - .1, 632), (e('YD4', .3), 668), (e('YD4', .62), 726), (e('YD4', .95), 745), (T['YD5'] - .1, 784), (e('YD5', .35), 793), (e('YD5', .7), 824), (T['YD6'] - .2, 850), (e('YD6', .55), 863.5), (T['YD7'] - .35, 868), (e('YD7', .12), 916), (e('YD7', .3), 930)]   # oneday.js 의 KEY 와 같게
    fan(0, .3); add(sfx, whoosh(.5), T['YD2'] - .35, 1.6); add(sfx, tone(880, .5, .2, .3), T['YD2'], .3); si = 0
    for m, b, p in T['EV']:
        t_ = float(np.interp(m + .6, [q[1] for q in KY], [q[0] for q in KY]))
        if b: add(sfx, tone(330, .2, .07), t_, .55); add(sfx, tone(440, .2, .07), t_ + .07, .45)
        else: cash(t_, si, .5); si += 1
    [add(sfx, tone(1700 if i % 2 else 1400, .06, .02), t_, .12) for i, t_ in enumerate(np.arange(T['YD2'], e('YD7', .3), .25))]; add(sfx, sweep(700, 220, D['YD3'] * .5, 2), T['YD3'], .22); add(sfx, sweep(260, 900, T['YD6'] - T['YD5'], 4), T['YD5'], .22)
    fan(e('YD6', .6), .3); [add(sfx, tone(1568, .7, .35, .4), e('YD7', .3) + i * .2, .3) for i in range(2)]; [cash(e('YD7', .4) + i * .1, i, .25) for i in range(12)]; fan(e('YD7', .8)); add(sfx, thud(), T['YD8'] - .05, .9); fan(e('YD8', .7), .28); add(sfx, tone(1500, .3, .12), T['YD9'], .35); fan(e('YD9') + .4)
    S = [(0, T['YD2'] - .1, .9, '테이프'), (T['YD2'], T['YD5'] - .15, 1.05, '컷'), (T['YD5'] - .1, T['YD8'] - .1, 1.25, '테이프'), (T['YD8'], END, 1.1, '페이드')]; M = 'happy'
elif NAME == 'buy':
    add(sfx, tone(1500, .15, .05), e('YB1', .34), .5); add(sfx, sweep(1100, 100, 1.0, .9), e('YB1', .34) + .1, .6); add(sfx, thud(), e('YB1', .34) + 1.0, 1.2)
    [add(sfx, tone(300, .5, .4, .4), T['YB2'] + i * .55, .3) for i in range(3)]; [add(sfx, tone(1800, .06, .03), t_, .25) for t_ in np.arange(T['YB2'], T['YB3'] - .1, .35)]; [add(sfx, sweep(500, 90, .4, .2), T['YB3'] + i * .14, .45) for i in range(2)]; add(sfx, thud(), e('YB3', .46), 1.3)
    add(sfx, sweep(200, 900, D['YB4'] * .7, 3), T['YB4'], .28); add(sfx, crowd(D['YB4']), T['YB4'], .22); fan(e('YB4', .7), .3); add(sfx, sweep(1000, 90, .8, .7), e('YB4', .9), .6); add(sfx, sweep(520, 110, D['YB5'] * .7, 3), T['YB5'] + .4, .3); add(sfx, thud(), e('YB5', .78), 1.4); sad(e('YB5', .8))
    [cash(T['YB6'] + i * .05, i, .16) for i in range(10)]; add(sfx, tone(784, .4, .2, .3), e('YB6', .5), .35); a, b = e('YB7', .3), e('YB7', .97); [add(sfx, tone(330 - 28 * i, .2, .08), a + (b - a) * (i + .62) / 3, .6) for i in range(3)]
    a, b = T['YB8'] - .05, e('YB8'); [cash(a + (b - a) * (j - .38 - 3) / 5.95, i * 2, .5) for i, j in enumerate((4, 5, 7, 8))]; add(sfx, thud(), T['YB9'] - .05, .9); fan(e('YB9', .5), .3); fan(e('YB10') + .4)
    S = [(0, T['YB2'] - .1, .9, '테이프'), (T['YB3'] + .3, T['YB5'] - .1, 1.1, '테이프'), (T['YB6'] - .1, T['YB10'] - .15, 1.2, '테이프'), (e('YB10') + .2, END, 1.1, '페이드')]; M = 'funky'
elif NAME == 'box':
    bell = lambda t: [add(sfx, tone(1760, .9, .3, .6), t + i * .16, .3) for i in range(3)]
    H_ = [e('X4', .18)] + [e('X5', f) for f in (.12, .45, .78)] + [e('X6', f) for f in (.18, .32, .46, .6, .74, .88)]
    add(sfx, thud(), .42, 1.6); add(sfx, whoosh(.3), .15, 2); add(sfx, crowd(END - .1), 0, .14); bell(T['X3'] - .05)
    for i, h in enumerate(H_): add(sfx, thud(), h, 1.2); add(sfx, whoosh(.16), h - .14, 1.8); cash(h + .1, i, .4)
    fan(T['X7'] + .1, .4); fan(e('X10') + .5)
    S = [(0, T['X2'] + .1, 1.0, '테이프'), (T['X3'], T['X8'] - .15, 1.2, '테이프'), (e('X9') + .1, END, 1.1, '페이드')]; M = 'funky'
else:
    for k in ('R3', 'R5', 'R7', 'R9', 'R13'): add(sfx, thud(), T[k] - .02, 1.1); add(sfx, tone(1568, .4, .1, .3), T[k] + .02, .25)
    for k in ('R2', 'R4', 'R6', 'R8', 'R10', 'R12'): add(sfx, whoosh(.25), T[k] - .14, 1.8)
    add(sfx, sweep(200, 60, .8, .5), e('R7', .5), .8); [cash(T['R10'] + D['R10'] * i / 6, i, .3) for i in range(6)]; [add(sfx, tone(700, .16, .1, .5), T['R11'] + i * .2, .3) for i in range(3)]; fan(e('R11', .6)); fan(e('R13') + .5)
    S = [(0, T['R7'] - .05, 1.0, '컷'), (T['R8'] - .15, T['R11'] - .1, 1.1, '테이프'), (T['R12'] - .15, END, 1.15, '페이드')]; M = 'happy'
mus = bed(M, END, S).mean(0)[:N] * 1.7
for k in V: w = wave.open(f'{W}/{k}.wav'); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767; add(voc, x / max(.05, np.sqrt(np.mean(x ** 2))) * .13, T[k])
en = np.convolve(np.abs(voc), np.ones(4410) / 4410, 'same'); du = 1 - .5 * np.minimum(1, en / .04); fade = np.minimum(1, (END - np.arange(N) / SR) / .7)
m = np.tanh((mus * .42 * du + sfx * .45) * fade + voc * 1.5); m = m / np.max(np.abs(m)) * .95
w = wave.open(W + '/a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype('<i2').tobytes()); w.close()
if os.environ.get('AUDIO'): raise SystemExit
subprocess.check_call(['node', H + '/film.cjs', PG, W + '/v.mp4', str(END)], env=env)
OUT = os.environ.get('OUT', W + f'/chagok_{NAME}.mp4'); subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', W + '/v.mp4', '-i', W + '/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT]); print('완성', OUT)
