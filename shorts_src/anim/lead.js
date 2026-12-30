// 홍보 페이지 시리즈 1편 · "이 종목 사세요" 문자 vs 차곡 (12/31 형님: 홍보 페이지 섹션을 하나씩 쇼츠로) — 숫자는 실제 규칙: 산 값 ×0.98 에 더 사고 산 값 ×1.02 에 그 칸만 팜(호가 맞춤)
const A=i=>T['YG'+i],AE=(i,f=1)=>A(i)+D['YG'+i]*f,GOLD='#ffd54a',RED='#e8423a',NV='#0f1833',n0=v=>Math.round(v).toLocaleString('en-US'),H=T.H,TOT=H[H.length-1][1],ACC=H[H.length-1][2];
const card=(x,y,w,h,f='#fff',r=40,e='')=>rc(x-w/2,y-h/2,w,h,f,r,e);
// 큰 폰: 문자가 쏟아진다
function bigPhone(t,o={}){const vb=o.calm?0:Math.sin(t*62)*(6+5*Math.max(0,Math.sin(t*5.2)))*(o.v??1);
 const M=[['내일 상한가 갑니다','지금 사세요!',RED,0],['VIP방 마지막 한 자리','놓치면 후회!','#f08a00',.3],['급등 정보 도착','서두르세요!','#b3261e',.65]];
 return g(`translate(${540+vb} ${o.y||930}) rotate(${(o.rot||0)+vb*.16}) scale(${o.s||1})`,rc(-330,-560,660,1180,'#0b0f18',84)+rc(-304,-534,608,1128,'url(#bg6)',62)+rc(-80,-512,160,34,'#0b0f18',17)
  +tx(0,-396,'9:01',118,'#fff','opacity=".95"')+M.map((m,i)=>{const k=o.all?1:(i===0?1:spr((t-m[3])/.3)),y=-210+i*228;if(k<=0)return'';const p=i===0&&!o.calm?1+.05*Math.abs(Math.sin(t*9)):1;return g(`translate(0 ${y}) scale(${k*p})`,rc(-282,-98,564,204,'#fff',38)+el(-222,-46,28,28,m[2])+tx(-222,-31,'!',44)+`<text x="-176" y="-30" font-size="42" fill="#5b6784" font-weight="900" letter-spacing="-1.3">${m[0]}</text>`+tx(0,66,m[1],88,m[2]))}).join(''))}
const wave=(x,y,t)=>[-1,1].map(k=>[0,1,2].map(i=>ph(`M${x+k*(390+i*46)} ${y-110-i*34} q${k*46} ${110+i*34} 0 ${220+i*68}`,'none',st('#ffe14a',15)+` opacity="${.35+.65*Math.max(0,Math.sin(t*20-i))}"`)).join('')).join('');
// 2 · 사자마자 떨어지는 차트
const CP=[[0,1250],[110,1235],[200,1260],[280,1190],[350,1150],[420,1060],[480,960],[520,930],[590,1020],[640,995],[700,1110],[760,1090],[820,1210],[890,1270],[1120,1390]];
const cy=x=>{let i=0;while(i<CP.length-2&&x>CP[i+1][0])i++;return lp(CP[i][1],CP[i+1][1],cl((x-CP[i][0])/(CP[i+1][0]-CP[i][0])))};
function s2(t){const a=A(2)-.1,buy=AE(2,.3),x=t<buy?lp(330,520,eo((t-a)/(buy-a))):lp(520,820,Math.pow(sg(t,buy+.12,AE(2)+.25),.85)),y=cy(x),fall=t>buy+.12,pct=-((y-930)/(1390-930))*24;
 let r=rc(0,380,1080,1080,fall?'#0d1a3d':'#3a1220')+[0,1,2,3,4].map(i=>ph(`M0 ${520+i*200} H1080`,'none',st('#ffffff',2)+' opacity=".1"')).join('');let d=`M0 ${cy(0)}`;for(let q=0;q<=Math.min(x,520);q+=10)d+=`L${q} ${cy(q)}`;let e='';if(x>520){e='M520 930';for(let q=520;q<=x;q+=10)e+=`L${q} ${cy(q)}`;e+=`L${x} ${y}`}
 r+=ph(d+`L${Math.min(x,520)} 1460 L0 1460Z`,RED,'opacity=".22"')+ph(d,'none',st('#ff5a4e',18));if(e)r+=ph(e+`L${x} 1460 L520 1460Z`,'#3d86f5','opacity=".3"')+ph(e,'none',st('#4a95ff',20));
 if(t>=buy-.05)r+=g(`translate(230 640) scale(${spr((t-buy+.05)/.25)})`,rc(-150,-62,300,108,RED,54,st('#fff',8))+tx(0,18,'샀다!',72));
 r+=man('dad',x-(fall?30:20),y+8,.84,{t,face:fall?'sad':'joy',rot:fall?28+Math.sin(t*16)*7:-8,sh:false,aL:fall?[-130,-470-Math.sin(t*20)*22]:[-120,-300],aR:fall?[140,-480+Math.sin(t*20)*22]:[110,-450]});
 if(fall)r+=g(`translate(300 830) scale(${1+.04*Math.sin(t*22)})`,tx(0,0,'−'+Math.abs(pct).toFixed(1)+'%',150,'#6db0ff',out(NV,18)));return r}
