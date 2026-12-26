// 새 쇼츠 공통 부품 (개미 · 동전 · 제목 · 자막 · 끝 화면)
const bold='style="font-weight:700"',talk=(t,k)=>t>=T[k]&&t<T[k]+D[k],Tn=(k,f)=>T[k]+D[k]*f;
const won=n=>(n<0?'−':'')+Math.abs(Math.round(n)).toLocaleString('en-US')+'원';
const coin=(x,y,s=1,sx=1)=>g(`translate(${x} ${y}) scale(${s*sx} ${s})`,el(0,0,40,40,'#e79a00')+el(0,-3,40,40,'#ffd54a')+el(0,-3,30,30,'#ffbf1f')+tx(0,10,'원',34,'#7a4d00'));
const phone=(x,y,s=1,o={})=>g(`translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})`,rc(-44,-84,88,168,'#14181f',16)+rc(-36,-74,72,148,o.c||'#0f2a5c',8)+ph(o.up?'M-28 40 L-12 18 L2 30 L28 -40':'M-28 -40 L-12 -12 L2 -22 L28 44','none',st(o.up?'#ff5a4e':'#5fb0ff',8)));
const ray=(x,y,r,n,c,rot=0,o=.5)=>g(`translate(${x} ${y}) rotate(${rot})`,Array.from({length:n},(_,i)=>{const a=i/n*6.283,b=a+3.1416/n;return ph(`M0 0 L${Math.cos(a)*r} ${Math.sin(a)*r} L${Math.cos(b)*r} ${Math.sin(b)*r}Z`,c)}).join(''),o);
// 개미: (x,y)=발 가운데 · face flat|sad|cry|joy|dead|shock|talk · aL,aR=손 자리
function ant(x,y,s,o={}){const t=o.t||0,f=o.face||'flat',C=o.c||'#6b4030',K=mix(C,'#000000',.35),w=o.walk||0,L=o.stretch||0,hy=-196-L;let r='';
 r+=[-1,1].map(k=>[0,1].map(i=>ph(`M${k*18} ${-60+i*6} Q${k*(44+i*16)} ${-58+i*8} ${k*(38+i*26)+Math.sin(w+i*2+k)*(w?12:0)} ${-4}`,'none',st(K,11))).join('')).join('');
 r+=el(0,-70,46,54,C)+el(0,-60,30,34,mix(C,'#ffffff',.14))+rc(-14,-128-L,28,40+L,K,14)+el(0,-124-L*.6,32,28,C);
 if(o.bib)r+=rc(-27,-98,54,46,'#fff',8)+tx(0,-62,o.bib,38,'#1b2a55');
 const arm=(p,k)=>{const q=p||[k*62,-84];return ph(`M${k*24} ${-128-L*.6} Q${lp(k*24,q[0],.5)+k*20} ${lp(-128-L*.6,q[1],.5)+8} ${q[0]} ${q[1]}`,'none',st(K,13))+el(q[0],q[1],10,10,K)};
 const hd=ph(`M-24 -50 Q-34 -104 -66 ${-108+Math.sin(t*6)*5} M24 -50 Q34 -104 66 ${-108-Math.sin(t*6)*5}`,'none',st(K,9))+el(-66,-108+Math.sin(t*6)*5,10,10,K)+el(66,-108-Math.sin(t*6)*5,10,10,K)+el(0,0,76,66,C)+el(-20,-30,26,14,'#ffffff','opacity=".16"')
  +(f==='dead'?ph('M-42 -18 l24 24 m0 -24 l-24 24 M18 -18 l24 24 m0 -24 l-24 24','none',st('#fff',8)):f==='joy'?ph('M-44 0 q14 -20 28 0 M16 0 q14 -20 28 0','none',st('#fff',8)):[-30,30].map(e=>el(e,-6,21,f==='shock'?28:24,'#fff')+el(e+(o.lx||0)*8,-4+(o.ly||0)*8,f==='shock'?7:11,f==='shock'?7:13,'#1c120d')).join('')+(f==='sad'||f==='cry'?ph('M-54 -40 L-20 -30 M54 -40 L20 -30','none',st(K,7)):''))
  +(f==='joy'?ph('M-18 24 q18 26 36 0z','#ffb3a6'):f==='talk'?el(0,32,13,5+9*Math.abs(Math.sin(t*14)),'#3a1a12'):f==='shock'?el(0,38,13,17,'#3a1a12'):f==='flat'?ph('M-12 32 h24','none',st('#2b1610',6)):ph('M-16 40 q16 -18 32 0','none',st('#2b1610',6)))
  +(f==='cry'?[-34,34].map((e,j)=>[0,1,2].map(i=>{const u=(t*1.6+i/3+j*.2)%1;return el(e+(e>0?1:-1)*u*46,14+u*110,8,12,'#7fd0ff',`opacity="${1-u*.6}"`)}).join('')).join(''):'')
  +(o.beard?ph(`M-52 26 Q-66 ${90} -26 ${150} Q0 190 26 150 Q66 90 52 26 Q30 52 0 44 Q-30 52 -52 26Z`,'#f4f6fb',st('#d3daea',4)):'')+(o.hat||'');
 r+=(o.back?arm(o.aL,-1)+arm(o.aR,1):'')+g(`translate(0 ${hy+(o.hy||0)}) rotate(${o.tilt||0})`,hd)+(o.back?'':arm(o.aL,-1)+arm(o.aR,1));
 return g(`translate(${x} ${y}) rotate(${o.rot||0} 0 -90) scale(${s*(o.sx||1)} ${s*(o.sy||1)})`,r)+(o.sh===false?'':'')}
const hdr=(a,b,c='#0f1833',z=100,f='#ffe14a')=>ph('M0 0 H1080 V400 Q540 440 0 400Z',c)+g('translate(540 104)',rc(-112,-38,224,72,'#e8423a',36)+tx(0,14,'차곡이는?',44))+tx(540,232,a,70)+tx(540,346,b,z,f);
// 자막: [[언제, 첫 줄, 둘째 줄, 둘째 줄 크기]]
function subs(t,L,notes,c='#0f1833',y=1452){let s=L[0];for(const q of L)if(t>=q[0]-.05)s=q;const k=eo((t-s[0]+.05)/.2),z=s[3]||74;
 let r=rc(0,y,1080,1920-y,c)+g(`translate(540 ${y+108+(1-k)*16})`,tx(0,0,s[1],62)+tx(0,16+z*.92,s[2],z,'#ffe14a'),t<.1?1:k);
 const n=[...notes].reverse().find(q=>t>=q[0])||notes[0];return r+n[1].map((l,i)=>tx(540,1920-190+i*44,l,31,'#c9d4f2',bold)).join('')}
function endc(t,a,c='#0f1833',y=1452){const q=spr((t-a)/.4);if(t<a)return'';return rc(0,y,1080,1920-y,c)+chagok(230,y+262,.98*q,{t,n:3,face:'joy'})+g(`translate(630 ${y+138}) scale(${q})`,VER==='rl'?tx(0,0,'모의계좌가 궁금하면',60)+tx(0,84,"댓글에 '차곡'",80,'#ffe14a'):tx(0,0,'차곡이가 궁금하면',60)+tx(0,84,'구독 · 좋아요',80,'#ffe14a'))}
const pop2=(x,y,k)=>k<=0||k>=1?'':g(`translate(${x} ${y-eo(k)*90}) scale(${spr(k*3)})`,rc(-84,-42,168,72,'#ffe14a',36)+tx(0,14,'+2%',54,'#3a2700'),1-sg(k,.8,1));
