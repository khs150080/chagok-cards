// 오르면 덜덜, 떨어지면 느긋 (형님 아이디어 12/28) — 오른 날 = 떨리는 아빠 · 떨어진 날 = 소파의 아빠 · 차곡이는 내려가면서 3번 판다
const A=i=>T['YA'+i],AE=(i,f=1)=>A(i)+D['YA'+i]*f,RED='#ff4a3d',BLU='#3d86f5';
const win=(x,y,w,h,c,s='')=>rc(x-14,y-14,w+28,h+28,'#fff',18)+`<clipPath id="wn"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#wn)">`+rc(x,y,w,h,c)+s+'</g>'+rc(x+w/2-6,y,12,h,'#fff')+rc(x-26,y+h+8,w+52,22,'#e8ecf5',8);
const room=(wall,fl,s='')=>rc(0,360,1080,1100,wall)+rc(0,1240,1080,220,fl)+rc(0,1230,1080,14,'#ffffff','','opacity=".55"')+s;
const cloud=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,46,26,'#fff')+el(-36,8,30,18,'#fff')+el(38,8,32,19,'#fff'));
// 큰 휴대폰 (가운데 x,y)
function bigPhone(x,y,s,up,k,o={}){const c=up?RED:BLU,n=40,m=Math.max(2,Math.floor(n*k));let d='',lx,ly;for(let i=0;i<=m;i++){const z=i/n;lx=-118+z*236;ly=up?70-z*150+Math.sin(i*.9)*13:-70+Math.pow(z,.6)*170+Math.sin(i*1.1)*(11-8*z);d+=(i?'L':'M')+lx.toFixed(1)+' '+ly.toFixed(1)}
 return g(`translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})`,rc(-168,-300,336,600,'#1b2130',46)+rc(-148,-276,296,552,up?'#fff1ef':'#edf4ff',32)+rc(-40,-262,80,16,'#1b2130',8)+tx(0,-196,'내 주식',36,'#6b7690',bold)+tx(0,-112,up?'+3%':'−30%',94,c)+ph(d+`L${lx} 128 L-118 128Z`,c,'opacity=".14"')+ph(d,'none',st(c,10))+el(lx,ly,13,13,'#fff',st(c,7))
  +g(`translate(0 200) scale(${1+(o.beat||0)*.1})`,rc(-118,-42,236,84,up?RED:'#c4cfe3',28)+tx(0,18,'팔기',50)))}
const heart=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,ph('M0 26 C-46 -4 -34 -40 -12 -36 C-4 -35 0 -28 0 -22 C0 -28 4 -35 12 -36 C34 -40 46 -4 0 26Z',RED));
const drop=(x,y,a=1)=>ph(`M${x} ${y} q-13 20 0 25 q13 -5 0 -25z`,'#58b8ff',`opacity="${a}"`);
const sweat=(x,y,t,n=5)=>Array.from({length:n},(_,i)=>{const u=(t*1.5+i/n)%1,a=(i%2?1:-1);return drop(x+a*(96+u*70),y-60-Math.sin(u*3)*50+i*8+u*70,1-u)}).join('');
const beard=k=>g(`translate(0 -424) scale(1 ${k})`,ph('M-74 22 Q-84 104 -40 176 Q0 232 40 176 Q84 104 74 22 Q44 36 26 34 Q0 24 -26 34 Q-44 36 -74 22Z','#eef1f8',st('#d3daea',4))+ph('M-20 60 h40','none',st('#7a3d2a',6)));
function sofa(x,y,s,t,o={}){const b=.5+.5*Math.sin(t*1.8);
 return g(`translate(${x} ${y}) scale(${s})`,el(20,8,400,20,'#000','opacity=".16"')+rc(-330,-330,700,270,'#2f8f83',60)+rc(-370,-220,120,220,'#25786d',46)+rc(-290,-150,620,120,'#3fae9f',34)
  +g('translate(-60 -8) rotate(-9)',man('dad',0,0,1,{t:o.sleep?3.2:t,face:o.face||'joy',sit:1.55,sh:false,shirt:'#f0a63a',hy:b*5,tilt:-6+b*2,aL:[-120,-250],aR:[92,-222-b*5]})+(o.beard>0?g(`rotate(${-6+b*2} 0 -424)`,beard(o.beard)):'')
   +g(`translate(100 ${-238-b*5}) rotate(9)`,rc(-26,-30,52,56,'#fff',10)+ph('M26 -18 q22 4 0 28','none',st('#fff',9))+[0,1].map(i=>ph(`M${-9+i*18} -42 q${8*Math.sin(t*3+i)} -16 0 -34`,'none',st('#fff',5))).join('')))
  +rc(270,-220,120,220,'#25786d',46)+(o.web||''))}