// 3 · 언제 사? 지금! / 언제 팔아? (조용)
function s3(t){let r=rc(0,380,1080,1080,'#cdd6e8');const k1=spr((t-A(3)+.05)/.3),k2=spr((t-AE(3,.42))/.3),k3=sg(t,AE(3,.7),AE(3,.95));
 r+=g(`translate(540 590) scale(${k1})`,card(0,0,960,250,'#fff',44)+tx(-250,24,'언제 사요?',74,'#27324d')+rc(30,-82,410,164,RED,40)+tx(235,34,'지금!',100));
 r+=g(`translate(540 890) scale(${k2})`,card(0,0,960,250,'#fff',44)+tx(-250,24,'언제 팔아요?',74,'#27324d')+rc(30,-82,410,164,'#e7ebf3',40)+(k3<=0?[0,1,2].map(i=>el(165+i*70,0+Math.sin(t*9-i)*12,16,16,'#9fb0cc')).join(''):g(`translate(235 0) scale(${spr(k3)})`,tx(0,32,'답 없음',86,'#5b6784'))));
 r+=man('dad',560,1770,1.5,{t,face:k3>0?'sad':'flat',sh:false,ly:-.6,aL:[-120,-250],aR:[70,-330],dark:k3>0?.6:0});r+=phone(690,1290,1.5,{rot:10});return r}
// 4 · 차곡이 등장
function s4(t){const a=A(4)-.1,u=t-a,dr=eo(u/.28),q=spr((t-AE(4,.56))/.35);let r=rc(0,380,1080,1080,RED)+ray(540,900,1300,16,'#ffffff',t*22,.13);
 r+=g(`translate(540 560) scale(${spr((u-.2)/.35)}) rotate(-3)`,rc(-440,-104,880,208,'#fff',52)+tx(0,40,'종목 찍어 주기 ✕',112,RED));
 const y=lp(300,1420,dr);r+=chagok(q>0?270:540,y,(q>0?1.45:2.9),{t,n:3,sh:u>.25,face:q>0?'talk':'joy',lx:q>0?1:0,sx:1+.25*Math.exp(-Math.max(0,u-.28)*9)*(u>.28?1:0),sy:1-.25*Math.exp(-Math.max(0,u-.28)*9)*(u>.28?1:0)});
 if(q>0)r+=g(`translate(745 1070) scale(${q})`,card(0,0,590,560,'#fff',48)+tx(0,-170,'산 값',58,'#5b6784')+tx(0,-70,'9,800원',112,'#27324d')+ph('M0 -28 V34 M-24 12 L0 38 L24 12','none',st(RED,13))+tx(0,112,'팔 값',58,RED)+tx(0,220,'10,000원',122,RED)+g('translate(214 -238) rotate(8)',rc(-74,-34,148,68,GOLD,34)+tx(0,17,'예시',46,'#3a2700')));return r}
