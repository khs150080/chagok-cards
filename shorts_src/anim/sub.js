// 개미 지하철 · 안내 방송. 11월 번 돈 5,636,368원(국내 5 + 미국 1 · 12/25 환율 — 다른 영상과 같은 값)
const ES=T.S10+D.S10,CR=['#6b4030','#7a4a2a','#5a3a4a','#70503a'];
const board=(x,y,nm,pv,nx,c,k=1)=>g(`translate(${x} ${y}) scale(${k})`,rc(-430,-120,860,240,'#fff',26,'stroke="#1c2b57" stroke-width="10"')+rc(-430,26,860,46,c)+el(-250,49,52,52,'#fff',`stroke="${c}" stroke-width="16"`)+tx(-250,68,'물',50,c)+tx(60,-18,nm,98,'#1c2b57')+tx(-310,-44,pv,36,'#8d99b8')+tx(330,-44,nx,36,'#8d99b8')+tx(350,64,'▶',38,'#fff'));
function car(x,y,t,o={}){const op=o.open||0,f=o.faces||['flat','flat','flat','flat'],c=o.c||'#3f7fd6';let r=rc(-640,-470,1280,440,'#eef2fa',46)+rc(-640,-150,1280,56,c)+rc(-640,-94,1280,14,mix(c,'#000000',.25))+[-470,-250,250,470].map(k=>el(k,-14,46,46,'#2b3447')+el(k,-14,20,20,'#8d99b8')).join('')+rc(-640,-40,1280,20,'#5a6789');
 r+=[-400,400].map((k,i)=>rc(k-170,-420,340,230,'#24365f',22)+`<clipPath id="w${i}${o.id||''}"><rect x="${k-170}" y="-420" width="340" height="230" rx="22"/></clipPath><g clip-path="url(#w${i}${o.id||''})">`+rc(k-170,-420,340,230,'#ffe9b8')+[0,1].map(m=>ant(k-80+m*160,-96+Math.sin(t*9+m+i)*4*(o.mv?1:0),1.0,{t:t+m+i*2,face:f[i*2+m],beard:o.beard,c:CR[i*2+m],lx:o.lx||0})).join('')+'</g>').join('');
 r+=rc(-150,-430,300,400,'#1a2448',10)+`<clipPath id="dr${o.id||''}"><rect x="-150" y="-430" width="300" height="400"/></clipPath><g clip-path="url(#dr${o.id||''})">`+(o.inside||rc(-150,-430,300,400,'#ffe9b8'))+[-1,1].map(k=>g(`translate(${k*op*140} 0)`,rc(k<0?-150:0,-430,150,400,'#cfd8ec',4,'stroke="#93a2cc" stroke-width="6"')+rc(k<0?-122:28,-390,94,170,'#24365f',14))).join('')+'</g>';
 return g(`translate(${x} ${y}) rotate(${o.rot||0})`,r)}
