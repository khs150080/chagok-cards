# 차곡이 애니메이션 쇼츠  ·  NAME=dad|floor python make_anim.py   (CHECK=0,1.5,… 이면 그 순간 그림만)
import os, json, subprocess, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(H, '..', '..', 'video'); NAME = os.environ['NAME']; W = os.path.join(H, 'work_' + NAME + ('_rl' if os.environ.get('VER') == 'rl' else '')); os.makedirs(W, exist_ok=True); SR = 44100
P = {'dad': 'b', 'floor': 'c', 'vs': 'e', 'day': 'j', 'day2': 'q', 'elev': 'u'}[NAME]; V = {k: v for k, v in json.load(open(H + '/voice.json')).items() if k[0] == P}; D = {}
for k in V:
    f = f'{H}/voice/{k}.mp3'
    if os.path.exists(f):
        subprocess.check_call(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse' + (',atempo=1.13' if NAME == 'elev' else ''), '-ar', str(SR), '-ac', '1', f'{W}/{k}.wav'])
        D[k] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{W}/{k}.wav'])), 3)
    else: D[k] = len(V[k][1]) * .13
T = {}
if NAME == 'dad':
    T['b0'] = .1; T['b1'] = T['b0'] + D['b0'] + .1; T['b2'] = T['b1'] + D['b1'] + .25; T['b3'] = T['b2'] + D['b2'] + 1.6; T['b4'] = T['b3'] + D['b3'] + .2; T['tr'] = T['b4'] + D['b4'] + .5; T['ba'] = T['tr'] + .35; T['n1'] = T['ba'] + D['ba'] + .35
    T['bb'] = T['n1'] + 1.0; T['swp'] = T['bb'] + D['bb'] + .1; T['m1'] = T['swp'] + 1.5; T['bc'] = T['m1'] + .3; ml = max(2.3, (D['bc'] + .5) / 2); T['m2'] = T['m1'] + ml; T['m3'] = T['m2'] + ml; T['bd'] = T['m3'] + .4; T['s6'] = T['m3'] + max(2.6, D['bd'] + 1.0); T['b8'] = T['s6'] + .4; END = T['b8'] + D['b8'] + 2.0
elif NAME == 'elev':
    # 10층(산 값)에서만 내리는 남자 vs 한 층(2%)만 올라도 내리는 차곡이. 한 층 = 2%. 내려가며 층에 닿으면 타고(매수), 한 층 오르면 내린다(매도)
    t = .05
    for k, gap in [('u1', .3), ('u2', .55), ('u3', .5), ('u4', .3), ('u5', .45), ('u6', 1.0), ('u7', .25), ('u8', 1.25), ('u9', 2.9)]: T[k] = round(t, 3); t += D[k] + gap
    END = t; K = [[0, 10], [T['u1'] + D['u1'] - .35, 10], [T['u2'] + 1.5, 7]]; E = []
    K += [[T['u3'] - .1, 9], [T['u3'] + D['u3'] + .15, 9], [T['u4'] + .75, 7]]
    a, b = T['u4'] + .75, T['u6'] - .25; seq = [6, 7, 6, 5, 6, 7, 6, 7, 6, 7, 8, 7, 8]; step = (b - a) / len(seq); f = 7; on = []
    for i, q in enumerate(seq):
        x = a + step * (i + 1); K += [[round(x - step * .32, 3), q], [round(x, 3), q]]; x -= step * .32
        if q < f: slot = 0 if not any(o[2] == 0 for o in on) else 1; on.append([x, q, slot])
        else:
            o = [o for o in on if o[1] == q - 1]
            if o: on.remove(o[0]); E.append([round(o[0][0], 3), o[0][1], round(x, 3), o[0][2]])
        f = q
    E += [[round(o[0], 3), o[1], 1e9, o[2]] for o in on]
    K += [[T['u6'] + 1.6, 6], [T['u7'] - .45, 7], [T['u7'] + D['u7'] * .45, 10], [T['u9'] + D['u9'] + .1, 10], [T['u9'] + D['u9'] + 1.0, 2.5], [END, 1.5]]
    T.update(K=[[round(x, 3), y] for x, y in K], E=E); print('탄 층·내린 때', E)
elif NAME == 'vs':
    # 위(평단가) vs 아래(차곡): 같은 값 · 같은 매수. 산 값 ×0.98 에 다음 칸, 산 값 ×1.02 에 그 칸만 매도 (칸마다 10주)
    t = .15
    for k, gap in [('e1', .5), ('e2', .45), ('e3', .5), ('e4', .7), ('e5', .6), ('e6', 2.0)]: T[k] = round(t, 3); t += D[k] + gap
    END = t; L = [10000]
    for _ in range(5): L.append(round(L[-1] * .98))
    AV = sum(L) / 6; up5, up6, lo, lo5 = L[4] * 1.02 + 2, L[5] * 1.02 + 2, L[5] - 2, L[4] - 3; assert up5 < AV - 80 and L[3] * 1.02 + 2 < sum(L[:4]) / 4 - 80
    KK = [(0, 10000), (T['e1'] + .8, L[1] - 1), (T['e1'] + 1.6, L[2] - 1), (T['e2'] - .2, L[3] - 1), (T['e2'] + 1.5, L[3] * 1.02 + 2), (T['e2'] + 2.6, L[4] - 1), (T['e3'] + .25, lo)]
    seq = [up6, lo, up5, lo, up6, lo, up5, lo, up5, lo, up6, lo, up5, lo, up5, 9200]
    a, p = KK[-1]; tot = sum(abs(q - r) for r, q in zip([p] + seq, seq)); left = T['e6'] + .3 - a
    for q in seq: a += left * abs(q - p) / tot; KK.append((a, q)); p = q
    K = [[0, 10000]]
    for a, q in KK[1:]: K += [[round(a - .05, 3), q], [round(a, 3), q]]
    PT = []; hold = {}; E = []; dt = 1 / 60; i = 0; x = 0
    while x <= K[-1][0]:
        while i < len(K) - 2 and x >= K[i + 1][0]: i += 1
        (ta, pa), (tb, pb) = K[i], K[i + 1]; u = min(1, (x - ta) / (tb - ta)); v = pa + (pb - pa) * u + np.sin(np.pi * u) * (0 if pa == pb else 9) * np.sin(x * 23 + 1.3 * np.sin(x * 9)); PT.append(round(float(v), 1))
        for n in range(6):
            if n not in hold and v <= L[n] and (n == 0 or n - 1 in hold): hold[n] = 1; E.append([round(x, 3), 'b', n, 0])
            elif n in hold and v >= L[n] * 1.02: del hold[n]; E.append([round(x, 3), 's', n, round(L[n] * .02 * 10)])
        x += dt
    T.update(K=K, E=E, PT=PT, L=L); print('판 횟수', sum(e[1] == 's' for e in E), '번 돈', sum(e[3] for e in E), '평단가', AV, '남은 칸', [n + 1 for n in hold]); print(E)
elif NAME == 'day':
    # 실제 하루(국내 5계좌 매도 기록)를 줄여서 돌린다: 시계 4 : 매도 6 비율로 섞어, 판 게 없는 시간은 빨리 감는다
    R = json.load(open(H + '/day1106.json')); T['j1'] = .15; T['j2'] = T['j1'] + D['j1'] + .3; T['GO'] = T['j2'] + D['j2'] * .55; RUN = 22.0; T['FIN'] = T['GO'] + RUN
    T['j3'] = T['j2'] + D['j2'] + 1.2; T['j4'] = T['j3'] + D['j3'] + .5; T['j5'] = T['j4'] + D['j4'] + 1.6; T['j6'] = T['FIN'] + .1; END = T['j6'] + D['j6'] + 1.8
    assert T['j5'] + D['j5'] < T['FIN'], (T, D)
    NM = []; [NM.append(r[1]) for r in R if r[1] not in NM]; T['NM'] = NM
    P0 = [(32400, 0)] + [(r[0], i + 1) for i, r in enumerate(R)] + [(55800, len(R))]
    vt = lambda s, i: T['GO'] + (RUN - .9) * (.4 * (s - 32400) / 23400 + .6 * i / len(R))
    T['MAP'] = [[round(vt(s, i), 3), s] for s, i in P0]; T['MAP'][-1][0] = T['FIN'] - .3
    T['S'] = [[round(vt(r[0], i + 1), 3), NM.index(r[1]), r[2], r[0]] for i, r in enumerate(R)]; print('합계', sum(r[2] for r in R), len(R), '종목', len(NM))
elif NAME == 'day2':
    # 실제 하루(국내 5계좌 매도 기록)를 줄여서 돌린다: 시계 4 : 매도 6 비율로 섞어, 판 게 없는 시간은 빨리 감는다
    R = json.load(open(H + '/day1124.json')); T['q1'] = .05; T['GO'] = T['q1'] + D['q1'] + .15; RUN = 13.5; T['FIN'] = T['GO'] + RUN
    T['q2'] = T['GO'] + .5; T['q3'] = T['q2'] + D['q2'] + .5; T['q4'] = T['FIN'] - .3; END = T['q4'] + D['q4'] + 1.0
    assert T['q3'] + D['q3'] < T['q4'], (T, D)
    NM = []; [NM.append(r[1]) for r in R if r[1] not in NM]; T['NM'] = NM
    P0 = [(32400, 0)] + [(r[0], i + 1) for i, r in enumerate(R)] + [(55800, len(R))]
    vt = lambda s, i: T['GO'] + (RUN - .9) * (.4 * (s - 32400) / 23400 + .6 * i / len(R))
    T['MAP'] = [[round(vt(s, i), 3), s] for s, i in P0]; T['MAP'][-1][0] = T['FIN'] - .3
    T['S'] = [[round(vt(r[0], i + 1), 3), NM.index(r[1]), r[2], r[0]] for i, r in enumerate(R)]; print('합계', sum(r[2] for r in R), len(R), '종목', len(NM))
else:
    t = .1
    for k, gap in [('c1', .3), ('c2', .45), ('c3', .4), ('c4', .45), ('c5', .5), ('c6', .5), ('c7', .5), ('c8', .5), ('c9', 1.8)]: T[k] = round(t, 3); t += D[k] + gap
    END = t; T['dj'] = .4
    K = [[0, 0], [T['c3'] + .75, 1], [T['c4'] + .7, 2], [T['c6'] + .75, 1], [T['c7'] + .7, 0]]; E = [[T['c2'] + .4, 'b', 0], [K[1][0] + .1, 'b', 1], [K[2][0] + .1, 'b', 2], [K[3][0] + .1, 's', 2], [K[4][0] + .1, 's', 1]]
    seq = [1, 2, 1, 0, 1, 2, 1, 2, 1, 0]; a = T['c8'] + .1; step = (T['c9'] - T['c8'] - .3) / len(seq)
    for i, q in enumerate(seq): prev = K[-1][1]; K.append([a + step * (i + 1) - .05, q]); E.append([K[-1][0] + .04, 'b', q] if q > prev else [K[-1][0] + .04, 's', prev])
    for e in E:
        if e[1] == 'b': n = [x for x in E if x[1] == 's' and x[2] == e[2] and x[0] > e[0]]; e.append(n[0][0] if n else 1e9)
    T['K'] = K; T['E'] = E
F = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
G = lambda i, *c: f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1">' + ''.join(f'<stop offset="{o}" stop-color="{x}"/>' for o, x in c) + '</linearGradient>'
defs = G('bg6', (0, '#1c2f6b'), (1, '#0b1533')) + G('day', (0, '#4db4f2'), (.7, '#c6ecff')) + G('sun', (0, '#3a2a63'), (.35, '#b2476b'), (.62, '#ff9a5a'), (.75, '#ffd08a')) + G('nite', (0, '#2b6fd8'), (1, '#9ad4ff')) + G('stp', (0, '#4a62a6'), (.35, '#2c3c78')) + G('stg', (0, '#141c38'), (.12, '#1a2448'), (1, '#0c1226')) + '<radialGradient id="gb"><stop offset="0" stop-color="#7cc0ff" stop-opacity=".38"/><stop offset="1" stop-color="#7cc0ff" stop-opacity="0"/></radialGradient><filter id="old"><feColorMatrix values=".48 .42 .14 0 .02 .30 .55 .14 0 .02 .28 .42 .32 0 .02 0 0 0 1 0"/></filter><filter id="sil"><feColorMatrix values=".66 0 0 0 .02 0 .46 0 0 .02 0 0 .56 0 .05 0 0 0 1 0"/></filter>'
html = f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:P;src:url(file://{F}/Pretendard-Black.woff2);font-weight:900}}@font-face{{font-family:P;src:url(file://{F}/Pretendard-Bold.woff2);font-weight:700}}body{{margin:0}}svg{{display:block}}text{{font-family:P,"Noto Color Emoji",sans-serif;white-space:pre}}</style><body><div style="font-family:P;font-weight:900;position:absolute;opacity:0">가<b style="font-weight:700">나</b></div><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>{defs}</defs><g id="s"></g></svg><script>const T={json.dumps(T)},D={json.dumps(D)},END={END},VER={json.dumps(os.environ.get('VER','yt'))};</script><script>{open(H + '/lib.js').read()}{open(f'{H}/{NAME}.js').read()}render(0)</script>'''
PG = W + '/page.html'; open(PG, 'w').write(html); print(NAME, '길이', round(END, 2), {k: round(v, 2) for k, v in T.items() if isinstance(v, float)})
env = dict(os.environ, NODE_PATH=VID + '/node_modules'); ck = os.environ.get('CHECK')
if ck: subprocess.check_call(['node', H + '/../sshot.cjs', PG, W + '/s', '0', ck], env=env); raise SystemExit
N = int(SR * END); mus = np.zeros(N); sfx = np.zeros(N); voc = np.zeros(N); rng = np.random.default_rng(3)
def add(b, s, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(s))
    if i < N and j > i: b[i:j] += s[:j - i] * g
def tone(f, d, dec, h=.0): x = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * x) + h * np.sin(4 * np.pi * f * x)) * np.minimum(1, x / .006) * np.exp(-x / dec)
def sweep(a, b, d, dec): n = int(d * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x / dec)
def whoosh(d): n = int(d * SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(24) / 24, 'same'); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def thud(): return sweep(150, 45, .4, .12) * 1.3
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
def song(a, b, bpm, ch, arp, g, dec, h):
    beat = 60 / bpm; t = a; k = 0
    while t < b - .05:
        c = ch[(k // 8) % len(ch)]; add(mus, tone(nt(c[arp[k % 8] % len(c)] + 12 * (arp[k % 8] // len(c))), 1.2, dec, h), t, g)
        if k % 8 == 0: [add(mus, tone(nt(m - 12), 2.6, 1.1), t, g * .5) for m in c]
        t += beat / 2; k += 1
if NAME == 'dad':
    song(0, T['tr'], 84, [[57, 60, 64], [53, 57, 60]], [0, 1, 2, 1, 0, 1, 2, 1], .34, .5, .1)
    for t in np.arange(.2, T['tr'], .5): add(sfx, tone(2100, .04, .008), t, .16)
    for t in np.arange(T['b3'] - 1.35, T['b3'] - .1, .1): add(sfx, tone(2400, .03, .008), t, .3)
    add(sfx, whoosh(.5), T['tr'], 2.4); [add(sfx, tone(f, .6, .22, .2), T['tr'] + .35 + i * .07, .35) for i, f in enumerate((523, 659, 784, 1047))]
    song(T['n1'], T['s6'], 116, [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [67, 71, 74, 77]], [0, 2, 1, 3, 4, 3, 1, 2], .36, .22, .2)
    for i in range(3): add(sfx, sweep(300, 620, .16, .1), T['n1'] + .02 + i * .32, .35)
    add(sfx, sweep(300, 1000, .4, .3), T['swp'] + .1, .35); add(sfx, thud(), T['swp'] + .6, 1.0); add(sfx, whoosh(.7), T['swp'] + .25, 1.2)
    for x in ('m1', 'm2', 'm3'): add(sfx, whoosh(.3), T[x] - .1, 1.6); add(sfx, tone(1568, .5, .15, .2), T[x], .3)
    PX = [0, 1, 2, 1, 2, 1, 0, 1, 0, 1, 2, 3, 2, 1, 2, 1, 0]
    for i in range(1, int((T['s6'] - T['m1']) * 2.3) + 1): add(sfx, tone(520 if PX[i % 16] > PX[(i - 1) % 16] else 1047, .2, .06, .3), T['m1'] + i / 2.3, .16)
    song(T['s6'], END, 76, [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [67, 71, 74, 79]], [0, 1, 2, 3, 4, 3, 2, 1], .42, .8, .12)
elif NAME == 'vs':
    song(0, END, 112, [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [0, 2, 1, 2, 3, 2, 1, 2], .3, .16, .2); ns = 0
    for e in T['E']:
        if e[1] == 'b': add(sfx, tone(nt(64 - e[2]), .2, .07, .4), e[0], .35)
        else: f = nt(83 + [0, 2, 4, 5, 7, 9, 11, 12][ns % 8]); ns += 1; add(sfx, tone(f, .4, .12, .3), e[0], .3); add(sfx, tone(f * 1.335, .5, .16, .3), e[0] + .07, .32); add(sfx, tone(2600, .1, .02, .5), e[0] + .55, .3)
    add(sfx, sweep(330, 180, .5, .25), T['e2'] + 1.6, .5); [add(sfx, tone(f, .6, .22, .2), T['e6'] + i * .08, .3) for i, f in enumerate((523, 659, 784, 1047))]
elif NAME == 'elev':
    ding = lambda t, g=.4: (add(sfx, tone(1319, .7, .25, .2), t, g), add(sfx, tone(1047, .9, .35, .2), t + .22, g))
    ding(0); ding(T['u3'] - .1); ding(T['u7'] + D['u7'] * .45, .6); K = T['K']
    for (t0, a), (t1, b) in zip(K, K[1:]):
        if b < a - 1: add(sfx, sweep(300, 120, min(.9, t1 - t0), .6), t0, .4)
    add(sfx, sweep(900, 90, 1.3, 1.0), T['u9'] + D['u9'] + .1, .9); add(sfx, thud(), T['u9'] + D['u9'] + .05, 1.2)
    for i, e in enumerate(T['E']):
        add(sfx, sweep(420, 620, .14, .08), e[0], .35)
        if e[2] < 1e8: f = nt(83 + [0, 2, 4, 5, 7, 9, 11, 12][i % 8]); add(sfx, tone(f, .4, .12, .3), e[2], .4); add(sfx, tone(f * 1.335, .5, .16, .3), e[2] + .07, .42)
    for i, f in enumerate((523, 659, 784, 1047, 1319)): add(sfx, tone(f, .7, .25, .2), T['u7'] + D['u7'] * .45 + .3 + i * .07, .3)
    import sys; sys.path.insert(0, H + '/../music'); from bed import bed
    mus = bed('happy', END, [(0, T['u3'] - .1, .75, '테이프'), (T['u4'] - .15, T['u6'] - .2, 1.15, '테이프'), (T['u7'] - .4, T['u8'] - .1, 1.2, '테이프'), (T['u9'] + D['u9'] + .15, END, 1.2, '페이드')]).mean(0)[:N] * 1.7
elif NAME in ('day', 'day2'):
    song(0, T['GO'], 84, [[57, 60, 64], [53, 57, 60]], [0, 1, 2, 1, 0, 1, 2, 1], .3, .5, .1); song(T['GO'], END, 124, [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [0, 2, 1, 2, 3, 2, 1, 2], .3, .16, .2)
    add(sfx, sweep(420, 150, .7, .35), .25, .5); [add(sfx, tone(f, .5, .2, .3), T['GO'] - .1 + i * .12, .3) for i, f in enumerate((784, 1047))]
    for i, e in enumerate(T['S']): f = nt(79 + [0, 2, 4, 7, 9, 12, 9, 7][i % 8]); add(sfx, tone(f, .3, .08, .3), e[0], .17); add(sfx, tone(f * 1.335, .35, .1, .3), e[0] + .06, .15)
    [add(sfx, tone(f, .8, .3, .2), T['FIN'] + i * .08, .32) for i, f in enumerate((523, 659, 784, 1047))]
else:
    song(0, END, 116, [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [0, 2, 1, 2, 3, 2, 1, 2], .32, .16, .2)
    for k in T['K'][1:]: add(sfx, sweep(420, 620, .16, .08), k[0] - T['dj'], .3); add(sfx, tone(190, .12, .04), k[0], .5)
    for i in range(3): add(sfx, tone(nt(67 + 4 * i), .3, .1, .3), T['c5'] + D['c5'] * .5 + i * .25, .4)
    nb = 0
    for e in T['E']:
        if e[1] == 'b': nb += 1; add(sfx, tone(nt(60 + 2 * nb), .25, .08, .4), e[0] + .3 * (e[0] < T['c8']), .45)
        else: nb -= 1; add(sfx, tone(1319, .4, .12, .3), e[0], .35); add(sfx, tone(1760, .5, .16, .3), e[0] + .08, .35)
    [add(sfx, tone(f, .6, .22, .2), T['c9'] + i * .08, .3) for i, f in enumerate((523, 659, 784, 1047))]
for k in V:
    f = f'{W}/{k}.wav'
    if os.path.exists(f): w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767; add(voc, x / max(.05, np.sqrt(np.mean(x ** 2))) * .13, T[k])
env_ = np.convolve(np.abs(voc), np.ones(4410) / 4410, 'same'); duck = 1 - .5 * np.minimum(1, env_ / .04); fade = np.minimum(1, (END - np.arange(N) / SR) / .7)
m = (mus * .42 * duck + sfx * .45) * fade + voc * 1.5; m = np.tanh(m); m = m / np.max(np.abs(m)) * .95
w = wave.open(W + '/a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype('<i2').tobytes()); w.close()
if os.environ.get('AUDIO'): raise SystemExit
FR = W + '/fr'; subprocess.check_call(['rm', '-rf', FR]); subprocess.check_call(['node', H + '/film.cjs', PG, W + '/v.mp4', str(END)], env=env)
OUT = os.environ.get('OUT', W + f'/chagok_{NAME}.mp4'); subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', W + '/v.mp4', '-i', W + '/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT]); print('완성', OUT)