// 5 · 계단: 내리면 사고 오르면 그 칸만 판다
const LV=[10000,9800,9600,9400],SV=[0,10000,9800,9590];
function path5(){const a=A(5)-.05,m=AE(5,.45),z=AE(5)+.5;return[[a,10010],[a+(m-a)*.3,9800],[a+(m-a)*.62,9600],[m,9400],[lp(m,z,.24),9590],[lp(m,z,.48),9800],[lp(m,z,.63),9690],[lp(m,z,.99),10000],[z+9,10000]]}
const P5=path5(),pv5=t=>{let i=0;while(i<P5.length-2&&t>P5[i+1][0])i++;return lp(P5[i][1],P5[i+1][1],eio(sg(t,P5[i][0],P5[i+1][0])))};
const B5=[P5[0][0],P5[1][0],P5[2][0],P5[3][0]],S5=[1e9,P5[7][0],P5[5][0],P5[4][0]],G5=[0,2000,2000,1900];
function s5(t){const Y=p=>1230-(p-9400)/600*640,X=u=>lp(330,960,sg(u,P5[0][0],P5[7][0]));let r=rc(0,380,1080,1080,'#16245a'),got=0;
 LV.forEach((p,i)=>{const own=t>=B5[i]&&t<S5[i],k=i?spr((t-B5[i])/.3):1,sold=t>=S5[i],u=t-S5[i],y=Y(p);r+=ph(`M300 ${y} H1040`,'none',st(own?'#ff8a80':'#4a5a90',5)+(own?'':' stroke-dasharray="10 14"'));if(k>0||!i)r+=g(`translate(160 ${y}) scale(${k*(sold?1+.22*Math.exp(-u*5):1)})`,rc(-124,-50,248,100,sold?GOLD:RED,30)+tx(0,18,sold?'팔았다!':n0(p)+'원',sold?52:50,sold?'#3a2700':'#fff'));if(sold)got+=G5[i]});
 let d='';for(let u=P5[0][0];u<=Math.min(t,P5[7][0]);u+=.03)d+=(d?'L':'M')+X(u).toFixed(1)+' '+Y(pv5(u)).toFixed(1);if(d)r+=ph(d,'none',st('#fff',13));const x=X(Math.min(t,P5[7][0])),y=Y(pv5(t));
 r+=chagok(x,y+30,.62,{t,n:3,sh:false,face:got?'joy':'smile',rot:Math.sin(t*9)*6});
 [1,2,3].forEach(i=>{const u=(t-S5[i])/.95;if(u>0&&u<1){const X0=X(S5[i]),y0=Y(SV[i]);for(let q=0;q<9;q++)r+=coin(X0+Math.cos(q*.8)*230*eo(u),y0+Math.sin(q*.8)*110*eo(u)+u*u*320,1,Math.cos(u*13+q));r+=g(`translate(${cl(X0,330,760)} ${y0-128-eo(u)*36}) scale(${spr(u*4)})`,rc(-210,-58,420,112,GOLD,56,st('#fff',7))+tx(0,28,'+'+n0(G5[i])+'원',82,'#3a2700'),1-sg(u,.8,1))}});
 r+=g('translate(540 1385)',rc(-440,-62,880,120,NV,40)+tx(0,26,'칸마다 따로 번 돈  <tspan fill="#ffd54a">'+(got?'+':'')+n0(got)+'원</tspan>',64));return r}
// 6 · 다섯 달 실제 계좌 그래프
function s6(t){const u=sg(t,A(6)-.05,AE(6,.72)),q=eio(u),nI=q*(H.length-1),i0=Math.floor(nI),X=i=>110+i/(H.length-1)*860,Y=v=>1190-v/TOT*590,val=(i,c)=>lp(H[Math.floor(i)][c],H[Math.min(H.length-1,Math.floor(i)+1)][c],i%1);let a='',b='';for(let i=0;i<=i0;i++){a+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(H[i][1]).toFixed(1);b+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(H[i][2]).toFixed(1)}a+=`L${X(nI)} ${Y(val(nI,1))}`;b+=`L${X(nI)} ${Y(val(nI,2))}`;
 let r=rc(0,380,1080,1080,'#0c1430')+ph(`M110 1190 H1000`,'none',st('#5b6ca6',5))+ph(a+`L${X(nI)} 1190 L110 1190Z`,RED,'opacity=".28"')+ph(b,'none',st('#46c08d',9))+ph(a,'none',st('#ff5a4e',20));
 for(let i=0;i<14;i++){const w=((t*1.2+i*.137)%1);if(u<1||t<AE(6)+.6)r+=coin(X(nI)+Math.cos(i*2.4)*w*260,Y(val(nI,1))-Math.sin(w*3.14)*190+w*w*260,.85,Math.cos(w*14+i))}
 r+=chagok(cl(X(nI),190,880),Y(val(nI,1))-4,.95,{t,n:3,sh:false,face:'joy',rot:Math.sin(t*10)*7});
 r+=g('translate(300 570)',rc(-230,-118,460,206,'#1b2a5e',34)+rc(-196,-78,44,12,'#ff5a4e',6)+`<text x="-134" y="-56" font-size="42" font-weight="900" fill="#fff" letter-spacing="-1">팔아서 번 돈</text>`+rc(-196,2,44,12,'#46c08d',6)+`<text x="-134" y="24" font-size="42" font-weight="900" fill="#fff" letter-spacing="-1">못 판 것까지</text>`+(u>=1?`<text x="-134" y="70" font-size="36" font-weight="900" fill="#7fe0b5">+${n0(ACC)}원</text>`:''));
 r+=tx(160,1420,'7월 31일',38,'#aab6d8')+tx(890,1420,'12월 30일',38,'#aab6d8');return r}
