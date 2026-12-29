// 코스피산 vs 차곡산 등산 · 산 모양 = 실제 그래프 (9/23~12/24)
const H0=T.H,n=H0.length,LOW=T.LOW,EM=T.N11+D.N11,SX=54,xk=i=>300+i*SX,yk=v=>700-v*34,SM=H0.map((_,i)=>{let a=0,m=0;for(let j=-2;j<=2;j++){const q=cl(i+j,0,n-1);a+=yk(H0[q][1]);m++}return a/m});
const Y=f=>{const i=Math.min(n-2,Math.floor(cl(f,0,n-1.01)));return lp(SM[i],SM[i+1],cl(f-i))};
const tree=(x,y,s,c)=>g(`translate(${x} ${y}) scale(${s})`,rc(-9,-34,18,40,'#6b4a34')+ph('M-52 -26 L0 -120 L52 -26Z M-42 -78 L0 -168 L42 -78Z',c));
const cloud=(x,y,s,o=.9)=>g(`translate(${x} ${y}) scale(${s})`,el(-70,0,62,40,'#fff')+el(0,-22,82,60,'#fff')+el(76,0,60,38,'#fff'),o);
const pack=ph('M-60 -150 h34 v84 h-34 q-16 -42 0 -84Z','#e8423a');
const hiker=(x,y,s,o)=>g(`translate(${x} ${y})`,ant(0,0,s,{...o,hat:ph('M-66 -44 Q0 -120 66 -44Z','#2f9e5b')+rc(-84,-50,168,16,'#237a46',8)}));
const post=(x,y,a,b,c)=>g(`translate(${x} ${y})`,rc(-8,-150,16,156,'#6b4a34')+rc(-120,-250,240,112,c,18,'stroke="#fff" stroke-width="6"')+tx(0,-198,a,42)+tx(0,-154,b,36,'#ffe14a'));
const heli=(x,y,t)=>g(`translate(${x} ${y}) rotate(${Math.sin(t*3)*4})`,el(0,0,150,80,'#ff8a1f')+ph('M-130 -20 L-330 -50 L-330 -14 L-120 30Z','#ff8a1f')+el(-330,-32,36*Math.abs(Math.cos(t*30))+6,40,'#8d99b8')+el(70,-14,60,44,'#cfe8ff')+rc(-6,-120,12,50,'#2b3447')+rc(-230*Math.abs(Math.cos(t*22)),-128,460*Math.abs(Math.cos(t*22)),14,'#2b3447',7)+rc(-90,84,190,12,'#2b3447',6)+tx(-46,22,'구조대',44));
// 차곡산 계단: 24칸
const K=24,SV=Array.from({length:K},(_,j)=>H0[Math.round(j*(n-1)/(K-1))][2]),sx=j=>300+j*170,sy=j=>1300-SV[j]/12277941*2600;
function draw(t){let r='';const B=T.N7-.12,C=T.N11-.12;
 if(t<B){const f=t<T.N2?eio(sg(t,-.4,T.N2))*7:t<T.N3?0+7:7+(LOW-7)*ei(sg(t,T.N3-.1,T.N4+D.N4*.75)*.999),roll=t>T.N3-.1&&f<LOW-.3,end=f>=LOW-.3;
  const x=xk(f),y=Y(f),cx=x-(end?80:40),cy=y-(end?250:120);
  r+=rc(0,0,1080,1500,'#8fc9ff')+el(860-f*2,560,70,70,'#ffe14a')+[0,1,2,3].map(i=>cloud(((i*430-cx*.25)%1700+1700)%1700-200,500+i*90-cy*.05,1+i*.1)).join('');
  let far='M-100 1500';for(let i=0;i<14;i++)far+=`L${i*160-((cx*.35)%320)} ${980+(i%2?-150:60)}`;r+=ph(far+'L2200 1500Z','#9db9e6');
  let w=`M-900 4200 L-900 ${SM[0]+260} L0 ${SM[0]+60} L${xk(0)} ${SM[0]}`;for(let i=1;i<n;i++)w+=`L${xk(i)} ${SM[i]}`;w+=`L${xk(n-1)+900} ${SM[n-1]} V4200Z`;
  let v=ph(w,'#4f78c4')+ph(w.replace(/ L-900[^L]*L0 [^L]*L/,' L'),'none')+ph('M'+SM.map((q,i)=>`${xk(i)} ${q}`).join('L'),'none',st('#dcecff',26))+Array.from({length:22},(_,i)=>{const q=(i*2.9+1.6)%(n-1);return tree(xk(q),Y(q)+90+(i*37%90),.8+(i%3)*.2,['#2f5aa8','#3a68b8','#274c92'][i%3])}).join('');
  v+=post(xk(0)-40,SM[0]+10,'정상','9월 23일','#1f63d6')+post(xk(LOW)+230,Y(LOW+4)+10,'11월 25일','−33.7%','#1b2a55');
  if(!end)for(let i=0;i<5;i++)v+=el(x-60-i*50,y-20-Math.abs(Math.sin(t*9+i))*60*(roll?1:0),roll?22-i*3:0,roll?22-i*3:0,'#c9dcff');
  v+=roll?hiker(x,y-40+Math.abs(Math.sin(t*8))*-90,1.35,{t,face:'shock',rot:t*560,aL:[-80,-180],aR:[80,-180]}):end?hiker(x,y+8,1.5,{t,face:t>T.N6?'flat':'cry',aR:[92,-150],aL:[-60,-90]}):hiker(x,y+4,1.6,{t,face:t<T.N2?'shock':'joy',rot:t<T.N2?14:4,aR:[88,-150+Math.sin(t*12)*14],aL:t<T.N2?[-84,-170]:null,walk:t<T.N2?t*22:0});
  r+=g(`translate(${540-cx} ${1080-cy})`,v);
  if(end)r+=heli(lp(1500,790,eo(sg(t,T.N5-.2,T.N5+.6))),640,t);
  const kv=H0[Math.round(cl(f,0,n-1))][1];if(t>T.N3-.1)r+=g('translate(250 520)',rc(-200,-70,400,132,'#0b1533',30,'opacity=".85"')+tx(0,28,`−${Math.abs(kv).toFixed(1)}%`,88,'#7cc0ff'));
  r+=bub(560,900,400,740,['이 산 이상해요!'],sg(t,.05,.2)*(1-sg(t,T.N2-.15,T.N2)),{z:60})+bub(560,1010,330,840,['본전 오면','내려갈게요'],sg(t,Tn('N5',.42),Tn('N5',.42)+.25)*(1-sg(t,T.N6-.1,T.N6)),{z:60})+bub(760,740,640,880,['이미 다 내려오셨어요'],sg(t,T.N6,T.N6+.2),{z:62})}
 else if(t<C){const p=eio(sg(t,T.N7+.5,T.N9+.35))*(K-1),j=Math.min(K-2,Math.floor(p)),u=p-j,hop=Math.sin(Math.min(1,u*1.25)*3.14),q=cl(u*1.25),x=lp(sx(j),sx(j+1),q),y=lp(sy(j),sy(j+1),q),zo=eio(sg(t,T.N9-.1,T.N9+.9)),s=lp(1,.235,zo),cx=lp(x+60,sx(K/2-.5)+30,zo),cy=lp(y-130,60,zo);
  r+=rc(0,0,1080,1500,'#ffe2b8')+ray(820,620,1500,18,'#fff3da',t*6,.7)+el(820,620,96,96,'#ff8a4a')+[0,1,2].map(i=>cloud(((i*470-cx*.2+t*20)%1600+1600)%1600-200,540+i*130,1.1,.8)).join('');
  let v='';for(let k=0;k<K;k++)v+=rc(sx(k)-85,sy(k),k===K-1?1600:171,4200,k%2?'#e8423a':'#d93a33')+rc(sx(k)-85,sy(k),k===K-1?1600:171,20,'#ffd43b')+(k>p+.4&&k>0?coin(sx(k),sy(k)-60+Math.sin(t*5+k)*8,1,Math.cos(t*4+k*.7)||.1):'');
  v+=rc(-1500,sy(0),1716,4200,'#c9322b');
  v+=g(`translate(${sx(K-1)+150} ${sy(K-1)})`,rc(-8,-330,16,336,'#6b4a34')+ph(`M8 -330 L${200+Math.sin(t*6)*16} -270 L8 -210Z`,'#ffe14a'));
  v+=chagok(x-40,y-Math.max(0,hop)*70+4,lp(1.7,3.4,zo),{t,n:4,face:'joy'})+(u>.6&&p<K-1?pop2(x+110,y-270,(u-.6)/.4):'');
  r+=g(`translate(540 ${lp(1100,1080,zo)}) scale(${s}) translate(${-cx} ${-cy})`,v);
  if(t<T.N9-.05){r+=g(`translate(250 530) scale(${spr((t-B)/.4)})`,rc(-200,-74,400,140,'#e8423a',30)+tx(0,-14,'차곡산',50,'#ffe3df')+tx(0,46,'같은 날 출발',44))}
  else r+=g(`translate(420 600) scale(${spr((t-T.N9+.05)/.4)})`,rc(-370,-110,740,214,'#e8423a',44)+tx(0,-32,'차곡이가 번 돈',52,'#ffe3df')+tx(0,64,'+'+won(12277941*eo(sg(t,T.N9,Tn('N9',.75)))),96));
  if(t>T.N10-.05)r+=g(`translate(300 830) scale(${spr((t-T.N10)/.35)})`,rc(-250,-62,500,120,'#fff',40)+tx(0,-8,'못 판 것까지 합쳐도',36,'#1b2a55')+tx(0,42,'+5,397,974원',48,'#e8423a'))}
 else{const w=t*170;r+=rc(0,0,1080,1500,'#1a1420')+Array.from({length:26},(_,i)=>el(((i*173-w)%1300+1300)%1300-100,430+((i*211)%900),30+(i%4)*14,22+(i%3)*10,i%2?'#2a2033':'#241b2c')).join('')+ph('M0 1300 H1080 V1500 H0Z','#33263c')+ph(`M0 640 ${Array.from({length:12},(_,i)=>`L${i*100+50} ${i%2?610:690}`).join(' ')} L1080 640 V0 H0Z`,'#0f0b14');
  r+=el(700,1040,330,300,'#ffd77a','opacity=".22"')+el(700,1040,210,190,'#ffe9ae','opacity=".28"')+g(`translate(${1240-((t-C)*200)} 1300)`,rc(-9,-440,18,446,'#6b4a34')+rc(-190,-560,380,140,'#1f63d6',20,'stroke="#fff" stroke-width="7"')+tx(0,-496,'지하 등산로',54)+tx(0,-442,'정상까지 +51%',40,'#ffe14a'))+hiker(480,1310,1.9,{t,face:'joy',walk:t*14,aR:[92,-150],aL:[-60,-86]})+g(`translate(690 ${1030+Math.sin(t*7)*8})`,rc(-34,-46,68,92,'#ffcf4a',14,'stroke="#6b4a34" stroke-width="10"')+el(0,0,14,20,'#fff'));
  r+=bub(420,900,360,690,['오늘 공기 좋네요~'],sg(t,T.N11+.5,T.N11+.75),{z:62})}
 r+=hdr('등산 왔는데',t<B||t>C?'왜 내려가죠?':'이 산은 다르네',t<B||t>C?'#16306b':'#7a1f1a');
 r+=subs(t,[[0,'산을 오르는데','왜 내려가죠?',88],[T.N2,'여기는 코스피산','꼭대기에서 출발!'],[T.N3,'어? 어어?','계속 내리막입니다!'],[T.N4,'두 달 만에','33% 하산!',100],[T.N5,'헬기를 부를까요?','아니요…'],[T.N6,'손님','이미 다 내려오셨는데요'],[T.N7,'바로 옆 차곡산','같은 날 같은 날씨인데'],[T.N8,'한 칸 한 칸','계단으로 올라갑니다'],[T.N9,'오늘 높이','+12,277,941원',98],[T.N10,'비결이요?','안 뛰고 한 칸씩이요'],[T.N11,'개미 선수는 지금','지하 등산로를 걷는 중']],
  [[0,['산 모양 = 실제 코스피 종가 · 9월 23일(가장 높던 날) → 11월 25일','웃자고 만든 이야기 · 12월 24일에는 9월 23일보다 25.9% 낮아요']],[T.N7-.1,['실제 기록 · 7/31~12/24 실제 계좌 합계(미국 포함 · 12/26 환율) · 번 돈 = 판 주식만','원금은 계속 늘렸고 계좌가 마이너스인 날도 있었어요 · 미래 수익 보장 아님']]],t<B||t>C?'#0f1833':'#3b0f0c');
 return r+endc(t,EM+.4)}
