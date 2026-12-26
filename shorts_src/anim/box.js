// 폭락 펀치 권투 · 코스피가 5% 넘게 빠진 날 10번(8/3~12/24) · 그날 국내 계좌가 판 주식에서 번 돈
const R10=[['8/3',-5.12,14798],['8/19',-5.8,5810],['10/13',-5.46,68398],['10/15',-7.57,65505],['11/5',-5.28,392120],['11/6',-6.02,360774],['11/20',-5.21,77913],['11/25',-6.16,164601],['12/4',-5.01,118415],['12/11',-5.36,95253]],SUM=1363587,EX=T.X10+D.X10;
const HIT=[Tn('X4',.18),...[.12,.45,.78].map(f=>Tn('X5',f)),...[.18,.32,.46,.6,.74,.88].map(f=>Tn('X6',f))],IDX=[5,0,1,2,3,4,6,7,8,9];
const ring=t=>rc(0,0,1080,1500,'#241a3e')+[180,540,900].map((x,i)=>ph(`M${x} 380 L${x-230} 1200 L${x+230} 1200Z`,'#fff','opacity=".07"')).join('')+Array.from({length:60},(_,i)=>el((i%12)*98+((Math.floor(i/12)%2)*49),600+Math.floor(i/12)*58+Math.sin(t*8+i)*8,24,24,['#4b3a78','#58468c','#40316a'][i%3])).join('')+rc(0,1180,1080,330,'#e9edf5')+rc(0,1180,1080,18,'#b9c3d8')+[0,1,2].map(i=>rc(0,900+i*84,1080,16,['#e8423a','#fff','#1f63d6'][i],8)).join('')+[60,1020].map(x=>rc(x-22,860,44,330,'#2b2150',10)+rc(x-30,850,60,50,'#ffd43b',10)).join('');
// 파란 주먹: k 0→1 날아와 맞음
const glove=(x,y,s,lab)=>g(`translate(${x} ${y}) scale(${s})`,rc(110,-54,700,108,'#1546a8',40)+rc(70,-86,90,172,'#fff',22)+el(-10,0,140,120,'#1f63d6')+el(-34,82,74,46,'#174fae')+el(-50,-40,40,26,'#fff','opacity=".25"')+tx(-2,22,lab,66));
const starsR=(x,y,t,n=6)=>Array.from({length:n},(_,i)=>{const a=t*4+i*6.283/n;return tx(x+Math.cos(a)*130,y+Math.sin(a)*34,'★',50,'#ffd43b')}).join('');
const burst=(x,y,k)=>k<=0||k>=1?'':g(`translate(${x} ${y}) scale(${.6+k*1.2}) rotate(${k*30})`,ph(Array.from({length:20},(_,i)=>{const a=i*.314,r=i%2?80:170;return(i?'L':'M')+Math.cos(a)*r+' '+Math.sin(a)*r}).join('')+'Z','#ffe14a',st('#e8423a',10)),1-k);
function draw(t){let r='',sh=0;const A=T.X3-.1;
 if(t<A){const h=.42,k=ei(sg(t,-.25,h)),hit=sg(t,h,h+.35),fly=eo(sg(t,h,h+.75)),bk=sg(t,h+.12,h+.6);sh=t>h&&t<h+.4?Math.sin(t*95)*16*(1-hit):0;
  let w=ring(t);const x=lp(430,640,fly),y=1290-Math.sin(fly*3.14)*230;
  w+=ant(x,y,1.75,{t,face:t<h?'shock':fly>=1?'dead':'shock',rot:-92*fly,aL:t<h?[-60,-160]:[-80,-190],aR:t<h?[70,-160]:[80,-190],c:'#6b4030'})+[0,0].map(()=>'').join('');
  if(bk<1)w+=glove(lp(1120,600,k)+bk*700,1010,1.35,'−6%');w+=burst(520,1000,sg(t,h,h+.45));
  if(fly>=1){w+=starsR(300,1010,t);const c=Math.min(9,Math.floor((t-T.X2)/.28)+1);if(t>T.X2+.1)w+=g(`translate(860 760) scale(${1+.12*Math.abs(Math.sin(t*11))})`,tx(0,60,String(c),240,'#fff',out('#1f63d6',18)))}
  r+=g(`translate(${sh} 0)`,w)}
 else if(t<T.X8-.1){let w=ring(t),n=HIT.filter(h=>t>=h).length,last=n?HIT[n-1]:-9,u=t-last;const nx=HIT[n],pre=nx?ei(sg(t,nx-.22,nx)):0,sq=u<.4?Math.exp(-u*9)*Math.cos(u*34):0;sh=u<.22?Math.sin(t*100)*12*(1-u/.22):0;
  const ent=spr((t-A)/.5),tb=t>T.X6+.0,cx=tb?300:400,s=tb?1.7:2.2;
  if(t<T.X4-.1)w+=ray(540,1000,1300,16,'#ff5a4e',t*20,.25);
  w+=g(`translate(${-Math.max(0,sq)*70} ${(1-ent)*-700})`,chagok(cx,1300,s,{t,n:4,face:u<.16?'worry':'joy',sx:1-sq*.28,sy:1+sq*.2,rot:-sq*16}));
  if(nx)w+=glove(lp(1500,cx+250,pre),1090,1.05,`${R10[IDX[n]][1].toFixed(1).replace('-','−')}%`);
  if(u<.3)w+=glove(cx+250+u*2600,1090,1.05,`${R10[IDX[n-1]][1].toFixed(1).replace('-','−')}%`)+burst(cx+120,1070,u/.34);
  if(n&&u<1.1&&!tb){for(let i=0;i<5;i++){const a=(i-2)*.5,d=u*620;w+=coin(cx+Math.sin(a)*d,1000-Math.cos(a)*d*.9+u*u*900,1,Math.cos(u*14+i)||.1)}}
  r+=g(`translate(${sh} 0)`,w);
  if(tb){r+=rc(530,440,510,980,'#fff',34,'stroke="#241a3e" stroke-width="10"')+tx(785,506,'폭락한 날 · 번 돈',44,'#241a3e');const seen=HIT.slice(0,n).map((_,i)=>IDX[i]);R10.forEach((q,i)=>{const on=seen.includes(i),y=580+i*84;r+=rc(550,y-50,470,74,on?(i%2?'#fff1ef':'#ffe3df'):'#f1f3f9',16)+(on?`<text x="568" y="${y}" font-size="38" font-weight="900" fill="#241a3e">${q[0]}</text><text x="672" y="${y}" font-size="34" font-weight="700" fill="#1f63d6">−${Math.abs(q[1]).toFixed(1)}%</text><text x="1004" y="${y}" font-size="38" font-weight="900" fill="#e8423a" text-anchor="end">+${q[2].toLocaleString('en-US')}</text>`:tx(785,y,'?',38,'#b9c3d8'))});
   if(t>T.X7-.05){const k=spr((t-T.X7+.05)/.35);r+=g(`translate(272 640) scale(${k})`,rc(-238,-120,476,236,'#e8423a',40)+tx(0,-38,'10번 모두 합치면',50,'#ffe3df')+tx(0,58,'+'+won(SUM),68))}}
  else if(n){const q=R10[IDX[n-1]];r+=g(`translate(540 560) scale(${spr(u/.3)})`,rc(-440,-104,880,200,'#fff',44)+tx(0,-22,`${q[0]} 코스피 −${Math.abs(q[1]).toFixed(2)}%`,54,'#1f63d6')+tx(0,64,`번 돈 +${won(q[2])}`,84,'#e8423a'))}}
 else if(t<T.X10-.1){r+=ring(t)+chagok(540,1310,2.5,{t,n:4,face:t>T.X9-.05?'talk':'smile'})+g('translate(585 1010) rotate(24)',rc(-54,-20,108,40,'#ffd9b0',18)+rc(-18,-14,36,28,'#f2b987',6))+g(`translate(${lp(1150,820,eo(sg(t,T.X8-.1,T.X8+.25)))} 1150) rotate(-50)`,rc(-24,0,48,340,'#2b3447',14)+el(0,-24,50,58,'#5a6789'));
  r+=bub(780,900,790,700,['안 아프세요?'],sg(t,T.X8+.2,T.X8+.45)*(1-sg(t,T.X9-.1,T.X9)),{z:64})+bub(540,870,400,660,['아파요. 근데','오른 칸은 팔아야죠'],sg(t,T.X9,T.X9+.25),{z:66})}
 else{r+=ring(t)+ant(520,1290,1.75,{t,face:'dead',rot:-92,aL:[-80,-190],aR:[80,-190]})+starsR(400,1000,t)+chagok(860,1310,1.1,{t,n:3,face:'worry',lx:-1})+g(`translate(560 700) scale(${spr(sg(t,T.X10,T.X10+.4))})`,rc(-330,-80,660,150,'#fff',44)+tx(0,22,'9,999까지 셌어요',72,'#241a3e'))}
 r+=hdr('폭락 펀치 10대','다 맞은 결과','#1b1230');
 r+=subs(t,[[0,'폭락 펀치!','−6%!',104],[T.X2,'개미 선수','한 방에 쓰러집니다'],[T.X3,'다음 도전자','차곡이!',92],[T.X4,'맞았는데','동전이 떨어집니다?'],[T.X5,'두 번! 세 번!','네 번!',92],[T.X6,'5% 넘게 빠진 날','10번을 다 맞았는데'],[T.X7,'10번 다 번 돈은','플러스!',100],[T.X8,'인터뷰입니다','안 아프세요?'],[T.X9,'아파요. 근데','오른 칸은 팔아야죠'],[T.X10,'개미 선수는','아직 누워 있습니다']],
  [[0,['웃자고 만든 이야기 · 코스피 등락은 종가 기준','차곡이 = 규칙대로 사고파는 자동매매 · 원금 손실이 날 수 있어요']],[T.X4,['실제 기록 · 7/31~12/24 코스피가 5% 넘게 빠진 10일 · 국내 계좌 합계 · 판 주식만','못 판 주식은 값이 내려 계좌 전체는 줄어든 날도 있어요 · 미래 수익 보장 아님']]],'#1b1230');
 return r+endc(t,EX+.5,'#1b1230')}