// 7 · 다시 온 문자, 차곡이가 막는다
function s7(t){let r=rc(0,380,1080,1080,'#23408f')+ray(540,900,1300,14,'#ffffff',t*14,.07);const u=t-A(7),k=sg(u,.35,.75);r+=g(`translate(${lp(0,-120,k)} ${lp(0,60,k)})`,bigPhone(t,{y:960,s:.8,all:1,rot:lp(0,-14,eo(k)),v:1-k}));if(u>.2)r+=chagok(lp(1300,800,eo((u-.2)/.35)),1430,1.5,{t,n:3,face:'talk',lx:-1,rot:u<.7?-14:0});
 if(u>.6)r+=g(`translate(600 580) scale(${spr((u-.6)/.3)}) rotate(-4)`,rc(-420,-112,840,224,GOLD,56,st('#fff',10))+tx(0,42,'언제 팔 건데?',124,'#3a2700'));return r}
function draw(t){let c=1;for(let i=2;i<=7;i++)if(t>=A(i)-.1)c=i;let r='<clipPath id="sc"><rect x="0" y="380" width="1080" height="1080"/></clipPath><g clip-path="url(#sc)">';
 if(c===1){const z=1+.05*Math.sin(t*3);r+=rc(0,380,1080,1080,'#8f1d18')+ray(540,900,1300,18,'#ffb000',t*40,.22)+wave(540,900,t)+g(`translate(540 930) scale(${z*1.06}) translate(-540 -930)`,bigPhone(t,{y:1010}))}
 else r+=[0,0,s2,s3,s4,s5,s6,s7][c](t);r+='</g>';
 const cut=[2,3,4,5,6,7].reduce((a,i)=>Math.max(a,1-Math.abs(t-A(i)+.1)/.06),0);if(cut>0)r+=rc(0,380,1080,1080,'#fff','',`opacity="${cut*.7}"`);
 r+=subs(t,[[0,'이런 문자,','받아 보셨죠?',96],[A(2),'그래서 샀더니','산 순간부터 뚝!',92],[A(3),'사라는 말은 있는데','언제 팔라는 말은 없다',80],[A(4),'차곡이는 종목 대신',t>AE(4,.5)?'파는 값부터 정한다':'규칙이 있다',88],[A(5),t<AE(5,.45)?'2% 내리면':'2% 오르면',t<AE(5,.45)?'한 칸 더 사고':'그 칸만 판다!',96],[A(6),'다섯 달, 실제 계좌에서','팔아서 번 돈',92],[A(7),'당신은 언제 팔지','정해 두셨나요?',92]],[[0,['차곡 = 정한 규칙대로 사고파는 자동매매 프로그램 · 홍보 영상','종목 추천 아님 · 원금 손실이 날 수 있어요']],[A(5),['이해를 돕는 예시 · 한 칸에 10주 · 수수료·세금 빼기 전 값이에요','실제 간격은 설정에 따라 달라요']],[A(6),['7월 31일~12월 30일 실제 계좌 기준 · 미국 계좌 포함 · 원금은 계속 늘렸어요','과거 기록이며 미래 수익을 보장하지 않아요']],[A(7),['차곡 = 정한 규칙대로 사고파는 자동매매 프로그램','원금 손실이 날 수 있어요']]]);
 r+=endc(t,AE(7)+.3);
 const u6=(()=>{const i=eio(sg(t,A(6)-.05,AE(6,.72)))*(H.length-1),a=Math.floor(i);return lp(H[a][1],H[Math.min(H.length-1,a+1)][1],i%1)})(),hd={1:['오늘도 울리는','"지금 사세요!"','#fff'],2:['산 순간부터','떨어진다','#6db0ff'],3:['사라는 말만 있다','언제 팔아요?','#ffe14a'],4:['차곡이는','종목을 찍지 않는다','#ffe14a'],5:['내리면 사고','오르면 그 칸만 팔고','#ffe14a'],6:['다섯 달 동안 번 돈','+'+n0(c===6?u6:TOT)+'원',GOLD],7:['다섯 달 동안 번 돈','+'+n0(TOT)+'원',GOLD]}[c],shk=c===1?Math.sin(t*60)*5:0;
 r+=ph('M0 0 H1080 V400 Q540 440 0 400Z',NV)+g('translate(540 88)',rc(-215,-40,430,80,RED,40)+tx(0,17,'차곡 시리즈 1편',50))+tx(540,214,hd[0],70)+g(`translate(${540+shk} 344)`,tx(0,0,hd[1],c>=6?138:hd[1].length>9?100:128,hd[2]));return r}
