# 진짜 폰 대화처럼 보이는 콩트 (목소리 없음 · 타자 치기 · 지우기 · 읽음 표시) — 12/24 형님 "대화가 너무 로봇같다"
# 사용: [VER=rl] [CHECK=1,2,3] [OUTDIR=..] python3 make_talk.py
import os, json, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(HERE, '..', 'video'); VER = os.environ.get('VER', 'yt')
EP = 'a06'; WORK = os.path.join(HERE, 'work_app_' + VER); OUT = os.environ.get('OUTDIR', WORK); os.makedirs(WORK, exist_ok=True); os.makedirs(OUT, exist_ok=True)
# who: x 증권앱(목소리 n) / m 나 · 시각은 목소리 길이로 자동으로 맞춘다
AN = os.path.join(HERE, 'anim'); SR = 44100
SC = [('x','또 오셨네요?','p1','오전 9:01'),('x','1분 전에 보고 가셨는데요','p2',''),('m','그새 올랐어?','',''),('x','아니요','p3','오전 9:02'),('m','지금은?','',''),('x','아.니.요','p4','오전 9:03'),
 ('m','아 그냥 팔아!!!','','오전 9:47'),('x','지금 팔면 손해인데요?','p5',''),('m','팔라고!!!!!','',''),('x','팔았습니다','p6','오전 9:48'),('x','올랐습니다','p7','오전 9:49','u1'),('m','......','',''),('x','더 올랐습니다','p8','','u2'),('m','말하지 마','',''),('x','신고가입니다 축하드려요 🎉','p9','오전 9:55','u3'),
 ('m','다시 사!!!!!!','','오전 9:56'),('x','샀습니다','p10',''),('x','떨어졌습니다','p11','오전 9:57','d1'),('m','너 나 보고 있지??','',''),('x','하루에 52번 오시잖아요','p12','오전 9:58'),
 ('x','옆집 차곡이는 오늘도 많이 벌어서 신나 있던데요?','p13',''),('m','걘 어떻게 하는데??','',''),('x','알아서 사고 알아서 팔던데요?','p14','오전 9:59'),('m','......걔 번호 좀','','')]
def clip(k):
    o = f'{WORK}/{k}.wav'
    subprocess.check_call(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'{AN}/voice/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.2','-ar',str(SR),'-ac','1',o])
    w = wave.open(o); return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
VO = {x[2]: clip(x[2]) for x in SC if x[2]}
M = [dict(w='x', s='어서오세요', h='오전 9:00', t=-3), dict(w='m', s='올랐어?', h='', t=-2), dict(w='x', s='아니요', h='오전 9:00', t=-1)]; t = 0.25   # 첫 화면부터 대화가 차 있게
for i, x in enumerate(SC):
    d = dict(w=x[0], s=x[1], h=x[3])
    if x[0] == 'm':
        slow = x[1].startswith('.'); d['t'] = round(t + (.62 if slow else .5), 3); d['typ'] = [(round(t + .05, 3), round(d['t'] - .06, 3), x[1], 1)]; t = d['t'] + (.42 if slow else .3)
    else:
        d['t'] = round(t, 3); d['v'] = x[2]; d['len'] = len(VO[x[2]]) / SR; t = d['t'] + d['len'] + (.12 if len(x) < 5 else .3)
        if len(x) > 4: d['g'] = x[4]
    M.append(d)
STOP = next(m['t'] for m in M if m.get('g') == 'u1'); BACK = next(m['t'] for m in M if m['s'].startswith('옆집')); END = round(M[-1]['t'] + 2.5, 2); print('길이', END, [(m['t'], m['s'][:6]) for m in M])
GR = {'u1': 'M10 92 L70 84 L120 96 L190 70 L250 76 L330 34', 'u2': 'M10 100 L90 92 L150 98 L210 60 L260 66 L330 12', 'u3': 'M10 108 L150 104 L200 96 L240 60 L262 70 L275 -60 L292 -40 L330 -330', 'd1': 'M10 14 L80 20 L130 8 L190 34 L220 28 L250 96 L330 112'}
def graph(k): c = '#e8323c' if k[0] == 'u' else '#2468e8'; return f'<svg class="gr" width="420" height="150" viewBox="0 -14 340 134"><path d="{GR[k]}" pathLength="1" fill="none" stroke="{c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg>'
FONT = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
C = open(os.path.join(VID, 'chagoki.svg')).read().replace('width="240" height="240"', 'width="190" height="190"')
cta = '댓글에 <b>차곡</b> 남겨 주세요' if VER == 'rl' else '차곡이가 궁금하면<br><b>구독 · 좋아요</b>'
rows = ''; prev = None
for i, m in enumerate(M):
    first = m['w'] != prev; prev = m['w']; h = f'<em>{m["h"]}</em>' if m.get('h') else ''
    if m['w'] == 'x': rows += f'<div class="m x {"f" if first else ""}" data-i="{i}">{"<i class=av></i>" if first else "<i class=sp></i>"}<div>{"<span>증권앱</span>" if first else ""}<p><b>{m["s"]}{graph(m["g"]) if m.get("g") else ""}</b><u>{h}</u></p></div></div>'
    else: rows += f'<div class="m me {"f" if first else ""}" data-i="{i}"><p><u><q>1</q>{h}</u><b>{m["s"]}</b></p></div>'
