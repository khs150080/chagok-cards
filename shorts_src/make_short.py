# 유튜브 쇼츠 만들기 (차곡이 · 창 레이아웃 · 애니 톤 그대로)
# 사용: EP=ep01 python make_short.py   (TTS=none 이면 목소리 없이 길이만 추정해서 화면 확인용)
import os, json, subprocess, asyncio, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(HERE, '..', 'video')
EP = os.environ.get('EP', 'ep01'); TTS = os.environ.get('TTS', 'edge'); WORK = os.environ.get('WORK', os.path.join(HERE, 'work_' + EP))
OUTDIR = os.environ.get('OUTDIR', os.path.join(HERE, '..', 'reels' if os.environ.get('VER') == 'rl' else 'shorts'))
os.makedirs(WORK, exist_ok=True); os.makedirs(OUTDIR, exist_ok=True)
SP = json.load(open(os.path.join(HERE, EP + '.json')))
SR = 44100
VER = os.environ.get('VER', 'yt')   # yt=유튜브(프로필 링크·구독) · rl=인스타 릴스(마지막 장면만 '댓글에 차곡')
if VER == 'rl':
    SP['scenes'][-1].update(say='진짜 돈 없는 연습 계좌는 프로필 링크에 있어요. 댓글에 차곡이라고 쓰시면, 주소만 자동으로 한 통 보내요.', chip='댓글에 차곡')
D = '차곡 홍보 영상 · 원금 손실이 날 수 있어요 · 종목 추천 안 해요'

# 1) 목소리
def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
vo = []
if TTS == 'edge':
    import edge_tts
    async def tts():
        for i, s in enumerate(SP['scenes']):
            for k in range(6):
                try: await edge_tts.Communicate(s['say'], 'ko-KR-SunHiNeural', rate=os.environ.get('RATE', '+18%')).save(f'{WORK}/v{i}.mp3'); break
                except Exception:
                    if k == 5: raise
                    await asyncio.sleep(2 + 2 * k)
    asyncio.run(tts())
    for i, s in enumerate(SP['scenes']):
        subprocess.check_call(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f'{WORK}/v{i}.mp3', '-ar', str(SR), '-ac', '1', f'{WORK}/v{i}.wav'])
        vo.append(dur(f'{WORK}/v{i}.wav'))
else:
    vo = [len(s['say']) * 0.115 for s in SP['scenes']]

# 2) 장면 시간 (목소리 길이 + 여유)
T = []; t = 0.0
for i, s in enumerate(SP['scenes']):
    d = max(s.get('min', 2.6), vo[i] + (0.25 if s['type'] == 'q' else 0.5))
    T.append((round(t, 2), round(t + d, 2))); t += d
END = round(t + 0.4, 2)
if END > 59.5: print('경고: 길이', END)

