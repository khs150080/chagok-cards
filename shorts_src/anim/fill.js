// 11월 24일 실제 계좌 — 아빠가 조는 사이 돈이 차오른다 (12/30 형님: 금액 크게 · 실제 계좌 · 3초 안에 눈길) · T.SL=[하루초, 종목, 번 돈]
const A=i=>T['YE'+i],AE=(i,f=1)=>A(i)+D['YE'+i]*f,GOLD='#ffd54a',RED='#e8423a',n0=v=>Math.round(v).toLocaleString('en-US'),SL=T.SL,TOT=SL.reduce((a,s)=>a+s[2],0);
const RW0=A(2)-.05,RW1=AE(2,.55);
// 영상 시각 → 장 시각(초)
const KEY=[[A(3)-.15,32400],[AE(3,.42),32475],[AE(3,.7),33300],[AE(3,1),37500],[A(4)-.1,39600],[AE(4,.35),42600],[AE(4,.8),47500],[A(5)-.15,52000],[AE(5,.12),55800],[END,55800]];
const clk=t=>{if(t<RW0)return lp(32400,52200,eo((t+.05)/2.3));if(t<A(3)-.15)return lp(52200,32400,eio((t-RW0)/(RW1-RW0)));let i=0;while(i<KEY.length-2&&t>KEY[i+1][0])i++;return lp(KEY[i][1],KEY[i+1][1],sg(t,KEY[i][0],KEY[i+1][0]))};
const when=c=>{let i=0;while(i<KEY.length-2&&c>KEY[i+1][1])i++;const a=KEY[i],b=KEY[i+1];return a[0]+(b[0]-a[0])*cl((c-a[1])/Math.max(1,b[1]-a[1]))};
const EV=SL.map(s=>({t:when(s[0]),n:s[1],a:s[2]})),raw=t=>EV.reduce((a,e)=>a+e.a*eo((t-e.t)/.22),0);
const money=t=>t<RW0?TOT*eo((t+.12)/2.1):t<A(3)-.15?TOT*(1-eio((t-RW0)/(RW1-RW0))):raw(t),cnt=t=>t<RW0?Math.round(146*eo((t+.12)/2.1)):t<A(3)-.15?Math.round(146*(1-eio((t-RW0)/(RW1-RW0)))):EV.filter(e=>t>=e.t).length;
const hm=c=>{const h=Math.floor(c/3600),q=Math.floor(c%3600/60);return`${h<12?'오전':'오후'} ${h>12?h-12:h}:${String(q).padStart(2,'0')}`};
// 큰 튀어나옴: 같은 때 몰린 것 중 큰 것만
const POP=[];for(const e of[...EV].sort((a,b)=>b.a-a.a))if(!POP.some(p=>Math.abs(p.t-e.t)<.44))POP.push(e);POP.sort((a,b)=>a.t-b.t);
const HY=1452,lev=m=>HY-20-Math.pow(m/TOT,.8)*560;
const cflat=(x,y,s,o)=>g(`translate(${x} ${y}) scale(${s})`,el(0,9,40,13,o?'#b87600':'#dc9a00')+el(0,0,40,13,GOLD)+el(0,0,28,8,'#ffc02e'));
const bill=(x,y,r,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,rc(-62,-32,124,64,'#ffc845',8,st('#c98500',4))+el(0,0,20,20,'#fff0b8')+tx(0,11,'원',30,'#a86a00'));
function pile(t,m,back){const y0=lev(m);if(m<TOT*.004)return'';const w=x=>y0+Math.sin(x*.012+t*2.2)*13+Math.sin(x*.031-t*3)*6;let r='';
 if(back){let d=`M-20 ${HY}`;for(let x=-20;x<=1100;x+=56)d+=`L${x} ${w(x+90)-34}`;return ph(d+`L1100 ${HY}Z`,'#c98500')}
 let d=`M-20 ${HY}`;for(let x=-20;x<=1100;x+=40)d+=`L${x} ${w(x)}`;r+=ph(d+`L1100 ${HY}Z`,'#eda900');
 for(let j=0,y=y0+30;y<HY+20;y+=30,j++)for(let i=-1;i<14;i++){const x=i*84+(j%2)*42+((j*37+i*53)%17);r+=cflat(x,y+(j<3?Math.sin(x*.012+t*2.2)*13*(1-j/3):0),1.05,(i+j)%3===0)}
 for(let i=0;i<9;i++){const x=(i*127+40)%1080,y=w(x)+6;r+=i%3?coin(x,y,.95+(i%2)*.15,Math.cos(i*2.1+t*.6)):bill(x,y,(i*47)%50-25+Math.sin(t*2+i)*4,.9)}return r}