const web=(x,y,s,k,f=1)=>{let o='';for(let i=0;i<=5;i++)o+=ph(`M0 0 L${170*k*Math.cos(i*Math.PI/10)} ${170*k*Math.sin(i*Math.PI/10)}`,'none',st('#ffffff',4));for(let j=1;j<5;j++){let d='';for(let i=0;i<=5;i++)d+=(i?'L':'M')+170*k*j/4*Math.cos(i*Math.PI/10)+' '+170*k*j/4*Math.sin(i*Math.PI/10);o+=ph(d,'none',st('#ffffff',4))}return g(`translate(${x} ${y}) scale(${s*f} ${s})`,o,.9)};
// 달력
function calen(x,y,s,m){const i=Math.min(11,Math.floor(m)),k=cl((m-i)/.8);const pg=n=>rc(-120,-90,240,250,'#fff',14)+tx(0,86,n+'월',104,'#27324d');
 return g(`translate(${x} ${y}) scale(${s})`,rc(-132,-150,264,322,'#d8dfee',24)+pg(Math.min(12,i+1+(i<11?1:0)))+(i<11?g(`translate(${k*260} ${-k*k*90+k*k*k*260}) rotate(${k*50})`,pg(i+1),1-sg(k,.7,1)):'')+rc(-132,-150,264,76,'#e8423a',24)+[-70,70].map(a=>rc(a-9,-172,18,50,'#7d879f',9)).join(''))}
const SEA=[['#a9e3ff',(t,x,y)=>cloud(x+70,y+60,.9)+[0,1,2,3,4].map(i=>el(x+20+(i*61+t*70)%250,y+(i*83+t*110)%300,9,7,'#ff9cc0')).join('')],['#62c4ff',(t,x,y)=>el(x+190,y+70,44,44,'#ffd54a')+cloud(x+70,y+140,.8)],['#ffd9a0',(t,x,y)=>[0,1,2,3,4,5].map(i=>g(`translate(${x+20+(i*53+t*60)%250} ${y+(i*71+t*120)%300}) rotate(${t*140+i*50})`,el(0,0,14,8,i%2?'#e8662b':'#d99a1b'))).join('')],['#8fa7d8',(t,x,y)=>Array.from({length:14},(_,i)=>el(x+(i*37+t*22)%260,y+(i*59+t*120)%300,7,7,'#fff')).join('')]];
// 계단 (차곡 규칙: 2% 내려가면 사고 2% 오르면 그 칸을 판다)
const LV=[0,-1,-2,-1,-2,-3,-2,-3,-4,-3],UP=[3,6,9],SX=i=>250+i*150,SY=i=>980-LV[i]*66;
function stairs(t,q,cx){const i=Math.min(8,Math.floor(q)),f=eio((q-i)/.62),x=lp(SX(i),SX(i+1),f),y=lp(SY(i),SY(i+1),f)-Math.sin(f*Math.PI)*70;let r='';
 LV.forEach((l,j)=>{const X=SX(j),Y=SY(j),on=j<=i+(f>.6?1:0),up=UP.includes(j);r+=rc(X-73,Y,146,1500-Y,on?(up?'#ffb52e':'#4d68c9'):'#b9c6ea',14)+rc(X-73,Y,146,16,on?(up?'#ffd97a':'#7f97ea'):'#d3dcf4',8)});
 return{r,x,y,i,f}}
