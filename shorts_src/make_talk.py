# 진짜 폰 대화처럼 보이는 콩트 (목소리 없음 · 타자 치기 · 지우기 · 읽음 표시) — 12/24 형님 "대화가 너무 로봇같다"
# 사용: [VER=rl] [CHECK=1,2,3] [OUTDIR=..] python3 make_talk.py
import os, json, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(HERE, '..', 'video'); VER = os.environ.get('VER', 'yt')
EP = 'v09'; WORK = os.path.join(HERE, 'work_talk_' + VER); OUT = os.environ.get('OUTDIR', WORK); os.makedirs(WORK, exist_ok=True); os.makedirs(OUT, exist_ok=True)
# who: x 상대 / m 나 · t 뜨는 시각 · typ: 입력칸에 치는 과정 [(시작, 끝, 글, '친다'|'지운다')]
M = [
 dict(w='x', t=0.0, s='자?', h='오전 2:07'),
 dict(w='m', t=1.75, s='어 아직', typ=[(1.0, 1.55, '어 아직', 1)]),
 dict(w='m', t=2.95, s='웬일이야', h='오전 2:07', typ=[(2.1, 2.8, '웬일이야', 1)]),
 dict(w='x', t=4.2, s='그냥..'),
 dict(w='x', t=5.2, s='잠이 안 와서', h='오전 2:08'),
 dict(w='m', t=6.9, s='무슨 일 있어?', h='오전 2:08', typ=[(5.9, 6.7, '무슨 일 있어?', 1)]),
 dict(w='x', t=8.2, s='요즘 자꾸 생각나서 ㅠ', h='오전 2:09'),
 dict(w='m', t=12.0, s='나도 가끔 ㅎ', h='오전 2:09', typ=[(9.0, 10.0, '나도 보고싶었어', 1), (10.6, 11.0, '나도 보고싶었어', -5), (11.1, 11.8, '나도 가끔 ㅎ', 2)]),
 dict(w='x', t=13.2, s='나 할 말 있는데', h='오전 2:10'),
 dict(w='m', t=14.5, s='어 해 괜찮아', h='오전 2:10', typ=[(13.75, 14.35, '어 해 괜찮아', 1)]),
 dict(w='x', t=16.6, s='니가 그때 사라던 주식'),
 dict(w='x', t=17.7, s='그거 언제 팔아?'),
 dict(w='x', t=18.9, s='나 아직도 -42%야 ㅠ', h='오전 2:11'),
 dict(w='m', t=21.6, s='나 방금 잠들었어', h='오전 2:11', typ=[(20.5, 21.35, '나 방금 잠들었어', 1)]),
]
STOP = 16.55; END = 24.0
FONT = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
C = open(os.path.join(VID, 'chagoki.svg')).read().replace('width="240" height="240"', 'width="190" height="190"')
cta = '댓글에 <b>차곡</b> 남겨 주세요' if VER == 'rl' else '웃겼으면 <b>구독</b> · 좋아요'
rows = ''; prev = None
for i, m in enumerate(M):
    first = m['w'] != prev; prev = m['w']; h = f'<em>{m["h"]}</em>' if m.get('h') else ''
    if m['w'] == 'x': rows += f'<div class="m x {"f" if first else ""}" data-i="{i}">{"<i class=av></i>" if first else "<i class=sp></i>"}<div>{"<span>전 여친</span>" if first else ""}<p><b>{m["s"]}</b><u>{h}</u></p></div></div>'
    else: rows += f'<div class="m me {"f" if first else ""}" data-i="{i}"><p><u><q>1</q>{h}</u><b>{m["s"]}</b></p></div>'