const zzz=(x,y,t)=>['z','z','Z'].map((c,i)=>{const u=(t*.55+i/3)%1;return tx(x+u*120,y-u*180,c,64+u*60,'#fff',out('#4d68c9',10)+` opacity="${Math.sin(u*3.14)}"`)}).join('');
// 뒤 배경: 지하철 → 사무실 → 점심 → 회의
function place(t,c,ly=1452){const FY=1690-Math.max(0,1195-ly)+(ly<1195?Math.sin(t*2.2)*10:0);const k=t<RW0?3:c<34300?0:c<39600?1:c<49000?2:3;let r='';
 if(k===0){r=rc(0,400,1080,1060,'#dfe6f2');[0,1,2].forEach(i=>{const x=-40+i*400;r+=`<clipPath id="w${i}"><rect x="${x}" y="560" width="350" height="330" rx="26"/></clipPath><g clip-path="url(#w${i})">`+rc(x,560,350,330,'#8fd2ff');for(let j=0;j<7;j++){const u=((j*150-t*900)%1050+1050)%1050-150;r+=rc(x+u-160,680+(j*67)%120,120,300,['#6d86c4','#7f98d6','#5b74b3'][j%3],8)}r+='</g>'});r+=rc(0,470,1080,18,'#aab6cc');[130,350,760,960].forEach(x=>{const s=Math.sin(t*4)*12;r+=ph(`M${x} 480 L${x+s} 600`,'none',st('#8391ad',12))+el(x+s,634,32,32,'none',st(RED,14))})}
 else if(k===1)r=rc(0,400,1080,1060,'#cfe0f7')+rc(60,520,320,240,'#8fd2ff',14)+rc(214,520,12,240,'#fff')+rc(60,634,320,12,'#fff')+rc(760,700,270,24,'#a9825a',6)+[0,1,2,3,4].map(i=>rc(780+i*46,590+i%2*20,38,110-i%2*20,[RED,'#4d68c9','#f5b700','#5fb563','#8a63d2'][i],5)).join('');
 else if(k===2)r=rc(0,400,1080,1060,'#ffe3b8')+[0,1,2,3,4,5].map(i=>rc(20+i*200,400,90,1060,'#ffd9a0',0,'opacity=".6"')).join('')+rc(380,480,320,100,'#fff',18)+tx(540,552,'점심시간',62,'#8a5a1a');
 else r=rc(0,400,1080,1060,'#cdd6e8')+rc(90,460,900,360,'#fff',18,st('#9fb0cc',12))+ph('M160 750 l130 -70 120 46 150 -150 150 60 180 -130','none',st('#4d68c9',14))+tx(300,560,'매출 회의',64,'#6b7690');
 const nod=Math.max(0,Math.sin(t*2.2))*26,ch=Math.abs(Math.sin(t*9));
 const p=k===0?man('dad',540+Math.sin(t*4)*9,FY,1.42,{t,face:'flat',sh:false,aL:[-100,-230],aR:[4,-560],rot:Math.sin(t*4)*2}):k===1?man('dad',540,FY,1.42,{t,face:'flat',sh:false,ly:.8,aL:[-60,-250+Math.sin(t*18)*9],aR:[60,-250-Math.sin(t*18)*9]}):k===2?man('dad',540,FY,1.42,{t,face:ch>.5?'joy':'talk',sh:false,aL:[-70,-255],aR:[40,-330-ch*60]}):man('dad',540,FY,1.42,{t,face:'sad',dark:.8,sh:false,aL:[-60,-262],aR:[60,-262],hy:nod,tilt:nod*.45});
 return [r,p,k]}