const wall=(t,off,c='#dfe6f5')=>rc(0,0,1080,1500,c)+Array.from({length:12},(_,i)=>rc(((i*120-off)%1440+1440)%1440-180,380,6,760,'#c3cde4')).join('')+[0,1,2,3,4,5].map(i=>rc(0,480+i*120,1080,6,'#c3cde4')).join('')+rc(0,1290,1080,230,'#8d99b8')+rc(0,1290,1080,26,'#ffd43b')+Array.from({length:20},(_,i)=>rc(((i*70-off)%1400+1400)%1400-100,1296,34,14,'#8a6a00')).join('');
const tun=(t,sp=1)=>rc(0,0,1080,1500,'#1a2448')+Array.from({length:9},(_,i)=>rc(1300-((t*1500*sp+i*180)%1620),430+((i*173)%560),130,14,'#5f77c4',7)).join('')+rc(0,1290,1080,230,'#0f1838');
function mapv(t,p){const L=[['고점',150,600],['물림',420,800],['지하',650,930],['본전',930,600]];let r='';r+=ph('M150 600 L420 800 L650 930 L930 600','none',st('#fff',26))+ph('M150 600 L420 800 L650 930 L930 600','none',st('#3f7fd6',14));return r}
function draw(t){let r='';const dn=a=>eo(sg(t,a-.45,a+.1));
 if(t<T.S3-.05){const go=ei(sg(t,T.S3-.4,T.S3-.05)),nope=sg(t,T.S2+.05,T.S2+.25);
  r+=wall(t,0)+board(540,572,'고점','← 바닥','물림 →','#e8423a',1)+car(540-go*1500,1290,t,{id:'a',c:'#e8423a',faces:t<Tn('S2',.4)?['joy','joy','joy','joy']:['shock','shock','shock','shock']});
  if(nope>0)r+=g(`translate(540 1060) rotate(-10) scale(${spr(nope)*(1-go)})`,rc(-260,-80,520,160,'#e8423a',24,'stroke="#fff" stroke-width="10"')+tx(0,30,'문 없음',100));
  if(t<.05||t<T.S1+D.S1)r+=bub(300,930,300,790,['꼭대기다!'],1,{z:58})}
 else if(t<T.S5-.1){const ar=eo(sg(t,T.S3-.05,T.S3+.6)),g4=t>T.S4-.1,z=1;
  r+=wall(t,0,'#cfe0f7')+board(540,572,'물림','← 고점','지하 →','#1f63d6');
  if(!g4)r+=car(lp(1900,540,ar),1290,t,{id:'b',c:'#1f63d6',faces:['cry','sad','cry','shock']});
  else{const k=eo(sg(t,T.S4,T.S4+1.2)),stp=sg(t,Tn('S4',.55),Tn('S4',.85));
   r+=rc(0,900,1080,600,'#0b1533')+rc(0,900,lp(500,170,k),600,'#8d99b8')+rc(0,900,lp(500,170,k),26,'#ffd43b')+rc(lp(580,890,k),900,300,600,'#eef2fa')+rc(lp(580,890,k),1080,300,40,'#1f63d6');
   r+=tx(lp(250,86,k),1020,'잔고',58,'#1c2b57')+tx(lp(790,984,k),1020,'본전',58,'#e8423a')+ph(`M${lp(520,200,k)} 1240 H${lp(560,860,k)}`,'none',st('#fff',8)+' stroke-dasharray="22 18"')+g(`translate(540 1240) scale(${k})`,rc(-170,-58,340,112,'#1f63d6',30)+tx(0,24,'−38%',88));
   r+=ant(lp(330,150,k)+stp*70,906,1.3,{t,face:stp>0?'shock':'sad',lx:1,rot:stp*16+Math.sin(t*14)*4*stp,aL:stp>0?[-90,-190]:null,aR:stp>0?[96,-190]:[86,-110]})}}
 else if(t<T.S6-.45){const k=sg(t,T.S5-.1,T.S6-.45),dd=k*1760;r+=rc(0,0,1080,1500,mix('#27365f','#0a0f22',k));
  let w='';for(let i=0;i<6;i++){const y=600+i*330;w+=rc(0,y+190,1080,24,'#4b5b8e')+g(`translate(850 ${y+70})`,rc(-130,-56,260,108,'#fff',24)+tx(0,26,`지하 ${i+1}층`,66,'#1f63d6'))}
  w+=ph('M80 560 L620 2400','none',st('#93a2cc',46))+[0,1,2,3].map(i=>{const u=k*1.02+.05+i*.075,x=80+540*u,y=560+1840*u;return ant(x,y-10,1.05,{t:t+i,face:i%2?'flat':'joy',c:CR[i],aR:[74,-190]})+g(`translate(${x+84} ${y-230})`,rc(-62,-34,124,64,'#ffe14a',20)+tx(0,13,'더 삼!',38,'#3a2700'))}).join('');
  r+=g(`translate(0 ${-dd*1.0})`,w)+g('translate(540 520)',rc(-300,-62,600,120,'#1f63d6',36)+tx(0,20,'↓ 추가 매수 타는 곳',56))}
 else if(t<T.S8-.1){const ar=eo(sg(t,T.S6-.45,T.S6+.3)),op=sg(t,T.S6+.9,T.S6+1.2)-sg(t,T.S7+D.S7*.55,T.S7+D.S7*.55+.3),go=ei(sg(t,T.S8-.6,T.S8-.1));
  r+=wall(t,0,'#fff0c4')+ray(540,560,1100,18,'#ffffff',t*14,.6)+board(540,572,'본전','← 물림','고점 →','#e8a400')+car(lp(1900,540,ar)-go*1500,1290,t,{id:'c',c:'#e8a400',beard:1,open:op,faces:t>T.S7-.2?['flat','joy','flat','joy']:['joy','joy','joy','joy'],inside:rc(-150,-430,300,400,'#ffe9b8')+ant(0,-36,1.35,{t,face:t>T.S7-.2?'flat':'joy',beard:1,lx:t>T.S7-.2?1:0})});
  r+=bub(560,900,700,740,['더 오를 것','같은데?'],sg(t,T.S7-.5,T.S7-.2)*(1-go),{z:58})}
 else if(t<T.S10-.1){const a=T.S8+D.S8*.22,b=T.S9-.05,u=cl((t-a)/(b-a),0,.9999)*5,n=Math.floor(u),f=u-n,mv=eio(cl(f/.42)),pos=t<a?0:n+mv,show=t>T.S9-.05;
  r+=wall(t,pos*300,'#ffe3df');
  if(!show){for(let i=0;i<=6;i++){const x=540+(i-pos)*640;if(x>-400&&x<1480)r+=board(x,540,i?`+${2}%`:'출발','','','#e8423a',.62)}
   r+=car(540-140,1290,t,{id:'d',c:'#e8423a',faces:['joy','joy','joy','joy'],mv:1,open:sg(f,.42,.5)-sg(f,.9,.98),inside:rc(-150,-430,300,400,'#ffe9b8')});
   const o=t<a?0:Math.sin(cl((f-.45)/.5)*3.14);r+=chagok(400+o*330,1290-Math.abs(Math.sin(o*3.14))*60+10,1.25,{t,n:3,face:'joy'});for(let i=0;i<n+(f>.65?1:0);i++)r+=coin(860+(i%3)*66,1240-Math.floor(i/3)*64,.8);if(f>.62&&t>a)r+=pop2(740,1050,(f-.62)/.38)}
  else{const k=eo(sg(t,T.S9,Tn('S9',.8)));r+=ray(540,960,1300,18,'#ffffff',t*16,.6)+chagok(540,1310,2.0,{t,n:4,face:'joy'})+g('translate(540 700)',rc(-430,-124,860,238,'#e8423a',46)+tx(0,-38,'11월 한 달 번 돈',58,'#ffe3df')+tx(0,72,'+'+won(5636368*k),112))}}
 else{const k=t-T.S10+.1;r+=tun(t,1)+ray(540,1000,1300,12,'#3f5cb0',t*10,.2)+car(540+Math.sin(t*20)*5,1230+Math.sin(t*31)*4,t,{id:'e',c:'#1f63d6',beard:1,mv:1,rot:-5,faces:['shock','cry','shock','cry'],inside:rc(-150,-430,300,400,'#ffe9b8')})+g('translate(540 560)',rc(-300,-74,600,142,'#0b1022',24,'stroke="#ff8a1f" stroke-width="8"')+tx(0,30,'고점행 급행',92,'#ff8a1f'))+bub(300,880,250,700,['또요?!'],sg(k,.5,.75),{z:62})}
 r+=hdr('주식 열차 안내 방송','이번 역은 고점','#16224a');
 r+=subs(t,[[0,'이번 역은','고점역입니다'],[T.S2,'내리실 문은','없습니다',92],[T.S3,'다음 역은','물림역입니다'],[T.S4,'잔고와 본전 사이가','매우 넓습니다'],[Tn('S4',.58),'발이 빠지지 않게','주의하세요'],[T.S5,'추가 매수하실 분은','지하로 더 내려가세요'],[T.S6,'3년 만에 도착한','본전역입니다'],[T.S7,'아…','안 내리시네요'],[T.S8,'한편 차곡이 손님은','한 정거장 오를 때마다'],[Tn('S8',.62),'내려서','동전을 챙깁니다'],[T.S9,'11월 한 달 동안','+5,636,368원',100],[T.S10,'이 열차는','다시 고점으로 갑니다']],
  [[0,['웃자고 만든 이야기 · 차곡이 = 규칙대로 사고파는 자동매매','차곡이도 못 판 주식은 들고 있어요 · 원금 손실이 날 수 있어요']],[T.S9,['실제 기록 · 11월 계좌 6개 합계(미국 포함 · 12/25 환율) · 판 주식만 더한 값','과거 결과이며 미래 수익을 보장하지 않아요']],[T.S10,['웃자고 만든 이야기 · 차곡이 = 규칙대로 사고파는 자동매매','차곡이도 못 판 주식은 들고 있어요 · 원금 손실이 날 수 있어요']]],'#16224a');
 return r+endc(t,ES+.5,'#16224a')}
