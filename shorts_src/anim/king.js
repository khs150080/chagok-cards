// 개미의 왕국 · 자연 다큐처럼. 12월 1~24일 번 돈 4,280,118원 = 여정 누적(12/24) − 누적(11/30)
const GY=1290,A6=Tn('K6',.3),B6=T.K7-.1,END6=T.K10+D.K10;
const LV=[0,-1,-2,-1,-2,-1,0],lvl=u=>{const f=cl(u,0,.9999)*6,i=Math.floor(f);return[i,f-i]};
function land(t,o={}){const s=o.s||0;let r=rc(0,0,1080,1500,'url(#sky)')+el(820,640,150,150,'#fff3c9')+el(820,640,118,118,'#ffdf7e');
 r+=ph(`M0 1010 L120 860 L210 930 L330 760 L450 900 L560 820 L700 960 L820 850 L960 940 L1080 830 V1300 H0Z`,'#e39a55','opacity=".55"')+ph('M0 1090 Q270 1000 540 1080 T1080 1050 V1300 H0Z','#cf8a3f','opacity=".7"');
 [[150,1.0],[930,.8]].forEach(([x,k])=>r+=g(`translate(${x-s*.25} 1150) scale(${k})`,ph('M-10 60 Q-4 -60 -40 -130 M4 -20 Q20 -90 60 -140','none',st('#7a4a22',20))+el(-40,-150,130,34,'#7f9a3a')+el(60,-172,120,32,'#93ad45')));
 return r+ph(`M0 ${GY-70} Q300 ${GY-120} 600 ${GY-80} T1080 ${GY-90} V1500 H0Z`,'#b7b04a')+rc(0,GY-30,1080,300,'#8f9a3b')}
