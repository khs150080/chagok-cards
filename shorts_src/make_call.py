# 진짜 폰 대화처럼 보이는 콩트 (목소리 없음 · 타자 치기 · 지우기 · 읽음 표시) — 12/24 형님 "대화가 너무 로봇같다"
# 사용: [VER=rl] [CHECK=1,2,3] [OUTDIR=..] python3 make_talk.py
import os, json, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); VID = os.path.join(HERE, '..', 'video'); VER = os.environ.get('VER', 'yt')
EP = os.environ.get('EP', 'a08'); WORK = os.path.join(HERE, 'work_call_' + VER); OUT = os.environ.get('OUTDIR', WORK); os.makedirs(WORK, exist_ok=True); os.makedirs(OUT, exist_ok=True)
# who: x 증권앱(목소리 n) / m 나 · 시각은 목소리 길이로 자동으로 맞춘다
AN = os.path.join(HERE, 'anim'); SR = 44100
# 전화 상담(ARS) 콩트 — 여자 목소리 = 안내 음성. SC 만 바꾸면 다른 편
SC = [('x','손절 상담센터입니다','cs1','오후 2:59'),('x','지금 파시려면 1번','cs2',''),('x','후회하시려면 2번을 눌러 주세요','cs3',''),('m','1','',''),
 ('x','1번을 누르셨습니다.<br>2번은 자동으로 접수됩니다','cs4','오후 3:00'),('x','방금 파신 주식이 오르고 있습니다','cs5','','u1'),('m','......','',''),('m','다시 살래요!!!','',''),
 ('x','사셨습니다. 떨어지고 있습니다','cs7','오후 3:01','d1'),('m','사람 바꿔 주세요!!!','',''),('x','상담원도 물려 있어<br>통화가 어렵습니다','cs8','오후 3:02'),('m','번 사람은 없어요??','',''),
 ('x','옆집 차곡이는 그 힘든 11월에 <mark>5,636,368원</mark> 벌었습니다','cs9','오후 3:03'),('m','뭘 했는데요??','',''),('x','94종목을 조금씩<br>알아서 사고팔았습니다','cs10',''),('m','차곡이 바꿔 주세요','',''),
 ('x','차곡이는 지금 일하는 중입니다','cs11','오후 3:04'),('x','계속 후회하시려면<br>2번을 눌러 주세요','cs12',''),('m','2','','')]
def clip(k):
    o = f'{WORK}/{k}.wav'
    subprocess.check_call(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'{AN}/voice/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.27','-ar',str(SR),'-ac','1',o])
    w = wave.open(o); return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
VO = {x[2]: clip(x[2]) for x in SC if x[2]}
M = []; t = -.05   # 첫 순간부터 안내 음성이 나온다
for i, x in enumerate(SC):
    d = dict(w=x[0], s=x[1], h=x[3])
    if x[0] == 'm':
        slow = x[1].startswith('.'); d['t'] = round(t + (.62 if slow else .5), 3); d['typ'] = [(round(t + .05, 3), round(d['t'] - .06, 3), x[1], 1)]; t = d['t'] + (.42 if slow else .3)
    else:
        d['t'] = round(t, 3) if t > 0 else -.3; d['v'] = x[2]; d['len'] = len(VO[x[2]]) / SR; t = max(0, d['t']) + d['len'] + (.12 if len(x) < 5 else .3)
        if len(x) > 4: d['g'] = x[4]
    M.append(d)
STOP = next(m['t'] for m in M if m.get('g') == 'u1'); BACK = next(m['t'] for m in M if m['s'].startswith('옆집')); END = round(M[-1]['t'] + 2.3, 2); print('길이', END, [(m['t'], m['s'][:6]) for m in M])
GR = {'u1': 'M10 92 L70 84 L120 96 L190 70 L250 76 L330 34', 'u2': 'M10 100 L90 92 L150 98 L210 60 L260 66 L330 12', 'u3': 'M10 108 L150 104 L200 96 L240 60 L262 70 L275 -60 L292 -40 L330 -330', 'd1': 'M10 14 L80 20 L130 8 L190 34 L220 28 L250 96 L330 112'}
def graph(k): c = '#e8323c' if k[0] == 'u' else '#2468e8'; return f'<svg class="gr" width="420" height="150" viewBox="0 -14 340 134"><path d="{GR[k]}" pathLength="1" fill="none" stroke="{c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg>'
FONT = os.path.join(VID, 'node_modules/pretendard/dist/web/static/woff2')
C = open(os.path.join(VID, 'charC.svg')).read().replace('width="240" height="240"', 'width="190" height="190"')
cta = '댓글에 <b>차곡</b> 남겨 주세요' if VER == 'rl' else '차곡이가 궁금하면<br><b>구독 · 좋아요</b>'
rows = ''; prev = None
for i, m in enumerate(M):
    first = m['w'] != prev; prev = m['w']; h = f'<em>{m["h"]}</em>' if m.get('h') else ''
    if m['w'] == 'x': rows += f'<div class="m x {"f" if first else ""}" data-i="{i}">{"<i class=av></i>" if first else "<i class=sp></i>"}<div>{"<span>안내 음성</span>" if first else ""}<p><b>{m["s"]}{graph(m["g"]) if m.get("g") else ""}</b><u>{h}</u></p></div></div>'
    else: rows += f'<div class="m me {"f" if first else ""}" data-i="{i}"><p><u><q>1</q>{h}</u><b>{m["s"]}</b></p></div>'