AV = '<svg viewBox="0 0 96 96"><rect width="96" height="96" rx="36" fill="#2f6bff"/><path d="M16 66 L34 52 L48 60 L80 26" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="44" r="7" fill="#fff"/><circle cx="62" cy="44" r="7" fill="#fff"/><path d="M36 66 q12 9 24 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
rows = rows.replace('<i class=av></i>', f'<i class="av">{AV}</i>')
html = '''<html><head><meta charset="utf-8"><style>
@font-face{font-family:P;src:url(file://F/Pretendard-Medium.woff2);font-weight:500}@font-face{font-family:P;src:url(file://F/Pretendard-SemiBold.woff2);font-weight:600}@font-face{font-family:P;src:url(file://F/Pretendard-Black.woff2);font-weight:900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden}
#v{position:relative;width:1080px;height:1920px;background:linear-gradient(#0f1424,#1b2036 60%,#11141f);font-family:P,'Noto Color Emoji',sans-serif;color:#fff;overflow:hidden}
.chip{position:absolute;left:50%;top:62px;transform:translateX(-50%);background:#e8423a;border-radius:40px;font-size:42px;font-weight:900;padding:8px 32px;letter-spacing:-1px}.gr{display:block;overflow:visible;margin:10px 0 4px}.cr{position:absolute;top:1822px;width:100%;text-align:center;font-size:32px;font-weight:600;color:#9aa3bb}.cr b{color:#ff5a50;font-weight:900;letter-spacing:1px;margin-right:10px}
h1{position:absolute;top:146px;width:100%;text-align:center;font-size:92px;font-weight:900;letter-spacing:-4px;line-height:1.18}h1 b{color:#ffd83d}
.ph{position:absolute;left:44px;right:44px;top:400px;height:1130px;border-radius:52px;background:#2a3350;overflow:hidden;box-shadow:0 30px 90px #0009}
.bar{height:104px;background:#232b45;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:600;gap:22px;position:relative;z-index:3}.bar s{width:22px;height:22px;border-left:5px solid #dfe4f2;border-bottom:5px solid #dfe4f2;transform:rotate(45deg)}
.ms{position:absolute;left:30px;right:30px;top:104px;bottom:122px;overflow:hidden}#in{position:absolute;left:0;right:0;top:0}
.m{display:flex;gap:18px;padding-top:10px;opacity:0}.m.f{padding-top:26px}.m.me{justify-content:flex-end}
.av,.sp{width:96px;flex:none}.av{height:96px}.av svg{width:96px;height:96px}
.m span{display:block;font-size:32px;color:#c6cde0;margin-bottom:8px;font-weight:500}.m p{display:flex;align-items:flex-end;gap:12px}
.m p b{font-size:54px;font-weight:500;letter-spacing:-1.5px;line-height:1.3;background:#f3f4f7;color:#15171d;padding:16px 28px;border-radius:30px;white-space:normal;max-width:660px;word-break:keep-all}.m.me p b{background:#ffe14a}
.m u{text-decoration:none;font-size:27px;color:#a5aec6;font-weight:500;line-height:1.25;white-space:nowrap;padding-bottom:4px}.m em{font-style:normal;display:block}.me u{text-align:right}.m q{quotes:none;display:block;color:#ffe14a;font-weight:600}
.inp{position:absolute;left:0;right:0;bottom:0;height:122px;background:#f7f8fa;display:flex;align-items:center;padding:0 26px;gap:20px}.inp div{flex:1;height:82px;border-radius:41px;background:#e9ebf0;color:#15171d;font-size:46px;font-weight:500;line-height:82px;padding:0 32px;letter-spacing:-1px;white-space:nowrap}
.inp i{display:inline-block;width:4px;height:48px;background:#3b6cff;vertical-align:-9px;margin-left:3px}.inp s{width:82px;height:82px;border-radius:50%;display:flex;align-items:center;justify-content:center}
#ch .blink{transform-box:fill-box;transform-origin:center}#ch{position:absolute;left:150px;top:1552px}#cta{position:absolute;left:360px;top:1578px;font-size:62px;line-height:1.25;font-weight:900;letter-spacing:-2px;opacity:0}#cta b{color:#ffd83d}
</style></head><body><div id="v"><div class="chip">차곡이는?</div><h1><b>증권앱</b>이<br>말을 한다면</h1><div class="cr">웃자고 만든 가상 대화 · 설명용</div>
<div class="ph"><div class="bar"><s></s>증권앱</div><div class="ms" id="ms"><div id="in">ROWS</div></div><div class="inp"><div id="ty"></div><s id="sd"><svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 34V8M8 19 20 7l12 12" fill="none" stroke="#15171d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></s></div></div>
<div id="ch">CHAR</div><div id="cta">CTA</div></div><script>
const M=MJ,END=EJ,BACK=BJ,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),3),$=s=>document.querySelector(s),R=[...document.querySelectorAll('.m')];
const CHO=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
function steps(s){let o=[''],p='';for(const c of s){const k=c.charCodeAt(0)-0xac00;if(k>=0&&k<11172){o.push(p+CHO[k/588|0]);if(k%28)o.push(p+String.fromCharCode(0xac00+k-k%28))}p+=c;o.push(p)}return o}
function typed(t){for(const m of M)if(m.typ&&t>=m.typ[0][0]&&t<m.t){let s='';for(const [a,b,x,k] of m.typ){if(t<a)break;const q=cl((t-a)/(b-a));
  if(k===1){const o=steps(x);s=o[Math.round(q*(o.length-1))]}
  else if(k<0)s=x.slice(0,x.length+Math.round(q*k));
  else{const base='나도 ',o=steps(x.slice(base.length));s=base+o[Math.round(q*(o.length-1))]}}return s}return ''}
window.render=t=>{const H=$('#ms').clientHeight;let y=0;
 R.forEach((e,i)=>{const k=M[i].t<0?1:(t-M[i].t)/.2;e.style.opacity=cl(k*2);e.style.transform=`translateY(${(1-eo(k))*26}px)`;const gp=e.querySelector('.gr path');if(gp)gp.setAttribute('stroke-dashoffset',1-cl((t-M[i].t-.1)/.55));if(k>0)y+=(Math.max(0,e.offsetTop+e.offsetHeight+24-H)-y)*eo(k);
  const q=e.querySelector('q');if(q){const nx=M.slice(i+1).find(m=>m.w==='x');q.style.visibility=nx&&t>Math.min(nx.t-.45,M[i].t+.9)?'hidden':'visible'}});
 $('#in').style.transform=`translateY(${-y}px)`;let sh=0;for(const m of M)if(m.g||/!!!/.test(m.s)){const a=(t-m.t)/.35;if(a>0&&a<1)sh=(1-a)*(m.g==='u3'?22:11)}$('.ph').style.transform=`translate(${Math.sin(t*90)*sh}px,${Math.cos(t*77)*sh*.6}px)`;const s=typed(t);$('#ty').innerHTML=s.replace(/ /g,'&nbsp;')+(s?'':'\u200b')+(t%1<.6||s?'<i></i>':'');$('#sd').style.background=s?'#ffe14a':'#dfe2e9';
 const L=M[M.length-1].t,z=(t-L)/.35;$('#cta').style.opacity=cl((t-L-.7)/.25);
 const j=z>0&&z<2?Math.abs(Math.sin(z*Math.PI))*34:0;const w=eo((t-BACK)/.4),hp=t>BACK?Math.abs(Math.sin((t-BACK)*6))*22:0;$('#ch').style.transformOrigin='50% 100%';$('#ch').style.transform=`translate(${w*(t>L+.5?0:300)*(1-eo((t-L-.4)/.3))}px,${Math.sin(t*3)*5-j-hp}px) rotate(${Math.sin(t*2)*2}deg) scale(${1+w*.22})`;
 const b=$('#ch .blink');if(b){const p=t%2.9;b.style.transform=p>2.7&&p<2.85?'scaleY(.1)':'none'}};render(0)</script></body></html>'''