AV = '<svg viewBox="0 0 96 96"><rect width="96" height="96" rx="36" fill="#e7a6b4"/><circle cx="48" cy="42" r="26" fill="#4a3034"/><rect x="22" y="42" width="52" height="38" rx="16" fill="#4a3034"/><path d="M14 96c2-20 16-27 34-27s32 7 34 27z" fill="#fff4ec"/><circle cx="48" cy="46" r="18" fill="#ffd9c4"/><path d="M29 44c2-16 36-18 38 0-8-2-14-6-18-11-4 6-11 10-20 11z" fill="#4a3034"/></svg>'
rows = rows.replace('<i class=av></i>', f'<i class="av">{AV}</i>')
html = '''<html><head><meta charset="utf-8"><style>
@font-face{font-family:P;src:url(file://F/Pretendard-Medium.woff2);font-weight:500}@font-face{font-family:P;src:url(file://F/Pretendard-SemiBold.woff2);font-weight:600}@font-face{font-family:P;src:url(file://F/Pretendard-Black.woff2);font-weight:900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden}
#v{position:relative;width:1080px;height:1920px;background:linear-gradient(#0f1424,#1b2036 60%,#11141f);font-family:P,'Noto Color Emoji',sans-serif;color:#fff;overflow:hidden}
.cr{position:absolute;top:92px;width:100%;text-align:center;font-size:32px;font-weight:600;color:#9aa3bb}.cr b{color:#ff5a50;font-weight:900;letter-spacing:1px;margin-right:10px}
h1{position:absolute;top:146px;width:100%;text-align:center;font-size:92px;font-weight:900;letter-spacing:-4px;line-height:1.18}h1 b{color:#ffd83d}
.ph{position:absolute;left:44px;right:44px;top:400px;height:1130px;border-radius:52px;background:#2a3350;overflow:hidden;box-shadow:0 30px 90px #0009}
.bar{height:104px;background:#232b45;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:600;gap:22px;position:relative;z-index:3}.bar s{width:22px;height:22px;border-left:5px solid #dfe4f2;border-bottom:5px solid #dfe4f2;transform:rotate(45deg)}
.ms{position:absolute;left:30px;right:30px;top:104px;bottom:122px;overflow:hidden}#in{position:absolute;left:0;right:0;top:0}
.m{display:flex;gap:18px;padding-top:10px;opacity:0}.m.f{padding-top:26px}.m.me{justify-content:flex-end}
.av,.sp{width:96px;flex:none}.av{height:96px}.av svg{width:96px;height:96px}
.m span{display:block;font-size:32px;color:#c6cde0;margin-bottom:8px;font-weight:500}.m p{display:flex;align-items:flex-end;gap:12px}
.m p b{font-size:54px;font-weight:500;letter-spacing:-1.5px;line-height:1.3;background:#f3f4f7;color:#15171d;padding:16px 28px;border-radius:30px;white-space:nowrap}.m.me p b{background:#ffe14a}
.m u{text-decoration:none;font-size:27px;color:#a5aec6;font-weight:500;line-height:1.25;white-space:nowrap;padding-bottom:4px}.m em{font-style:normal;display:block}.me u{text-align:right}.m q{quotes:none;display:block;color:#ffe14a;font-weight:600}
.inp{position:absolute;left:0;right:0;bottom:0;height:122px;background:#f7f8fa;display:flex;align-items:center;padding:0 26px;gap:20px}.inp div{flex:1;height:82px;border-radius:41px;background:#e9ebf0;color:#15171d;font-size:46px;font-weight:500;line-height:82px;padding:0 32px;letter-spacing:-1px;white-space:nowrap}
.inp i{display:inline-block;width:4px;height:48px;background:#3b6cff;vertical-align:-9px;margin-left:3px}.inp s{width:82px;height:82px;border-radius:50%;display:flex;align-items:center;justify-content:center}
#ch{position:absolute;left:150px;top:1552px}#cta{position:absolute;left:350px;top:1612px;font-size:54px;font-weight:900;letter-spacing:-2px;opacity:0}#cta b{color:#ffd83d}
</style></head><body><div id="v"><div class="cr"><b>CHAGOK</b>홍보 · 웃자고 만든 가상 대화</div><h1>새벽 2시, <b>전 여친</b>한테<br>카톡이 왔다</h1>
<div class="ph"><div class="bar"><s></s>전 여친</div><div class="ms" id="ms"><div id="in">ROWS</div></div><div class="inp"><div id="ty"></div><s id="sd"><svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 34V8M8 19 20 7l12 12" fill="none" stroke="#15171d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></s></div></div>
<div id="ch">CHAR</div><div id="cta">CTA</div></div><script>
const M=MJ,END=EJ,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),3),$=s=>document.querySelector(s),R=[...document.querySelectorAll('.m')];
const CHO=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
function steps(s){let o=[''],p='';for(const c of s){const k=c.charCodeAt(0)-0xac00;if(k>=0&&k<11172){o.push(p+CHO[k/588|0]);if(k%28)o.push(p+String.fromCharCode(0xac00+k-k%28))}p+=c;o.push(p)}return o}
function typed(t){for(const m of M)if(m.typ&&t>=m.typ[0][0]&&t<m.t){let s='';for(const [a,b,x,k] of m.typ){if(t<a)break;const q=cl((t-a)/(b-a));
  if(k===1){const o=steps(x);s=o[Math.round(q*(o.length-1))]}
  else if(k<0)s=x.slice(0,x.length+Math.round(q*k));
  else{const base='나도 ',o=steps(x.slice(base.length));s=base+o[Math.round(q*(o.length-1))]}}return s}return ''}
window.render=t=>{const H=$('#ms').clientHeight;let y=0;
 R.forEach((e,i)=>{const k=i===0?1:(t-M[i].t)/.2;e.style.opacity=cl(k*2);e.style.transform=`translateY(${(1-eo(k))*26}px)`;if(k>0)y+=(Math.max(0,e.offsetTop+e.offsetHeight+24-H)-y)*eo(k);
  const q=e.querySelector('q');if(q){const nx=M.slice(i+1).find(m=>m.w==='x');q.style.visibility=nx&&t>Math.min(nx.t-.45,M[i].t+.9)?'hidden':'visible'}});
 $('#in').style.transform=`translateY(${-y}px)`;const s=typed(t);$('#ty').innerHTML=s.replace(/ /g,'&nbsp;')+(s?'':'\u200b')+(t%1<.6||s?'<i></i>':'');$('#sd').style.background=s?'#ffe14a':'#dfe2e9';
 const L=M[M.length-1].t,z=(t-L)/.35;$('#cta').style.opacity=cl((t-L-.7)/.25);
 const j=z>0&&z<2?Math.abs(Math.sin(z*Math.PI))*34:0;$('#ch').style.transform=`translateY(${Math.sin(t*3)*5-j}px) rotate(${Math.sin(t*2)*2}deg)`;
 const b=$('#ch .blink');if(b){const p=t%2.9;b.style.transform=p>2.7&&p<2.85?'scaleY(.1)':'none'}};render(0)</script></body></html>'''