AV = '<svg viewBox="0 0 96 96"><rect width="96" height="96" rx="36" fill="#7a5cff"/><path d="M22 52 V44 a26 26 0 0 1 52 0 V52" fill="none" stroke="#fff" stroke-width="7"/><rect x="14" y="48" width="15" height="24" rx="7" fill="#fff"/><rect x="67" y="48" width="15" height="24" rx="7" fill="#fff"/><circle cx="40" cy="52" r="4" fill="#fff"/><circle cx="56" cy="52" r="4" fill="#fff"/><path d="M40 63 q8 7 16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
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
#c2{position:absolute;left:24px;right:24px;top:118px;z-index:4;background:#fff;color:#333a4d;border-radius:24px;padding:18px 28px;font-size:36px;line-height:1.4;font-weight:600;letter-spacing:-1px;opacity:0;box-shadow:0 8px 24px #0006}#c2 b{color:#e8323c}mark{background:none;color:#e8323c;font-weight:700}.inp{background:#1d2439!important;justify-content:center;gap:120px!important}.inp .cb{width:92px;height:92px;border-radius:50%;background:#39425f;display:flex;align-items:center;justify-content:center;font-size:44px;font-style:normal;margin:0;vertical-align:0}.inp .end{background:#f0384a}
#ov{position:absolute;inset:104px 0 122px;background:linear-gradient(#2a3350,#1f2740);z-index:3}.hd{position:absolute;left:50%;top:44px;width:210px;height:210px;margin-left:-105px}.hd svg{position:absolute;inset:0;width:210px;height:210px}.hd i{position:absolute;inset:0;border-radius:80px;border:6px solid #7a5cff}
.k{position:absolute;left:54px;right:54px;height:240px;border-radius:44px;background:#3a4568;display:flex;align-items:center;padding:0 44px;gap:44px}.k b{width:150px;height:150px;border-radius:50%;background:#ffffff1f;font-size:104px;font-weight:900;display:flex;align-items:center;justify-content:center}.k span{font-size:94px;font-weight:900;letter-spacing:-4px}.k em{position:absolute;right:26px;top:-34px;font-style:normal;font-size:50px;font-weight:900;background:#ffe14a;color:#15171d;border-radius:26px;padding:8px 26px;opacity:0;letter-spacing:-2px}#k1{top:306px}#k2{top:592px}#fg{position:absolute;left:640px;top:420px}.m q{display:none!important}.rec{width:26px;height:26px;border-radius:50%;background:#35d07f}#clk{margin-left:auto;font-style:normal;color:#93a0c4}.m p b{max-width:740px}#ch .blink{transform-box:fill-box;transform-origin:center}#ch{position:absolute;left:150px;top:1552px}#cta{position:absolute;left:360px;top:1578px;font-size:62px;line-height:1.25;font-weight:900;letter-spacing:-2px;opacity:0}#cta b{color:#ffd83d}
</style></head><body><div id="v"><div class="chip">차곡이는?</div><h1>팔면 꼭 오르는 사람의<br><b>손절 상담센터</b></h1><div class="cr">웃자고 만든 가상 대화 · 설명용</div>
<div class="ph"><div class="bar"><i class="rec"></i>손절 상담센터<em id="clk">00:00</em></div><div id="c2">📌 <b>실제 기록</b> · 11월 계좌 6개 합계 (미국 포함)<br>판 주식에서 번 돈 · 미국은 12/25 환율<br>못 판 주식은 빠져 있어요 · 과거 결과</div><div id="ov"><div class="hd"><i id="r1"></i><i id="r2"></i>AVBIG</div><div class="k" id="k1"><b>1</b><span>지금 판다</span><em>접수 ✓</em></div><div class="k" id="k2"><b>2</b><span>후회한다</span><em>자동 접수 ✓</em></div><svg id="fg" width="190" height="190" viewBox="0 0 100 100"><path d="M38 92 V52 L26 60 Q18 62 20 54 L36 36 V14 Q36 6 43 6 Q50 6 50 14 V34 L74 40 Q84 43 82 54 L76 92Z" fill="#ffd9b8" stroke="#15171d" stroke-width="4" stroke-linejoin="round"/></svg></div><div class="ms" id="ms"><div id="in">ROWS</div></div><div class="inp"><div id="ty" style="display:none"></div><s id="sd" style="display:none"></s><i class="cb">🔇</i><i class="cb end"><svg width="62" height="62" viewBox="0 0 24 24"><path d="M3 14.5 C2 11 6.500 8.500 12 8.500 S22 11 21 14.500 L20.500 16 Q20 17 18.800 16.600 L16.300 15.800 Q15.300 15.400 15.300 14.300 V12.900 Q12 11.900 8.700 12.900 V14.300 Q8.700 15.400 7.700 15.800 L5.200 16.600 Q4 17 3.500 16Z" fill="#fff"/></svg></i><i class="cb">🔊</i></div></div>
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
 const cs=Math.floor(t);$('#clk').textContent='00:'+String(cs).padStart(2,'0');$('#c2').style.opacity=cl((t-BACK)/.25)*(1-cl((t-M[M.length-2].t+.3)/.2));const T=i=>Math.max(0,M[i].t),pr=M[3].t,e2=T(M.length-1),b2=T(M.length-2),bk=eo((t-b2+.15)/.3),ov=eo((t-T(5)+.28)/.3)*(1-bk),re=t>b2-.3;$('#ov').style.transform=`translateY(${-ov*110}%)`;
 const pu=t%1.1/1.1;[['#r1',pu],['#r2',(pu+.5)%1]].forEach(([q,a])=>{$(q).style.transform=`scale(${1+a*.55})`;$(q).style.opacity=1-a});
 const say=(a,b)=>t>=a&&t<b?1:0,h1=say(T(1),T(2)),h2=say(T(2),pr-.25)||say(b2+.3,e2-.2),on=t>pr&&!re,a4=(t>T(4)+1.05&&!re)||t>e2;
 $('#k1').style.background=on?'#e8323c':h1||t<T(1)&&!re?'#5a68a0':'#3a4568';$('#k2').style.background=a4?'#2468e8':h2?'#5a68a0':'#3a4568';
 $('#k1').style.transform=`scale(${1+h1*.035*Math.abs(Math.sin((t-T(1))*7))-(t>pr&&t<pr+.16?.06:0)})`;$('#k2').style.transform=`scale(${1+h2*.035*Math.abs(Math.sin((t-T(2))*7))+(a4?.07*Math.max(0,1-(t-T(4)-1.05)/.25):0)}) rotate(${a4?Math.sin(t*70)*Math.max(0,1-(t-T(4)-1.05)/.35)*2.5:0}deg)`;
 const st=(q,z)=>{const e=$(q+' em');e.style.opacity=t>z&&!re?1:0;e.style.transform=`rotate(5deg) scale(${1+1.4*(1-eo((t-z)/.22))})`};st('#k1',T(4)+.25);st('#k2',T(4)+1.05);
 const ap=eo((t-pr+.55)/.42),aq=eo((t-e2+.5)/.4),fq=re?`translate(${(1-aq)*260}px,${286+(1-aq)*200+(t>e2&&t<e2+.16?14:0)}px)`:'';$('#fg').style.opacity=re?cl((t-e2+.5)/.15):cl((t-pr+.55)/.15)*(1-cl((t-pr-.5)/.2));$('#fg').style.transform=re?fq:`translate(${(1-ap)*260}px,${(1-ap)*430+(t>pr&&t<pr+.16?14:0)+(t>pr+.5?eo((t-pr-.5)/.4)*700:0)}px)`;
 const b=$('#ch .blink');if(b){const p=t%2.9;b.style.transform=p>2.7&&p<2.85?'scaleY(.1)':'none'}};render(0)</script></body></html>'''
html = html.replace('AVBIG', AV).replace('file://F/', f'file://{FONT}/').replace('ROWS', rows).replace('CHAR', C).replace('CTA</div>', cta + '</div>').replace('MJ', json.dumps(M, ensure_ascii=False)).replace('EJ', str(END)).replace('BJ', str(BACK))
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
BG = bed('funky', END, [(0, STOP, 1, '테이프'), (tt('다시 살'), tt('사셨'), 1.15, '테이프'), (tt('상담원도'), tt('번 사람'), 1, '컷'), (BACK, END, 1.1, '페이드')])
def sweep(a, b, d, dec): n = int(d * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x / dec)
for m in M:
    if m['s'].startswith('......') and len(m['s']) < 8: add(sfx, sweep(120, 42, .7, .3), m['t'], 2.2)
    if m.get('g', ' ')[0] == 'u': [add(sfx, ton(nt(72 + 4 * n + (4 if m['g'] != 'u1' else 0)), .3, .09), m['t'] + .1 + n * .08, .7) for n in range(3 if m['g'] == 'u1' else 5)]
    if m.get('g') == 'd1': add(sfx, sweep(700, 90, .9, .6), m['t'] + .1, 1.0)
voc = np.zeros(N)
for k in (3, len(M) - 1): add(sfx, ton(1209 if k == 3 else 1336, .22, .5), M[k]['t'], 1.5); add(sfx, ton(697, .22, .5), M[k]['t'], 1.5)   # 전화 버튼음
add(sfx, sweep(200, 55, .5, .16), M[4]['t'] + 1.05, 2.4)
for m in M:
    if m.get('v'): x = VO[m['v']]; add(voc, x / max(.05, np.sqrt(np.mean(x ** 2))) * .13, max(0, m['t']) + .03)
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