function draw(t){let c=1;for(let i=2;i<=8;i++)if(t>=A(i)-.1)c=i;const T_=clk(t),m=money(t),n=cnt(t);let r=rc(0,360,1080,1100,'#0f1833');
 if(c<=5||c===8){const tt=c===8?.0:t,[bg,dad,k]=place(c===8?1.2:t,c===8?55000:T_,lev(c===8?TOT:m)),M=c===8?TOT:m,ly=lev(M);r+='<clipPath id="sc"><rect x="0" y="380" width="1080" height="1074"/></clipPath><g clip-path="url(#sc)">'+bg+pile(t,M,true)+dad;
  if(k===3||c===8)r+=zzz(680,Math.min(820,ly-190),t);
  const fr=c<8&&!(t>=RW0&&t<A(3)-.15),lastE=EV.filter(e=>t>=e.t).pop(),hop=fr?Math.abs(Math.sin(t*9))*34:0,cx=c===1?250:c===8?860:190+(cl(Math.sin(t*1.35)*4,-1,1)*.5+.5)*700*(c>=3?1:0),onR=Math.cos(t*1.35)>0;
  r+=pile(t,M,false);if(c!==2)r+=chagok(cx,Math.min(1440,ly+22)-hop,1.12,{t,n:3,sh:false,face:'joy',rot:Math.sin(t*9)*7,lx:onR?1:-1});
  if(c===1)for(let i=0;i<26;i++){const u=((t+.3)*1.1+i*.173)%1,x=(i*211)%1080;r+=i%4?coin(x,380+u*(ly-340),1.1,Math.cos(u*15+i)):bill(x,380+u*(ly-340),u*260+i*40,.9)}
  if(c>=3&&c<=5)POP.forEach((e,i)=>{const u=(t-e.t)/.8;if(u<=0||u>=1)return;const big=e.a>=60000,x=[270,810][i%2],y=big?610-eo(u)*30:Math.min(ly-190,900)-eo(u)*90;for(let q=0;q<(big?9:3);q++){const w=q*.7+i,v=eo(u);r+=coin(x+Math.cos(w*2.3)*190*v,y+60+Math.sin(w)*60*v+u*u*340,.95,Math.cos(u*13+q))}
   r+=g(`translate(${big?540:x} ${y}) scale(${spr(u*4)*(big?1.3:1)})`,rc(-215,-86,430,150,big?'#ffe14a':'#fff',36,st(big?RED:GOLD,8))+tx(0,-26,e.n,42,'#5b6784')+tx(0,42,'+'+n0(e.a)+'원',72,RED),1-sg(u,.8,1))});
  if(t>=RW0&&t<A(3)-.15){r+=rc(0,380,1080,1074,'#101a38','','opacity=".32"')+[0,1,2,3,4,5].map(i=>rc(0,400+((i*190+t*1900)%1060),1080,8,'#fff','','opacity=".35"')).join('')+(t<RW1+.1?g('translate(540 900)',ph('M-20 -90 L-150 0 L-20 90Z M130 -90 L0 0 L130 90Z','#fff',st('#fff',14))):g(`translate(540 860) scale(${spr((t-RW1-.1)/.35)})`,rc(-420,-120,840,240,'#fff',44,st(RED,12))+tx(0,-22,'2026년 11월 24일',72,'#27324d')+tx(0,76,'실제 계좌 기록',84,RED)))}
  if(c===5&&t>AE(5,.3))r+=g(`translate(540 578) scale(${spr((t-AE(5,.3))/.35)*.92}) rotate(-4)`,rc(-370,-100,740,200,RED,50,st('#fff',10))+tx(0,38,'146번 팔았다',110));
  if(c===8)r+=g(`translate(540 572) scale(${spr((t-A(8))/.35)*.92}) rotate(-3)`,rc(-430,-110,860,220,'#ffe14a',54)+tx(0,38,'나라면 팔았을까?',104,'#3a2700'));
  r+='</g>'}
 else if(c===6){const k=t>AE(6,.55);r+=rc(0,400,1080,1060,'#cdd6e8')+rc(90,460,900,330,'#fff',18,st('#9fb0cc',12))+man('dad',540,1750,1.62,{t,face:k?'sad':'joy',dark:k?.8:0,sh:false,aL:k?[-60,-262]:[-120,-300],aR:k?[60,-262]:[120,-300],hy:k?30:0,tilt:k?12:0})+(k?zzz(740,900,t):'')+tx(540,580,'그날 아빠가 한 일',72,'#27324d')+(k?g(`translate(540 700) scale(${spr((t-AE(6,.55))/.3)})`,tx(0,24,'졸기',150,RED)):tx(540,720,'?',130,'#9fb0cc'))+rc(0,1330,1080,130,'#8d6a4a')}
 else{const k=eo((t-A(7))/.9),k2=eo((t-AE(7,.55))/.5),K=T.KP,X=i=>90+i/(K.length-1)*860,Y=v=>590+(27-v)/43*600,nn=k*(K.length-2)+k2;let d='';K.forEach((p,i)=>{if(i<=K.length-2&&i<=nn)d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(p[1]).toFixed(1)});const q=K.length-2,A0=[X(q),Y(K[q][1])],B0=[X(q+1),Y(K[q+1][1])];r+=rc(0,400,1080,1060,'#1c2f6b')+rc(40,450,1000,960,'#fff',44)+tx(300,540,'코스피 9월 23일~',46,'#6b7690')+ph(d||'M90 640','none',st('#3d86f5',18))+(k2>0?ph(`M${A0} L${lp(A0[0],B0[0],k2)} ${lp(A0[1],B0[1],k2)}`,'none',st(RED,26))+el(lp(A0[0],B0[0],k2),lp(A0[1],B0[1],k2),20,20,RED,st('#fff',7))+g(`translate(790 640) scale(${spr((t-AE(7,.55))/.35)})`,rc(-215,-84,430,172,RED,40)+tx(0,-16,'11월 24일 코스피',42)+tx(0,62,'+6.32%',88)):'')+chagok(270,1390,1.3,{t,n:3,face:'talk',lx:.8,ly:-.6})}
 const cut=[RW0,A(3)-.15,A(6)-.1,A(7)-.1,A(8)-.1].reduce((a,b)=>Math.max(a,1-Math.abs(t-b)/.06),0);if(cut>0)r+=rc(0,380,1080,1080,'#fff','',`opacity="${cut*.65}"`);
 r+=subs(t,[[0,'아빠가 조는 사이','80만 원!'],[A(2),'11월 24일 실제 계좌','처음부터 돌려 볼게요'],[A(3),'장이 열리자마자','팔고! 팔고! 또 팔고!'],[A(4),'아빠 점심 먹을 때도','오른 것만 골라서 판다'],[A(5),'오후 3시 반, 끝!','146번 · 802,813원'],[A(6),'그날 아빠가 한 일은?',t>AE(6,.55)?'졸았습니다':'…'],[A(7),'매일 이렇진 않아요','크게 떨어졌다 확 오른 날'],[A(8),'여러분이라면','그날 팔 수 있었을까요?']],[[0,['판 주식에서 번 돈 · 수수료 세금 뺀 값 · 못 판 주식의 손실은 뺐어요','과거 기록이며 미래 수익을 보장하지 않아요 · 종목 추천 아님']],[A(7),['이날 못 판 주식까지 합치면 계좌 전체는 아직 마이너스였어요','과거 기록이며 미래 수익을 보장하지 않아요']],[A(8),['차곡 = 정한 규칙대로 사고파는 자동매매 프로그램','원금 손실이 날 수 있어요']]]);
 r+=endc(t,AE(8)+.35);
 // 머리: 날짜 도장 + 돈 숫자
 const pu=t<2.2?Math.sin(t*40)*.012:Math.max(0,...EV.map(e=>t>=e.t&&t-e.t<.4?Math.exp(-(t-e.t)*9)*.05:0)),show=c>=6?TOT:m;
 r+=ph('M0 0 H1080 V400 Q540 440 0 400Z','#0f1833')+g('translate(540 106)',rc(-262,-44,524,88,RED,44)+tx(0,18,'11월 24일 실제 계좌',52))+g(`translate(540 268) scale(${1+pu})`,tx(0,34,(show>=1?'+':'')+n0(Math.min(TOT,show))+'원',show>=1e5?168:176,GOLD));
 if(c<=5)r+=rc(60,404,330,84,'#0f1833',28)+tx(225,464,hm(T_),54)+rc(720,404,300,84,'#fff',28)+tx(870,464,'매도 '+n+'번',50,RED);
 return r}
