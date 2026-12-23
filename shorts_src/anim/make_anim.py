# 차곡이 애니메이션 쇼츠  ·  NAME=dad|floor python make_anim.py   (CHECK=0,1.5,… 이면 그 순간 그림만)
import os, json, subprocess, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(H, '..', '..', 'video'); NAME = os.environ['NAME']; W = os.path.join(H, 'work_' + NAME); os.makedirs(W, exist_ok=True); SR = 44100
P = {'dad': 'b', 'floor': 'c'}[NAME]; V = {k: v for k, v in json.load(open(H + '/voice.json')).items() if k[0] == P}; D = {}
for k in V:
    f = f'{H}/voice/{k}.mp3'
    if os.path.exists(f):
        subprocess.check_call(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', str(SR), '-ac', '1', f'{W}/{k}.wav'])
        D[k] = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{W}/{k}.wav'])), 3)
    else: D[k] = len(V[k][1]) * .13
T = {}
if NAME == 'dad':
    T['b1'] = .35; T['b2'] = T['b1'] + D['b1'] + .35; T['b3'] = T['b2'] + D['b2'] + .3 + 1.6; T['b4'] = T['b3'] + D['b3'] + .3; T['go'] = T['b4'] + D['b4'] + .25; T['b5'] = T['go'] + .85; T['push'] = T['b5'] + D['b5'] + .1
    T['s4'] = T['push'] + 1.0; T['b6'] = T['s4'] + .35; T['s5'] = T['s4'] + max(D['b6'] + .9, 4.6); T['b7'] = T['s5'] + .7; T['s6'] = T['b7'] + D['b7'] + 1.2; T['b8'] = T['s6'] + .5; END = T['b8'] + D['b8'] + 2.2
else:
    t = .2
    for k, gap in [('c1', .35), ('c2', .55), ('c3', .55), ('c4', .5), ('c5', .55), ('c6', .7), ('c7', .5), ('c8', .7), ('c9', 1.9)]: T[k] = round(t, 3); t += D[k] + gap
    END = t; T['dj'] = .45
    K = [[0, 0], [T['c3'] + .75, 1], [T['c4'] + .7, 2], [T['c5'] + D['c5'] * .42 + .45, 1], [T['c6'] + .7, 0]]; E = [[T['c2'] + .45, 'b', 0], [K[1][0] + .1, 'b', 1], [K[2][0] + .1, 'b', 2], [K[3][0] + .1, 's', 2], [K[4][0] + .1, 's', 1]]
    a = T['c7'] + .1; step = (T['c8'] - T['c7'] - .3) / 8; seq = [1, 2, 1, 0, 1, 2, 1, 0]
    for i, s in enumerate(seq): prev = K[-1][1]; K.append([a + step * (i + 1) - .05, s]); E.append([K[-1][0] + .04, 'b', s] if s > prev else [K[-1][0] + .04, 's', prev])
    a = T['c8'] + .15; step = (T['c9'] - T['c8'] - .35) / 7
    for i in range(1, 8): K.append([a + step * i, i]); E.append([K[-1][0] + .04, 'b', i])
    K.append([T['c9'], 0]); T['dj'] = .34
    E += [[T['c9'], 's', i] for i in range(7, 0, -1)]
    E.sort(key=lambda e: e[0]); 
    for e in E:   # '삼' 표시는 팔릴 때까지
        if e[1] == 'b': n = [x for x in E if x[1] == 's' and x[2] == e[2] and x[0] > e[0]]; e.append(n[0][0] if n else 1e9)
    T['K'] = K; T['E'] = E; T['fast'] = 1
F = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
G = lambda i, *c: f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1">' + ''.join(f'<stop offset="{o}" stop-color="{x}"/>' for o, x in c) + '</linearGradient>'
defs = G('day', (0, '#4db4f2'), (.7, '#c6ecff')) + G('sun', (0, '#3a2a63'), (.35, '#b2476b'), (.62, '#ff9a5a'), (.75, '#ffd08a')) + G('nite', (0, '#0d1530'), (1, '#24366a')) + G('stp', (0, '#3b4f80'), (.35, '#22305a')) + G('stg', (0, '#141c38'), (.12, '#1a2448'), (1, '#0c1226')) + '<radialGradient id="gb"><stop offset="0" stop-color="#7cc0ff" stop-opacity=".38"/><stop offset="1" stop-color="#7cc0ff" stop-opacity="0"/></radialGradient><filter id="sil"><feColorMatrix values=".66 0 0 0 .02 0 .46 0 0 .02 0 0 .56 0 .05 0 0 0 1 0"/></filter>'
html = f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:P;src:url(file://{F}/Pretendard-Black.woff2);font-weight:900}}@font-face{{font-family:P;src:url(file://{F}/Pretendard-Bold.woff2);font-weight:700}}body{{margin:0}}svg{{display:block}}text{{font-family:P,"Noto Color Emoji",sans-serif;white-space:pre}}</style><body><div style="font-family:P;font-weight:900;position:absolute;opacity:0">가<b style="font-weight:700">나</b></div><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>{defs}</defs><g id="s"></g></svg><script>const T={json.dumps(T)},D={json.dumps(D)},END={END};</script><script>{open(H + '/lib.js').read()}{open(f'{H}/{NAME}.js').read()}render(0)</script>'''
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
    song(0, T['go'], 84, [[57, 60, 64], [53, 57, 60]], [0, 1, 2, 1, 0, 1, 2, 1], .34, .5, .1)   # 쓸쓸
    for t in np.arange(.2, T['go'], .5): add(sfx, tone(2100, .04, .008), t, .16)
    for t in np.arange(T['b3'] - 1.5, T['b3'] - .1, .1): add(sfx, tone(2400, .03, .008), t, .3)
    add(sfx, sweep(1400, 300, .42, .5), T['go'], .25); add(sfx, thud(), T['go'] + .42, 1.2); add(sfx, whoosh(.8), T['push'], 2.2); add(sfx, sweep(300, 900, .3, .2), T['push'], .4)
    song(T['s4'], T['s5'], 126, [[60, 64, 67], [65, 69, 72]], [0, 2, 1, 2, 3, 2, 1, 2], .34, .16, .2)
    dd = T['s5'] - T['s4']
    for i in range(1, 7): t = T['s4'] + .2 + (dd - 1.0) * i / 6; add(sfx, tone([0, 523, 440, 659, 440, 659, 784][i], .3, .1, .3), t, .5)
    song(T['s5'], T['s6'], 104, [[60, 64, 67, 71], [65, 69, 72, 76], [67, 71, 74, 77]], [0, 1, 2, 3, 4, 3, 2, 1], .36, .45, .15)
    for t in np.arange(T['s5'] + .3, T['s6'], .47): add(sfx, sweep(2600, 3500, .07, .04), t + rng.random() * .2, .10)
    song(T['s6'], END, 76, [[60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [67, 71, 74, 79]], [0, 1, 2, 3, 4, 3, 2, 1], .42, .8, .12)
else:
    song(0, T['c8'], 116, [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [0, 2, 1, 2, 3, 2, 1, 2], .32, .16, .2); song(T['c8'], T['c9'], 116, [[57, 60, 63], [56, 59, 62]], [0, 1, 2, 1, 0, 1, 2, 1], .32, .16, .2); song(T['c9'], END, 116, [[60, 64, 67], [65, 69, 72], [60, 64, 67]], [0, 2, 1, 2, 3, 2, 1, 2], .32, .2, .2)
    for k in T['K'][1:-1]: add(sfx, sweep(420, 620, .16, .08), k[0] - T['dj'], .3); add(sfx, tone(190, .12, .04), k[0], .5)
    nb = 0
    for e in T['E']:
        if e[0] >= T['c9']: continue
        if e[1] == 'b': nb += 1; add(sfx, tone(nt(60 + 2 * nb), .25, .08, .4), e[0] + .3 * (e[0] < T['c7'] or e[0] > T['c8']), .45)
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