html = html.replace('file://F/', f'file://{FONT}/').replace('ROWS', rows).replace('CHAR', C).replace('CTA</div>', cta + '</div>').replace('MJ', json.dumps(M, ensure_ascii=False)).replace('EJ', str(END)).replace('BJ', str(BACK))
PG = WORK + '/page.html'; open(PG, 'w').write(html); env = dict(os.environ, NODE_PATH=os.path.join(VID, 'node_modules')); SH = os.path.join(HERE, 'sshot.cjs')
if os.environ.get('CHECK'): subprocess.check_call(['rm', '-rf', WORK + '/k']); subprocess.check_call(['node', SH, PG, WORK + '/k', '0', os.environ['CHECK']], env=env); raise SystemExit
FR = WORK + '/fr'
if not os.environ.get('NOFILM'): subprocess.check_call(['rm', '-rf', FR]); subprocess.check_call(['node', SH, PG, FR, str(END)], stdin=subprocess.DEVNULL, env=env)
N = int(SR * END); mus = np.zeros(N); sfx = np.zeros(N); rng = np.random.default_rng(3)
def add(b, s, t, g=1.0):
    i = int(t * SR); j = min(N, i + len(s))
    if 0 <= i < N: b[i:j] += s[:j - i] * g
def pno(f, d): x = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * x) * a * np.exp(-x * (1.1 + h * .7)) for h, a in ((1, 1), (2, .35), (3, .12))) * np.minimum(1, x / .008)
def ton(f, d, dec): x = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * x) * np.minimum(1, x / .003) * np.exp(-x / dec)
# 통통 튀는 반주 — '올랐습니다' 에서 뚝 끊기고, '옆집 차곡이' 에서 다시 산다
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
def groove(a, b, g):
    ch = [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]]; q = 60 / 118 / 2; k = 0; t = a
    while t < b - .03:
        c = ch[(k // 8) % 4]
        if k % 8 in (0, 3, 6): add(mus, ton(nt(c[0] - 24), .3, .12), t, 1.1 * g)
        if k % 2 or k % 8 == 4: add(mus, ton(nt(c[k % 3] + 12), .2, .05), t, .6 * g)
        t += q; k += 1
import sys; sys.path.insert(0, HERE + '/music'); from bed import bed, duck
tt = lambda w: next(m['t'] for m in M if m['s'].startswith(w))
BG = bed('happy', END, [(0, STOP, 1, '테이프'), (tt('더 올랐'), tt('떨어졌'), 1.15, '테이프'), (tt('하루에'), END, 1.1, '페이드')])   # 12/25 형님: 경쾌한 음악
def sweep(a, b, d, dec): n = int(d * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x / dec)
for m in M:
    if m['s'].startswith('......') and len(m['s']) < 8: add(sfx, sweep(120, 42, .7, .3), m['t'], 2.2)
    if m.get('g', ' ')[0] == 'u': [add(sfx, ton(nt(72 + 4 * n + (4 if m['g'] != 'u1' else 0)), .3, .09), m['t'] + .1 + n * .08, .7) for n in range(3 if m['g'] == 'u1' else 5)]
    if m.get('g') == 'd1': add(sfx, sweep(700, 90, .9, .6), m['t'] + .1, 1.0)
voc = np.zeros(N)
for m in M:
    if m.get('v'): x = VO[m['v']]; add(voc, x / max(.05, np.sqrt(np.mean(x ** 2))) * .13, m['t'] + .03)
def click(t, g): n = int(.018 * SR); add(sfx, rng.normal(0, 1, n) * np.exp(-np.arange(n) / 120) * .5 + ton(1900, .018, .004) * .5, t, g)
for m in M:
    if m['t'] < 0: continue
    if m['w'] == 'x': add(sfx, ton(880, .25, .06), m['t'], .8); add(sfx, ton(1318, .35, .09), m['t'] + .07, .7)
    else: add(sfx, ton(620, .1, .025), m['t'], .7)
    for a, b, x, k in m.get('typ', []):
        q = a
        while q < b: click(q, .28 if k > 0 else .2); q += .085 + rng.random() * .05 if k > 0 else .08
dk = 1 - .45 * np.minimum(1, np.convolve(np.abs(voc), np.ones(4410) / 4410, 'same') / .04); BG = BG[:, :N]; mix = np.tanh(BG * .5 * duck(voc) + sfx * .2 + voc * 1.7); mix = mix / np.max(np.abs(mix)) * .92
w = wave.open(WORK + '/a.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype('<i2').tobytes()); w.close()
MP4 = os.path.join(OUT, f'chagok_{"reel_" if VER == "rl" else ""}{EP}.mp4')
subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-framerate', '30', '-i', FR + '/%05d.jpg', '-i', WORK + '/a.wav', '-vf', 'scale=out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-g', '30', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', MP4]); print('완성', MP4)
