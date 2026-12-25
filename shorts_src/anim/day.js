// 11/6 하루 돌려보기: 실제 매도 기록(T.S = [영상시각, 종목번호, 금액, 하루초]) · 종목 35칸에서 동전이 튀어나온다
const {j1,j2,j3,j4,j5,j6,S:SL,NM,GO,FIN,MAP}=T,won=n=>Math.round(n).toLocaleString('en-US'),GOLD='#ffd54a',RED='#e8423a',BLUE='#5aa7ff';
const coin=(x,y,s=1,sx=1)=>g(`translate(${x} ${y}) scale(${s*sx} ${s})`,el(0,0,40,40,'#e79a00')+el(0,-3,40,40,'#ffd54a')+el(0,-3,30,30,'#ffbf1f')+tx(0,10,'원',34,'#7a4d00'));
const flat=(x,y,o)=>g(`translate(${x} ${y})`,el(0,7,40,11,o?'#b87600':'#eda900')+rc(-40,0,80,7,o?'#b87600':'#eda900')+el(0,0,40,11,'#ffd54a')+el(0,0,29,7,'#ffc02e'));
const CW=165,CH=100,CX=i=>45+(i>=48?1.5*165:0)+(i%6)*CW+CW/2,CY=i=>476+Math.floor(i/6)*CH+CH/2;
const TOT=SL.reduce((a,s)=>a+s[2],0);
function clock(t){if(t<=MAP[0][0])return 32400;for(let i=1;i<MAP.length;i++)if(t<MAP[i][0])return lp(MAP[i-1][1],MAP[i][1],(t-MAP[i-1][0])/(MAP[i][0]-MAP[i-1][0]));return 55800}
const wid=(s,z)=>[...s].reduce((a,c)=>a+(/[가-힣]/.test(c)?.88:.62),0)*z;
function tile(i,t){const h=SL.filter(s=>s[1]===i&&s[0]<=t),n=h.length,sum=h.reduce((a,s)=>a+s[2],0),q=n?t-h[n-1][0]:9,hot=cl(1-q/.7),x=CX(i),y=CY(i),z=Math.min(28,28*143/wid(NM[i],28)),k=1+.07*Math.sin(cl(q/.3)*Math.PI);
 return g(`translate(${x} ${y}) scale(${k})`,rc(-CW/2+4,-CH/2+4,CW-8,CH-8,mix(n?'#22356d':'#16224c',GOLD,hot*.85),18,`stroke="${mix(n?'#4c67b4':'#2a3a70','#fff3b0',hot)}" stroke-width="3"`)+tx(0,-9,NM[i],z,hot>.5?'#16203f':n?'#fff':'#93a2d0')+(n?tx(0,27,'+'+won(sum),30,hot>.5?'#8a2a00':GOLD):tx(0,25,'기다리는 중',21,'#6f80b4')))}