function draw(t){let r='',c=1;for(let i=2;i<=9;i++)if(t>=A(i)-.14)c=i;const bt=.42,beat=Math.exp(-((t%bt)/bt)*5),jx=Math.sin(t*83)*5,jy=Math.sin(t*71)*4;
 if(c===1||c===2){const o=c===2,u=sg(t,0,.5);r=room('#ffe3dc','#e9b9a8',win(690,470,240,250,'#bfe8ff',cloud(760+t*8,560,.8)));
  let s='';if(!o){s=bigPhone(300,960+(1-spr(t/.35+.4))*60,1.12,1,eo(sg(t,-.3,1.1)),{rot:-6+jx*.25,beat})+man('dad',790+jx,1400+jy,1.12,{t,face:t>AE(1,.5)?'talk':'flat',lx:-1,ly:.2,aL:[-150+jx*2.4,-300+jy*3],aR:[70+jx*2,-300-jy*3]})+(t>AE(1,.45)?sweat(790,905,t,6):'')+heart(800+jx,1130,1.3+beat*.55)+[0,1,2].map(i=>ph(`M${566-i*20} ${1010+i*46} l-22 ${i%2?10:-10} l-20 ${i%2?-14:14}`,'none',st(RED,7))).join('');
   r+=cam(s,1+.05*eio(sg(t,AE(1,.5),AE(1,.5)+.3)),620,1000)}
  else{const w=Math.floor((t-A(2)+.1)/.36),L=w%2===0;s=g(`translate(${540+jx*1.4} ${1090+jy*1.4}) scale(2.35)`,rc(-150,92,300,260,'#4d6fa8',90)+head('dad',{t,face:'talk',lx:L?-1.5:1.5,ly:-.4}))+sweat(540,1000,t,8).replace(/opacity/g,'opacity');
   r+=s+bub(420,930,250,620,['팔까?'],L?1:0,{z:92,f:RED,c:'#fff'})+bub(660,930,830,620,['말까?'],L?0:1,{z:92,f:BLU,c:'#fff'})+heart(130,1330,1.1+beat*.6)+heart(950,1330,1.1+beat*.6)}}
 else if(c===3||c===4){const o=c===4,m=o?eio(sg(t,A(4)-.1,A(5)-.35))*11:0,sn=o?Math.floor(((m+2)%12)/3):0,se=o?[3,0,1,2][Math.floor((m+1)%12/3)]:1,S0=SEA[se];
  r=room('#dff3ee','#bcd9d0',win(690,470,260,300,S0[0],S0[1](t,690,470)));const k=eo((t-A(3)+.14)/.5);
  if(!o){r+=sofa(620,1395,1.02,t,{})+bigPhone(lp(-200,205,k),900,.86,0,eo(sg(t,A(3)-.1,AE(3,.5))),{rot:-7})+bub(640,880,560,560,['편안~'],t>AE(3,.6)?spr((t-AE(3,.6))/.4):0,{z:84})+[0,1,2].map(i=>{const z=((t*.4+i/3)%1);return tx(830+Math.sin(z*6+i)*24,860-z*150,'♪',54,'#3fae9f',`opacity="${Math.sin(z*Math.PI)}"`)}).join('')}
  else{const kk=sg(t,A(4)+.25,A(5)-.4);r+=sofa(600,1395,1.02,t,{beard:eo(kk),web:web(-368,-330,1.1,eo(kk))+web(386,-330,1.1,eo(kk),-1)})+calen(190,680,.95,m)+bub(560,880,506,500,['나, 장기투자야'],spr((t-A(4)+.05)/.35),{z:56})+(kk>.5?bigPhone(150,1190,.42,0,1,{rot:-12}):bigPhone(150,1190,.42,0,1,{rot:-12}))}}
 else if(c===5){r=rc(0,360,1080,1100,'#24356f')+rc(0,360,1080,1100,'url(#bg6)','','opacity=".55"');[[40,RED,'오른 주식',15,.24,'#ffd9d4'],[550,BLU,'내린 주식',10,.62,'#d5e6ff']].forEach(([x,col,n,sold,f,l],z)=>{const a=AE(5,f);r+=rc(x,440,490,980,'#fff',40)+rc(x+95,470,300,74,col,37)+tx(x+245,524,n,48);const ord=Array.from({length:100},(_,i)=>i).sort((p,q)=>((p*37+z*11)%101)-((q*37+z*11)%101)).slice(0,sold);let fly='';
   for(let i=0;i<100;i++){const k=ord.indexOf(i),X=x+58+(i%10)*41.6,Y=590+Math.floor(i/10)*41.6,u=k<0?0:sg(t,a+k*.05,a+k*.05+.4);if(u<=0)r+=rc(X-17,Y-17,34,34,k<0?mix(col,'#ffffff',.35):mix(col,'#ffffff',.35),9);else{r+=rc(X-17,Y-17,34,34,'none',9,st('#c6cfe2',3));if(u<1)fly+=g(`translate(${lp(X,x+245,ei(u))} ${lp(Y,1240,u)-Math.sin(u*3.14)*90}) rotate(${u*260}) scale(${1.6-.6*u})`,rc(-17,-17,34,34,col,9))}}
   const nn=ord.filter((_,k)=>t>=a+k*.05+.3).length;r+=tx(x+245,1130,'100개 중 실제로 판 것',36,'#6b7690',bold)+g(`translate(${x+245} 1290) scale(${1+.12*Math.exp(-Math.max(0,t-a-sold*.05)*6)*(nn?1:0)})`,tx(0,40,nn+'개',150,nn?col:'#c6cfe2'))+fly})}
 else if(c>=6&&c<=8){const q=c===6?0:sg(t,A(7)-.05,AE(8,.72))*8.999,s=stairs(t,q),k=eo((t-A(6)+.14)/.5),cx=cl(s.x+70,540,1190),done=UP.filter(j=>q>=j-.38).length,wide=0;
  r=rc(0,360,1080,1100,'#d9e6ff')+cloud(180-t*6+90,760,1.1)+cloud(900-t*5+90,700,.9)+el(540,1500,900,120,'#c3d3f7');
  const j=(q-s.i)>.62?Math.exp(-(q-s.i-.62)*9)*.1:0;let w=s.r+chagok(s.x,s.y-14+(c===6?(1-k)*-500:0),1.0,{t,n:4,face:done?'joy':'smile',lx:.8,ly:.3,sx:1+j,sy:1-j,rot:Math.sin(t*4)*2});
  UP.forEach(jj=>{const a=(q-(jj-.38))/1.4;if(a>0){w+=pop2(s.x+(a<1?20:0),s.y-190,a);if(jj<=s.i+1)w+=coin(SX(jj),SY(jj)+66,.85*spr(cl(a)))}});r+=g(`translate(${540-cx} 0)`,w);
  // 위 칸: 기다리는 아빠 vs 차곡이
  const z=eo((t-A(7)+.1)/.4);if(c>6)r+=g(`translate(0 ${24+(1-z)*-60})`,rc(36,420,490,232,'#fff',36)+rc(554,420,490,232,'#fff',36)+`<clipPath id="dd"><rect x="36" y="420" width="190" height="232" rx="36"/></clipPath><g clip-path="url(#dd)">`+rc(36,420,190,232,'#dff3ee')+g(`translate(132 560) rotate(${9+Math.sin(t*1.7)*4}) scale(.92)`,head('dad',{t:3.2}))+'</g>'+[0,1,2].map(i=>{const u=(t*.5+i/3)%1;return tx(196+u*34,520-u*70,'z',28+u*26,'#6b7690',`opacity="${Math.sin(u*Math.PI)}"`)}).join('')+tx(376,500,'기다리는 사람',37,'#6b7690',bold)+tx(376,602,'0번',96,'#6b7690')
   +chagok(652,628,.86,{t,n:2,face:done?'joy':'smile',sh:false})+tx(890,500,'팔아서 챙김',37,'#e8423a',bold)+g(`translate(890 602) scale(${1+.2*Math.exp(-Math.max(0,(q-((UP[done-1]||0)-.38)))*4)*(done?1:0)})`,tx(0,0,done+'번',96,'#e8423a'))+rc(330,676,420,74,'#17224a',37)+tx(540,728,'지금 값 '+(LV[Math.min(9,s.i+(s.f>.6?1:0))]?'−'+((1-Math.pow(.98,-LV[Math.min(9,s.i+(s.f>.6?1:0))]))*100).toFixed(1)+'%':'0%'),46,'#8fc0ff'),z)
  }
 else{r=room('#ffe3dc','#e9b9a8',win(640,470,240,250,'#bfe8ff',cloud(710+t*4,560,.8)))+bigPhone(300,960,1.0,1,1,{rot:-6+jx*.2,beat})+man('dad',690+jx*.8,1400+jy*.8,1.02,{t,face:'talk',lx:-1,aL:[-130+jx*2,-290+jy*3],aR:[70,-290-jy*2]})+sweat(690,950,t,5)+chagok(930,1400,.95,{t,n:4,face:'smile',lx:-.8,ly:-.5,rot:Math.sin(t*3)*3})}
 const cut=[2,3,4,5,6,7,9].map(i=>A(i)-.14).reduce((a,b)=>Math.max(a,1-Math.abs(t-b)/.07),0);if(cut>0)r+=rc(0,360,1080,1100,'#fff','',`opacity="${cut*.7}"`);
 r+=subs(t,[[0,'주식이 3% 오르면','손이 떨립니다'],[A(2),'팔까, 말까','떨어지면 어쩌지?'],[A(3),'그런데 30% 떨어지면','이상하게 편안해집니다'],[A(4),'떨어진 채로 1년','“나, 장기투자야”'],[A(5),'사람들은 오른 주식은','서둘러 팔고'],[AE(5,.58),'내린 주식은','붙들고 있었습니다'],[A(6),'차곡은 떨어질 때','그냥 기다리지 않습니다'],[A(7),'내려갈 때 나눠 산 칸을','잠깐 오를 때마다 팝니다'],[A(8),'값은 아직 아래인데','판 돈은 벌써 쌓였습니다'],[A(9),'당신은 언제','손이 떨리나요?']],[[0,['이해를 돕는 그림 · 화면 속 계좌는 예시']],[A(5),['미국 증권사 1만 계좌 조사 · Odean (1998)','오른 주식 14.8% · 내린 주식 9.8%를 반올림']],[A(6),['예시 · 2%마다 사고팔 때 · 못 판 칸은 남아요','원금 손실이 날 수 있어요']],[A(9),['차곡 = 정한 규칙대로 사고파는 자동매매 프로그램','원금 손실이 날 수 있어요']]]);
 r+=endc(t,AE(9)+.35);return r+hdr('오르면 덜덜','떨어지면 느긋?')}