# 3) 화면
FONT = os.environ.get('FONT', os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2'))
C = open(os.path.join(VID, 'chagoki.svg')).read().replace('width="240" height="240"', 'width="320" height="320"')
css = open(os.path.join(VID, 'style.css')).read().replace('FONT', FONT) + open(os.path.join(HERE, 'sstyle.css')).read()
def cap(t0, ws):
    o = []
    for k, w in enumerate(ws):
        hl = w.startswith('*'); o.append(f'<span class="w{" hl" if hl else ""}" data-t="{t0 + k * 0.16:.2f}">{w.strip("*")}</span>')
    return '<div class="cap">' + ''.join(o) + '</div>'
win = lambda title, tag, body: f'<div class="winwrap"><div class="win back"></div><div class="win front"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>{title}</span><b>{tag}</b></div>{body}</div></div>'
NQ = sum(1 for s in SP['scenes'] if s['type'] == 'q')
S = []; PROG = []; EV = []
for i, s in enumerate(SP['scenes']):
    a, b = T[i]; ty = s['type']; ST = f'{NQ:02d}' if NQ else f'{i+1:02d}'; EV.append([a, 'whoosh'])
    if ty == 'intro':
        body = f'<div class="ib"><div class="t1">{s["t1"]}</div><div class="ism" data-t="{a+0.6:.2f}">{s["small"]}</div></div>'
        h = win('CHAGOK · ' + SP['title'] if s['tag'] != '차곡이' else 'CHAGOK', s['tag'], body) + cap(a + 0.3, s['cap']) + f'<div class="sub" data-t="{a+0.9:.2f}">{s["sub"]}</div>'
        PROG.append([a, ('00' if i == 0 else ST) if NQ else ST, s['chip']])
        if s.get('jump'): EV.append([a + 0.3, 'chime'])
    elif ty == 'q':
        n = s['n']; dots = ''.join(f'<i class="{"on" if k < n else ""}"></i>' for k in range(NQ))
        body = f'<div class="qb"><div class="qn">Q{n}<small> / {NQ}</small></div><div class="qt">{s["q"]}</div><div class="qh">해당하면 손가락 하나 접기 ✋</div><div class="qbar"><i data-a="{a:.2f}" data-b="{b:.2f}"></i></div><div class="dots">{dots}</div></div>'
        h = win('CHAGOK · ' + SP['title'], f'{n}번 문제', body)
        h += cap(a + 0.5, s.get('cap', ['✋', '*접었다?']))
        PROG.append([a, f'{n:02d}', '문제 ' + str(n)]); EV.append([a + 0.25, 'tile'])
    elif ty == 'score':
        ROWGAP = min(0.9, (b - a - 1.6) / max(1, len(s['rows']) - 1))
        rows = ''.join(f'<div class="srow {s.get("cls","")}" data-t="{a+0.5+k*ROWGAP:.2f}"><span>{r[0]}</span><b style="color:{r[2]}">{r[1]}</b></div>' for k, r in enumerate(s['rows']))
        for k in range(len(s['rows'])): EV.append([a + 0.5 + k * ROWGAP, 'tile'])
        h = win('CHAGOK · ' + SP['title'], s['tag'], f'<div class="sb"><div class="sh">{s.get("head","접은 손가락 개수")}</div>{rows}</div>') + cap(a + 0.3, s['cap']) + f'<div class="sub" data-t="{a+0.9:.2f}">{s["sub"]}</div>'
        PROG.append([a, ST, s['chip']]); EV.append([a, 'chime'])
    elif ty == 'vs':
        n = len(s['rows']); G = min(1.1, (b - a - 1.6) / max(1, n - 1))
        rows = ''.join(f'<div class="vrow" data-t="{a+0.5+k*G:.2f}"><span>{r[0]}</span><b>{r[1]}</b></div>' for k, r in enumerate(s['rows']))
        for k in range(n): EV.append([a + 0.5 + k * G, 'tile'])
        h = win('CHAGOK · ' + SP['title'], s['tag'], f'<div class="vb"><div class="vh"><span>{s["left"]}</span><b>{s["right"]}</b></div>{rows}</div>') + cap(a + 0.3, s['cap']) + f'<div class="sub" data-t="{a+0.9:.2f}">{s["sub"]}</div>'
        PROG.append([a, ST, s['chip']])
    elif ty == 'cta':
        body = '''<div class="cta" style="padding:44px 54px"><div class="t1" style="font-size:68px"><b>연습 계좌로</b><br>먼저 해 보세요</div><div class="btn" id="btn" style="margin-top:40px;padding:34px">프로필 링크 → 연습 계좌</div><div class="url" style="margin-top:20px">진짜 돈이 안 들어가는 모의계좌예요</div>
<div style="display:flex;gap:28px;justify-content:center;margin-top:34px"><div style="background:#fff;color:#111;border-radius:999px;padding:26px 52px;font-size:50px;font-weight:900">🔔 구독</div><div style="background:#26292e;color:#fff;border:3px solid #ff5a50;border-radius:999px;padding:26px 52px;font-size:50px;font-weight:900">👍 좋아요</div></div></div>'''
        if VER == 'rl':
            body = f'''<div class="cta"><div class="t1">진짜 돈 없는<br><b>연습 계좌</b></div><div class="cmt"><div class="cav"></div><div class="cin"><span id="typed" data-t="{a+1.0:.2f}"></span><i class="caret"></i></div><div class="csend">게시</div></div><div class="url">댓글에 <b style="color:#ff5a50">차곡</b> → 홈페이지 주소만 자동 쪽지 1통<br>프로필 링크에도 있어요</div></div>'''
            h = win('CHAGOK', '홍보', body) + cap(a + 0.3, ['댓글에', '*차곡']) + f'<div class="sub" data-t="{a+0.9:.2f}">쪽지로 단톡방 초대 · 입금 요청 안 해요</div>'
        else: h = win('CHAGOK', '모의계좌', body) + cap(a + 0.3, ['*프로필', '*링크에서']) + f'<div class="sub" data-t="{a+0.9:.2f}">구독 · 좋아요 눌러 주세요</div>'
        PROG.append([a, ST, s['chip']]); EV.append([a + 0.4, 'chime'])
    S.append(f'<div class="scene" data-a="{a}" data-b="{b if i < len(T)-1 else END}">{h}</div>')
    if s.get('react'): S.append(f'<div class="bub" data-a="{a+0.9:.2f}" data-b="{(b if i < len(T)-1 else END)-0.1:.2f}">{s["react"]}</div>'); EV.append([a + 0.9, 'pop'])
html = f'''<html><head><meta charset="utf-8"><style>{css}</style></head><body><div id="v">
<div class="bgglow"></div><div class="brand"><b>CHAGOK</b><span>차곡 · {SP["title"]}</span></div>
{''.join(S)}
<div class="pg"><div class="chip" id="chip"></div><div class="num"><em id="pnum">00</em> / {NQ or len(T)}</div><div class="pbar"><i id="pfill"></i></div></div>
<div id="ch">{C}</div><div id="nm">차곡이</div><div class="disc">{D}</div><div class="grain"></div></div>
<script>const END={END};const PROG={json.dumps(PROG, ensure_ascii=False)};const JUMPS={json.dumps([T[i][0] for i in range(len(T))])};</script><script>{open(os.path.join(HERE, 'sengine.js')).read()}</script></body></html>'''
PG = os.path.join(WORK, 'page.html'); open(PG, 'w').write(html)
TH = SP['thumb']
th = f'''<html><head><meta charset="utf-8"><style>{css}{open(os.path.join(HERE, 'thumb.css')).read()}</style></head><body><div id="tv"><div class="bgglow"></div><div class="tb">CHAGOK</div><div class="tt">{TH["t"]}</div><div class="ts">{TH["s"]}</div><div class="te">{TH["e"]}</div><div class="tc">{C}</div></div></body></html>'''
open(os.path.join(WORK, 'thumb.html'), 'w').write(th)
if VER == 'yt': subprocess.check_call(['node', os.path.join(HERE, 'sthumb.cjs'), os.path.join(WORK, 'thumb.html'), os.path.join(OUTDIR, f'chagok_{EP}.jpg')], stdin=subprocess.DEVNULL, env=dict(os.environ, NODE_PATH=os.path.join(VID, 'node_modules')))
print('길이', END, '초 · 장면', len(T), '· 목소리', [round(x, 2) for x in vo])
if os.environ.get('ONLY_PAGE'): raise SystemExit

# 4) 프레임
FR = os.path.join(WORK, 'fr')
subprocess.check_call(['node', os.path.join(HERE, 'sshot.cjs'), PG, FR, str(END)], stdin=subprocess.DEVNULL, cwd=VID, env=dict(os.environ, NODE_PATH=os.path.join(VID, 'node_modules')))

# 5) 소리: 배경음 + 효과음 + 목소리
N = int(SR * END); out = np.zeros(N); rng = np.random.default_rng(1)
def add(sig, t, g=1.0, buf=None):
    b_ = out if buf is None else buf; i = max(0, int(t * SR)); j = min(N, i + len(sig))
    if i < N: b_[i:j] += sig[:j - i] * g
def env(n, a=0.005, d=0.2): tt = np.arange(n) / SR; return np.minimum(1, tt / a) * np.exp(-tt / d)
def tone(f, du, d=0.3, tri=False):
    n = int(du * SR); tt = np.arange(n) / SR; s_ = np.sin(2 * np.pi * f * tt)
    if tri: s_ = 2 / np.pi * np.arcsin(s_)
    return s_ * env(n, 0.01, d)
def sweep(f0, f1, du, d): n = int(du * SR); f = np.linspace(f0, f1, n); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, d)
beat = 60 / 104; t = 0; bar = 0
prog = [[261.6, 329.6, 392], [196, 246.9, 293.7], [220, 261.6, 329.6], [174.6, 220, 261.6]]
while t < END:
    ch = prog[bar % 4]
    for f in ch: add(tone(f, beat * 4, 1.8, True), t, 0.045); add(tone(f * 2, beat * 4, 1.2), t, 0.012)
    for k in range(4):
        tb = t + k * beat; n = int(.25 * SR); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * (48 + 95 * np.exp(-tt * 32)) * tt) * np.exp(-tt * 9), tb, 0.32); add(tone(ch[0] / 2, beat * .9, .3), tb, 0.14)
        for hh in (0, .5):
            hn = int(.035 * SR); hat = np.diff(np.concatenate([[0], rng.standard_normal(hn) * np.exp(-np.arange(hn) / SR * 130)])); add(hat, tb + hh * beat, 0.045)
        if k in (1, 3): sn = int(.16 * SR); add(rng.standard_normal(sn) * np.exp(-np.arange(sn) / SR * 22), tb, 0.05)
    t += beat * 4; bar += 1