const PILE=i=>[96+(i%10)*92,1700-Math.floor(i/10)*4.6];
function draw(t){const c=clock(t),run=t>=GO,done=SL.filter(s=>s[0]<=t),sum=done.reduce((a,s)=>a+s[2]*eo((t-s[0])/.35),0),land=SL.filter(s=>s[0]+.75<=t).length;
 let r=rc(0,0,1080,1920,'url(#bg6)');
 // 위: 고정 문구 + 제목
 r+=rc(410,92,260,74,RED,37)+tx(540,146,'차곡이는?',50);
 r+=t<j2-.1?tx(540,250,'2026년 11월 6일 · 실제 기록',58,'#cdd8ff')+tx(540,392,'코스피 −6.02%',128,BLUE,out('#08122e',14))
  :t<FIN?tx(540,250,'폭락한 날, 실제 기록 그대로',58,'#fff')+rc(270,290,540,128,'#08122e',30,`stroke="#4c67b4" stroke-width="4"`)+tx(540,390,`${c<43200?'오전':'오후'} ${(h=>h>12?h-12:h)(Math.floor(c/3600))}:${String(Math.floor(c%3600/60)).padStart(2,'0')}`,92,GOLD)
  :tx(540,250,'오후 3:30 장 마감',58,'#cdd8ff')+tx(540,392,'179번 팔았다',118,GOLD,out('#08122e',14));
 for(let i=0;i<NM.length;i++)r+=tile(i,t);
 // 아래: 합계
 const last=done.length?t-done[done.length-1][0]:9,b=1+.05*Math.sin(cl(last/.25)*Math.PI);
 r+=rc(40,1396,1000,330,'#08122e',36,'stroke="#4c67b4" stroke-width="4"')+tx(382,1462,'판 주식에서 번 돈 (못 판 주식은 뺌)',38,'#cdd8ff')+tx(890,1462,`${done.length}번 팜`,44,'#fff');
 r+=g(`translate(540 1560) scale(${b})`,tx(0,14,`${sum>0?'+':''}${won(sum)}원`,108,GOLD));
 for(let i=0;i<land;i++){const p=PILE(i);r+=flat(p[0]+30,p[1],Math.floor(i/10)%2)}
 // 하루 막대
 const pr=(c-32400)/23400;r+=rc(60,1752,960,16,'#0c1738',8)+rc(60,1752,Math.max(16,960*pr),16,RED,8)+tx(96,1806,'9:00',30,'#a9b6e0')+tx(976,1806,'15:30',30,'#a9b6e0')+el(60+960*pr,1760,18,18,'#fff');
 // 날아가는 동전
 SL.forEach((s,i)=>{const u=(t-s[0])/.75;if(u<=0||u>=1)return;const p=PILE(i),x0=CX(s[1]),y0=CY(s[1]),x=lp(x0,p[0]+30,u),y=lp(y0,p[1],ei(u))-Math.sin(Math.min(1,u*1.6)*Math.PI)*130;r+=coin(x,y,1.05,Math.cos(u*16));if(u<.85)r+=tx(cl(x0,140,940),y0-62-u*56,'+'+won(s[2]),50,'#fff',out('#a8241e',12))});
 // 차곡이
 const face=t<j2?'worry':t>FIN?'joy':'smile',hop=last<.3?Math.sin(last/.3*Math.PI)*14:0;
 if(t>=FIN+.3){for(let i=0;i<16;i++){const z=((t-FIN)*.55+i*.137)%1;r+=coin(60+(i*173)%960,-60+z*1500,.8,Math.cos(z*14+i))}}
 const big=t<GO-.05;if(big){const o=1-sg(t,GO-.5,GO-.05),dn=eio(sg(t,GO-.5,GO))*900,hk=t<j2-.1;r+=rc(0,430,1080,1330,'#0a1433',0,`opacity="${.9*o}"`);if(hk)for(let i=0;i<12;i++){const z=(t*.5+i*.137+.3)%1;r+=coin(60+(i*173)%960,440+z*1250,.8*(z<.05?z*20:1),Math.cos(z*14+i))}r+=g(`translate(0 ${dn})`,
  (hk?rc(60,470,960,360,'#fff',56,`stroke="${GOLD}" stroke-width="12"`)+tx(540,560,'그날 차곡이가 번 돈',58,'#5a2a2a')+g(`translate(540 740) scale(${1+.03*Math.sin(t*6)})`,tx(0,0,`+${won(TOT)}원`,152,RED))+tx(540,802,'판 주식에서 번 돈 · 못 판 주식은 뺌',34,'#6b7690'):bub(560,850,540,650,['9시부터','돌려 볼게요!'],(t-j2-.05)/.3,{z:84}))
  +[0,1,2,3,4,5,6,7].map(i=>{const q=Math.floor(i/2),x=540+(i%2?1:-1)*(355+(q%2)*105),n=9-q*2;let k='';for(let m=0;m<n;m++)k+=g(`translate(${x} ${1500+Math.floor(q/2)*60-m*24}) scale(1.2 1.7)`,el(0,7,40,11,'#c98500')+rc(-40,0,80,7,'#c98500')+el(0,0,40,11,'#ffd54a')+el(0,0,29,7,'#ffc02e'));return k}).join('')
  +chagok(540,1560-(hk?Math.abs(Math.sin(t*5))*22:0),3.9,{t,n:4,face:hk?'joy':'smile',lx:Math.sin(t*2)}));}
 const EC=j6+D.j6*.42;if(t>=EC){const k=eo((t-EC)/.35);r+=rc(0,430,1080,1330,'#0a1433',0,`opacity="${.93*k}"`);for(let i=0;i<14;i++){const z=(t*.5+i*.137)%1;r+=coin(60+(i*173)%960,440+z*1250,.8*(z<.05?z*20:1)*k,Math.cos(z*14+i))}
  r+=g(`translate(540 650) scale(${spr((t-EC)/.45)}) translate(-540 -650)`,rc(50,470,980,370,'#fff',56,`stroke="${GOLD}" stroke-width="12"`)+tx(540,560,'총 번 돈',62,'#5a2a2a')+tx(540,745,`+${won(TOT)}원`,156,RED)+tx(540,806,'판 주식에서 번 돈 · 못 판 주식은 뺌',34,'#6b7690'))
   +g('',[0,1,2,3,4,5,6,7].map(i=>{const q=Math.floor(i/2),x=540+(i%2?1:-1)*(355+(q%2)*105),n=11-q*2;let m='';for(let j=0;j<n;j++)m+=g(`translate(${x} ${1500+Math.floor(q/2)*60-j*24}) scale(1.2 1.7)`,el(0,7,40,11,'#c98500')+rc(-40,0,80,7,'#c98500')+el(0,0,40,11,'#ffd54a')+el(0,0,29,7,'#ffc02e'));return m}).join(''),k)+g('',chagok(540,1590-Math.abs(Math.sin(t*5))*16,3.35,{t,n:5,face:'joy'}),k)}
 r+=tx(540,1862,'실제 계좌 5개 합계(국내) · 못 판 주식은 뺀 숫자 · 종목 추천 아님 · 미래 수익 보장 아님',27,'#c3cdf0','style="font-weight:700"');
 return r}