html = html.replace('file://F/', f'file://{FONT}/').replace('ROWS', rows).replace('CHAR', C).replace('CTA</div>', cta + '</div>').replace('MJ', json.dumps(M, ensure_ascii=False)).replace('EJ', str(END))
PG = WORK + '/page.html'; open(PG, 'w').write(html); env = dict(os.environ, NODE_PATH=os.path.join(VID, 'node_modules')); SH = os.path.join(HERE, 'sshot.cjs')
if os.environ.get('CHECK'): subprocess.check_call(['rm', '-rf', WORK + '/k']); subprocess.check_call(['node', SH, PG, WORK + '/k', '0', os.environ['CHECK']], env=env); raise SystemExit
FR = WORK + '/fr'; subprocess.check_call(['rm', '-rf', FR]); subprocess.check_call(['node', SH, PG, FR, str(END)], stdin=subprocess.DEVNULL, env=env)
SR = 44100; N = int(SR * END); mus = np.zeros(N); sfx = np.zeros(N); rng = np.random.default_rng(3)
def add(b, s, t, g=1.0):
    i = int(t * SR); j = min(N, i + len(s))
    if 0 <= i < N: b[i:j] += s[:j - i] * g
def pno(f, d): x = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * x) * a * np.exp(-x * (1.1 + h * .7)) for h, a in ((1, 1), (2, .35), (3, .12))) * np.minimum(1, x / .008)
def ton(f, d, dec): x = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * x) * np.minimum(1, x / .003) * np.exp(-x / dec)
# 새벽 감성 피아노 — '주식' 말이 나오는 순간 뚝 끊긴다
CH = [(220, 261.6, 329.6, 493.9), (174.6, 220, 329.6, 440), (130.8, 196, 329.6, 392), (196, 246.9, 293.7, 392)]; t = 0; k = 0
while t < STOP:
    c = CH[k % 4]; add(mus, pno(c[0] / 2, 3), t, .8)
    for n, f in enumerate((c[0], c[1], c[2], c[3], c[2], c[1])): add(mus, pno(f, 2), t + n * .4, .5)
    t += 2.4; k += 1
c = int(STOP * SR); mus[c:] = 0; mus[c - 900:c] *= np.linspace(1, 0, 900)
def click(t, g): n = int(.018 * SR); add(sfx, rng.normal(0, 1, n) * np.exp(-np.arange(n) / 120) * .5 + ton(1900, .018, .004) * .5, t, g)
for m in M:
    if m['w'] == 'x': add(sfx, ton(880, .25, .06), m['t'], .8); add(sfx, ton(1318, .35, .09), m['t'] + .07, .7)
    else: add(sfx, ton(620, .1, .025), m['t'], .7)
    for a, b, x, k in m.get('typ', []):
        q = a
        while q < b: click(q, .28 if k > 0 else .2); q += .085 + rng.random() * .05 if k > 0 else .08
mix = mus / np.max(np.abs(mus)) * .42 + sfx * .4; mix = mix / np.max(np.abs(mix)) * .85
w = wave.open(WORK + '/a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
MP4 = os.path.join(OUT, f'chagok_{"reel_" if VER == "rl" else ""}{EP}.mp4')
subprocess.check_call(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-framerate', '30', '-i', FR + '/%05d.jpg', '-i', WORK + '/a.wav', '-vf', 'scale=out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-g', '30', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', MP4]); print('완성', MP4)