fi = int(.6 * SR); out[:fi] *= np.linspace(0, 1, fi); fo = int(1.5 * SR); out[-fo:] *= np.linspace(1, 0, fo)
music = out.copy(); sfx = np.zeros(N)
for tm, k in EV:
    if k == 'tile': add(sweep(900, 1200, 0.06, 0.025), tm, 0.13, sfx)
    elif k == 'whoosh':
        n = int(.4 * SR); w = np.convolve(rng.standard_normal(n), np.ones(24) / 24, 'same') * np.sin(np.linspace(0, np.pi, n)) ** 2; add(w, tm - .15, 0.55, sfx)
    elif k == 'pop': add(sweep(500, 1100, 0.09, 0.04), tm, 0.22, sfx); add(tone(1568, .1, .04), tm + .07, .08, sfx)
    elif k == 'chime': [add(tone(f, .9, .4), tm + i * .09, .16, sfx) for i, f in enumerate((784, 988, 1175, 1568))]
voice = np.zeros(N)
if TTS == 'edge':
    for i, (a, b) in enumerate(T):
        w = wave.open(f'{WORK}/v{i}.wav'); v = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
        add(v, a + 0.15, 1.0, voice)
duck = np.convolve((np.abs(voice) > 0.02).astype(float), np.ones(int(.35 * SR)) / (.35 * SR), 'same')
music = music / np.max(np.abs(music)) * 0.42 * (1 - 0.5 * np.clip(duck * 3, 0, 1))
mix = music + sfx / max(1e-9, np.max(np.abs(sfx))) * 0.5 + voice * 1.2
mix = np.tanh(mix * 1.1) / np.tanh(1.1); mix = mix / np.max(np.abs(mix)) * 0.95
AW = os.path.join(WORK, 'a.wav'); w = wave.open(AW, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()

# 6) 합치기
MP4 = os.path.join(OUTDIR, f'chagok_{EP}.mp4' if VER == 'yt' else f'chagok_reel_{EP}.mp4')
SPEED = float(os.environ.get('SPEED', '1.3'))   # 12/23 형님: 1.5배는 빠르다는 의견 → 1.3배
subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'{FR}/%05d.jpg', '-i', AW, '-filter_complex', f'[0:v]setpts=PTS/{SPEED},fps=30[v];[1:a]atempo={SPEED}[a]', '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-g', '30', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', MP4])
print('완성', MP4)