const grass=(t,y=1440)=>Array.from({length:28},(_,i)=>{const x=i*41-10,h=80+((i*37)%50),b=Math.sin(t*1.7+i)*12;return ph(`M${x-12} ${y+40} Q${x} ${y-h*.4} ${x+b} ${y-h} Q${x+8} ${y-h*.4} ${x+14} ${y+40}Z`,i%2?'#5f7a2a':'#6f8c33')}).join('');
const sign=(x,y,s,c,k)=>k<=0?'':g(`translate(${x} ${lp(y-700,y,k)}) rotate(${(1-k)*-14})`,ph('M-120 -110 V-600 M120 -110 V-600','none',st('#5a3a1e',10))+rc(-230,-120,460,210,mix(c,'#000000',.45),30)+rc(-214,-104,428,178,c,22)+tx(0,30,s,132));
const dirt=(x,y,t,n,p=1)=>Array.from({length:n},(_,i)=>{const u=(t*2.2+i/n)%1,a=(i*1.9)%2-1;return el(x+a*150*u,y-Math.sin(u*Math.PI)*(120+i%4*40)*p,13-u*5,11-u*4,i%2?'#7a5426':'#94682f')}).join('');
function draw(t){let r='',f1=T.K1,f2=T.K2,f3=T.K3,f4=T.K4,f5=T.K5,f6=T.K6,f8=T.K8;
 if(t<f4-.05){ // 파란불 · 묻기 · 빨간불
  const red=t>=f3+.35,blk=Math.max(.72,spr((t+.12)/.5));r+=land(t);if(red)r+=ray(540,1000,1300,14,'#ff5a4e',t*20,.22);
  const dig=t>f2-.1&&t<f3+.1,dead=sg(t,Tn('K1',.62),Tn('K1',.62)+.35),up=sg(t,f2-.25,f2);
  r+=red?sign(540,620,'+2%','#e8423a',spr((t-f3-.35)/.4)):sign(540,620,'−8%','#1f63d6',blk);
  if(dig){const k=sg(t,f2+.25,Tn('K2',.55)),cover=sg(t,Tn('K2',.55),f3-.05);r+=el(720,GY+14,130,34,'#4b3216');
   r+=`<clipPath id="hole"><rect x="500" y="400" width="450" height="${GY+18-400}"/></clipPath><g clip-path="url(#hole)">`+phone(720,lp(GY-240,GY+110,ei(k)),1.15,{rot:Math.sin(t*20)*3})+'</g>';
   if(cover>0)r+=el(720,GY+6-cover*26,132*Math.min(1,cover*1.5),20+44*cover,'#7a5426')+dirt(720,GY-10,t,12);
   r+=ant(400,GY+20,1.75,{t,face:'sad',lx:1,ly:.6,aR:[96+Math.sin(t*22)*14,-70+Math.cos(t*22)*24],aL:[70+Math.sin(t*22+2)*14,-60],rot:8,walk:t*20})}
  else if(red){const k=spr((t-f3-.4)/.5);if(t>f3)r+=el(760,GY-18,120,50,'#7a5426');r+=ant(500,GY+30-Math.abs(Math.sin(t*8))*50*k,1.7,{t,face:'joy',aL:[-96,-190+Math.sin(t*16)*14],aR:[96,-190-Math.sin(t*16)*14]})}
  else{const q=dead*(1-up),sh=t>.5&&dead<=0?Math.sin(t*70)*5:0;
   r+=ant(540+sh,GY+20-Math.sin(q*3.14)*60+10-q*40,1.75,{t,face:dead>.5&&up<=0?'dead':t<.12?'flat':'shock',rot:-92*eio(q),aL:dead>.5?[-78,-40]:[-80,-170],aR:dead>.5?[78,-40]:[80,-170]});
   if(dead>=1&&up<=0)r+=g(`translate(300 ${980-((t*60)%80)})`,tx(0,0,'쥐 죽은 듯…',52,'#5a3a1e'),.9)}
  r+=grass(t)}
 else if(t<f6-.05){ // 꼭대기에서 산다 → 무너진다
  r+=land(t);const k=eio(sg(t,f4+.05,f4+.75)),fall=ei(sg(t,f5-.1,f5+.75)),x=lp(180,610,k),peak=900;
  const hy=u=>u<610?lp(1250,peak,Math.pow(cl((u-120)/490),1.25)):lp(peak,1330,cl((u-610)/170));
  r+=g(`translate(0 ${fall*420}) `,ph(`M40 1500 L120 1250 L210 1190 L260 1215 L350 1060 L400 1090 L480 990 L520 1010 L610 ${peak} L660 1030 L690 1010 L780 1330 L1040 1420 V1900 H40Z`,'#a8611f')+ph(`M120 1250 L210 1190 L260 1215 L350 1060 L400 1090 L480 990 L520 1010 L610 ${peak} L660 1030 L690 1010 L780 1330`,'none',st('#e8423a',16)));
  const fl=sg(t,f4+.75,f4+.95);
  r+=ant(x+(fall?Math.sin(t*40)*6:0),hy(x)+6-(1-k)*0+Math.pow(fall,1)*430-(fall>0&&fall<1?80*Math.sin(fall*3.14):0),1.3,{t,face:fall>0?(fall>=1?'cry':'shock'):k<1?'joy':'joy',walk:k<1?t*26:0,rot:k<1?-14:fall>0&&fall<1?Math.sin(t*20)*25:0,aL:fall>0&&fall<1?[-90,-190]:null,aR:fl>0?[84,-190]:null});
  if(fl>0)r+=g(`translate(${735+fall*30} ${lp(960,1190,fall)}) rotate(${fall*40})`,ph('M0 60 V-150','none',st('#5a3a1e',12))+ph('M0 -150 H190 L160 -100 L190 -50 H0Z','#e8423a')+tx(86,-82,'샀다!',52),1);
  if(fall>0)r+=dirt(560,1330,t,16,1.6)+sign(260,690,'−12%','#1f63d6',spr((t-f5)/.4));r+=grass(t)}
 else if(t<f8-.05){ // 차곡이는 줍고 판다
  const u=sg(t,A6,B6),show=t>T.K7-.05;r+=land(t,{s:200});const n=Math.floor(cl(u,0,.999)*8),fu=cl(u,0,.9999)*8-n,W8=[0,-1,-2,-1,-2,-1,-2,-1,0],a=W8[n],b=W8[n+1],q=eio(cl(fu/.6)),X=150+(n+q)*98,Y0=v=>1010-v*-1*-120;
  const Yv=v=>1000-v*120;let d='M150 1000';for(let i=1;i<=8;i++)d+=`L${150+i*98} ${Yv(W8[i])}`;
  r+=ph(d,'none',st('#ffffff',22)+' opacity=".55"')+ph(d,'none',st('#7a4a22',12)+' stroke-dasharray="4 26"');
  let got=0;for(let i=1;i<=8;i++){const at=A6+(B6-A6)*(i-.4)/8,hit=t>=at,up=W8[i]>W8[i-1],cx=150+i*98,cy=Yv(W8[i]);
   if(!up&&!hit)r+=coin(cx,cy-52+Math.sin(t*5+i)*6,.9,Math.cos(t*4+i)||.1);if(up&&hit){got++;r+=pop2(cx,cy-250,(t-at)/1.1)}}
  if(!show)r+=chagok(X,lp(Yv(a),Yv(b),q)-14-Math.sin(q*3.14)*90,1.35,{t,n:3,face:'joy',rot:Math.sin(t*10)*6})+g('translate(540 580)',rc(-330,-62,660,116,'#fff',40)+tx(0,18,W8[n+1]<W8[n]?'떨어졌다 → 하나 줍기':'올랐다 → 하나 팔기',56,W8[n+1]<W8[n]?'#1f63d6':'#e8423a'));
  else{const k=eo(sg(t,T.K7-.05,Tn('K7',.75)));r+=ray(540,900,1200,16,'#fff3c9',t*14,.35);for(let i=0;i<Math.floor(k*42);i++){const c=i%7,l=Math.floor(i/7);r+=g(`translate(${240+c*100+(l%2)*18} ${GY+10-l*30})`,el(0,9,52,16,'#c98500')+el(0,0,52,16,'#ffd54a')+el(0,0,38,10,'#ffc02e'))}
   r+=chagok(540,GY-30-Math.floor(Math.floor(k*42)/7)*30,1.5,{t,n:3,face:'joy'})+g('translate(540 620)',rc(-430,-120,860,230,'#e8423a',46)+tx(0,-36,'12월 1~24일에 번 돈',58,'#ffe3df')+tx(0,72,'+'+won(4280118*k),112))}
  r+=grass(t)}
 else{ // 비결
  const kd=t>T.K10-.1,af=t>T.K10+D.K10*.62;r+=land(t,{s:80})+el(330,GY+16,150,36,'#4b3216');
  r+=chagok(790,GY-4,1.45,{t,n:3,face:kd?'worry':talk(t,'K9')?'talk':'smile',lx:-1});
  if(!kd)r+=el(330,GY-8,130,44,'#7a5426')+ant(400,GY+20,1.75,{t,face:t>T.K9+D.K9*.5?'shock':'talk',lx:1,aR:[92,-120+Math.sin(t*9)*8]})
   +bub(440,860,330,690,['비결이','뭐예요?'],sg(t,f8+.35,f8+.65)*(1-sg(t,T.K9-.1,T.K9)),{z:66})+bub(790,1000,730,730,['앱을','안 봐요'],sg(t,T.K9+.25,T.K9+.55),{z:72});
  else{r+=dirt(330,GY,t,22,af?.5:1.8);if(af){const u=spr((t-T.K10-D.K10*.62)/.4);r+=ray(360,760,1500,16,'#fff3c9',t*30,.6)+phone(360,lp(GY,800,u),1.5,{rot:Math.sin(t*8)*6})}
   r+=ant(340,GY+30,1.75,{t,face:af?'joy':'sad',ly:.8,back:0,rot:af?0:-6+Math.sin(t*24)*5,aL:af?[-52,-300]:[-70+Math.sin(t*30)*22,-40],aR:af?[52,-300]:[70-Math.sin(t*30)*22,-40]})}
  r+=grass(t)}
 r+=hdr('자연 다큐멘터리','개미의 왕국','#1d2a12');
 const S1=[[T.K1,'개미는 파란불을 보면','죽은 척을 합니다'],[T.K2,'위험을 느끼면','앱을 땅에 묻습니다'],[T.K3,'빨간불이 켜지면','귀신같이 살아납니다'],[T.K4,'그리고','꼭대기에서 삽니다'],[T.K5,'아…','또 당했네요'],[T.K6,'그런데','이 친구는 다릅니다'],[Tn('K6',.42),'떨어지면 하나 줍고','오르면 하나 팝니다'],[T.K7,'그렇게 12월에만','+4,280,118원',100],[T.K8,'개미가','비결을 묻습니다'],[T.K9,'차곡이는','앱을 안 본답니다'],[T.K10,'개미는','앱을 다시 파냅니다']];
 r+=subs(t,S1,[[0,['웃자고 만든 이야기 · 차곡이 = 규칙대로 사고파는 자동매매','원금 손실이 날 수 있어요']],[T.K7,['실제 기록 · 12/1~12/24 계좌 7개 합계(미국 포함 · 12/26 환율)','판 주식만 더한 값 · 과거 결과이며 미래 수익을 보장하지 않아요']],[T.K8,['웃자고 만든 이야기 · 차곡이 = 규칙대로 사고파는 자동매매','원금 손실이 날 수 있어요']]],'#1d2a12');
 return r+endc(t,END6+.5,'#1d2a12')}
