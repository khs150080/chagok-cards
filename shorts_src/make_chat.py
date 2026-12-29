# 유튜브 쇼츠 v2 — 12~20초 '대화 콩트' (12/22 조사 반영: 짧게 · 첫 화면부터 상황 · 웃긴 한 방 · 끝나면 자연스럽게 반복)
# 사용: EP=v01 python make_chat.py   (TTS=none 화면 확인용)
import os, json, subprocess, asyncio, wave, re
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(HERE, '..', 'video')
EP = os.environ['EP']; TTS = os.environ.get('TTS', 'edge'); VER = os.environ.get('VER', 'yt'); WORK = os.path.join(HERE, f'work_{EP}')
OUT = os.environ.get('OUTDIR', os.path.join(HERE, '..', 'reels' if VER == 'rl' else 'shorts')); os.makedirs(WORK, exist_ok=True); os.makedirs(OUT, exist_ok=True)
SP = next(x for x in json.load(open(os.path.join(HERE, 'chat.json'))) if x['ep'] == EP); M = SP['msgs']; SR = 44100
VO = {'f': ('ko-KR-SunHiNeural', '+0Hz'), 'm': ('ko-KR-InJoonNeural', '+0Hz'), 'h': ('ko-KR-HyunsuMultilingualNeural', '+0Hz'), 'l': ('ko-KR-InJoonNeural', '-18Hz'), 'c': ('ko-KR-SunHiNeural', '+45Hz')}
clean = lambda s: re.sub(r'[^\w\s가-힣.,!?%~-]', '', re.sub(r'<[^>]+>', ' ', s)).strip()
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
D = []
if TTS == 'edge':
    import edge_tts
    async def go():
        for i, m in enumerate(M):
            v, p = VO[m['v']]
            for k in range(6):   # 목소리 서버가 가끔 끊김 → 다시 시도, 3번 실패하면 남자 기본 목소리로
                try: await edge_tts.Communicate(m.get('say') or clean(m['t']), v, rate=m.get('rate', '+8%'), pitch=p).save(f'{WORK}/c{i}.mp3'); break
                except Exception as e:
                    print('목소리 재시도', i, v, str(e)[:80]); await asyncio.sleep(2 + 2 * k)
                    if k == 2 and m['v'] != 'f': v, p = 'ko-KR-InJoonNeural', '+25Hz'
                    if k == 5: raise
    asyncio.run(go())
    for i in range(len(M)):   # 앞뒤 무음 잘라 빠르게 이어 붙임
        subprocess.check_call(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f'{WORK}/c{i}.mp3', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', str(SR), '-ac', '1', f'{WORK}/c{i}.wav']); D.append(dur(f'{WORK}/c{i}.wav'))
else: D = [max(.6, len(m.get('say') or clean(m['t'])) * .115) for m in M]
T = []; t = 0.0
for i, m in enumerate(M):   # 읽을 시간 확보(짧은 대사도 글자 수만큼) · 마지막 한마디 앞에는 잠깐 뜸
    t += m.get('wait', 0.15 if i else 0) + (0.35 if i == len(M) - 1 else 0); T.append(round(t, 3)); t += max(D[i], 0.5 + 0.07 * len(clean(m['t'])))
END = round(t + max(SP.get('tail', 1.2), 1.0), 2)
FONT = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
C = open(os.path.join(VID, 'chagoki.svg')).read().replace('width="240" height="240"', 'width="330" height="330"')
css = open(os.path.join(VID, 'style.css')).read().replace('FONT', FONT) + open(os.path.join(HERE, 'chat.css')).read()
rows = ''
for i, m in enumerate(M[:-1] if M[-1]['who'] == '차곡이' else M):
    me = m['who'] == '나'; sysm = m['who'] == '-'
    rows += f'<div class="m {"me" if me else "sys" if sysm else ""}" data-t="{T[i]}">' + ('' if me or sysm else f'<i class="av" style="background:{m.get("c", "#5b6472")}">{m.get("e", m["who"][0])}</i>') + f'<div>{"" if me or sysm else "<span>" + m["who"] + "</span>"}<b>{m["t"]}</b></div></div>'
last = M[-1] if M[-1]['who'] == '차곡이' else None
cta = '댓글에 <b>차곡</b> → 연습 계좌 주소를 쪽지로 보내요' if VER == 'rl' else '👍 웃겼으면 구독 · 종목 추천은 안 해요'
html = f'''<html><head><meta charset="utf-8"><style>{css}</style></head><body><div id="v"><div class="bgglow"></div>
<div class="hd2">{SP["head"]}</div>
<div class="room"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>{SP["room"]}</span></div><div class="ms" id="ms"><div id="in">{rows}</div></div></div>
<div id="ch2">{C}</div>{f'<div class="say" data-t="{T[-1]}">{last["t"]}</div>' if last else ''}
<div class="cta2" id="cta2">{cta}</div><div class="cr">CHAGOK <span>홍보 · 웃자고 만든 가상 대화</span></div><div class="grain"></div></div>
<script>const END={END},TL={json.dumps(T)},LAST={T[-1]};</script><script>{open(os.path.join(HERE, 'chat.js')).read()}</script></body></html>'''
PG = os.path.join(WORK, 'page.html'); open(PG, 'w').write(html); print(EP, '길이', END, '· 대사', [round(x, 2) for x in D])
env = dict(os.environ, NODE_PATH=os.path.join(VID, 'node_modules'))
if VER == 'yt' and not os.environ.get('NOTHUMB'):   # 썸네일 = 첫 대화가 다 보이는 순간
    subprocess.check_call(['node', os.path.join(HERE, 'sshot.cjs'), PG, WORK + '/th', '0', str(T[min(SP.get('th', 2), len(T) - 1)] + 0.5)], stdin=subprocess.DEVNULL, env=env)
    f = [x for x in os.listdir(WORK + '/th') if x.startswith('k_')][0]; os.replace(f'{WORK}/th/{f}', os.path.join(OUT, f'chagok_{EP}.jpg'))
if os.environ.get('ONLY_PAGE'): raise SystemExit
FR = os.path.join(WORK, 'fr'); subprocess.check_call(['rm', '-rf', FR]); subprocess.check_call(['node', os.path.join(HERE, 'sshot.cjs'), PG, FR, str(END)], stdin=subprocess.DEVNULL, env=env)
N = int(SR * END); mus = np.zeros(N); sfx = np.zeros(N); voc = np.zeros(N); rng = np.random.default_rng(2)
def add(b, s, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(s))
    if i < N: b[i:j] += s[:j - i] * g
def tone(f, d, dec): x = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * x) * np.minimum(1, x / .004) * np.exp(-x / dec)
def sweep(a, b, d, dec): n = int(d * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x / dec)
beat = 60 / 112; k = 0; t = 0   # 통통 튀는 배경음 (피치카토 느낌)
pat = [262, 330, 392, 330, 220, 262, 330, 262, 175, 220, 262, 220, 196, 247, 294, 247]
while t < END: add(mus, tone(pat[k % 16], .3, .09), t, .5); add(mus, tone(pat[k % 16] / 2, .25, .12), t, .35) if k % 2 == 0 else None; t += beat / 2; k += 1
for i, x in enumerate(T): add(sfx, sweep(600, 1150, .08, .03), x, .5); add(sfx, tone(1500, .1, .03), x + .05, .2)
for i, f in enumerate((784, 988, 1175)): add(sfx, tone(f, .5, .2), T[-1] + D[-1] + .05 + i * .07, .35)
add(sfx, sweep(260, 90, .35, .16), T[-1] - .05, .7)
if TTS == 'edge':
    for i, x in enumerate(T): w = wave.open(f'{WORK}/c{i}.wav'); add(voc, np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767, x)
mix = mus * .16 + sfx * .28 + voc * 1.35; mix = np.tanh(mix * 1.1); mix = mix / np.max(np.abs(mix)) * .95
w = wave.open(WORK + '/a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
MP4 = os.path.join(OUT, f'chagok_{EP}.mp4' if VER == 'yt' else f'chagok_reel_{EP}.mp4')
subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-framerate', '30', '-i', FR + '/%05d.jpg', '-i', WORK + '/a.wav', '-vf', 'scale=out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-g', '30', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', MP4]); print('완성', MP4)
