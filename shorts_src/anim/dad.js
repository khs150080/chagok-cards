const {b1,b2,b3,b4,go,b5,push,s4,b6,s5,b7,s6,b8}=T;
function room(t,o={}){const day=o.day||0,sky=day<.6?mix('#7cc4f5','#ffb26b',day/.6):mix('#ffb26b','#1c2350',(day-.6)/.4),wall=mix('#33425f','#1c2438',day);let r=rc(-200,-200,1480,2400,wall)+rc(-200,1500,1480,700,mix('#6b4c3a','#3a2a26',day))+rc(-200,1488,1480,16,mix('#8a6650','#4d382f',day));
 r+='<g transform="translate(-34 120) scale(.96)">'+rc(90,430,330,360,'#e9edf5',14)+`<clipPath id="win"><rect x="108" y="448" width="294" height="324" rx="6"/></clipPath><g clip-path="url(#win)">`+rc(108,448,294,324,sky)+el(170+day*220,520+Math.pow(day*1.4,2)*150,38,38,mix('#fff3b0','#ff7a3d',day))+(day>.8?[[150,500],[250,480],[340,560],[210,620]].map(p=>el(p[0],p[1],4,4,'#fff',`opacity="${(day-.8)*5}"`)).join(''):'')+el(180,800,150,70,mix('#6fbf73','#26384a',day))+el(360,810,140,90,mix('#58a862','#1e2f40',day))+'</g>'+rc(249,448,12,324,'#e9edf5')+rc(108,602,294,12,'#e9edf5')+'</g>';
 const h=o.clk||0;r+='<g transform="translate(20 70)">'+el(860,560,92,92,'#fff')+el(860,560,80,80,'#f3f5fa')+ph(`M860 560 L${860+40*Math.sin(h/2)} ${560-40*Math.cos(h/2)}`,'none',st('#1d2330',12))+ph(`M860 560 L${860+60*Math.sin(h*6)} ${560-60*Math.cos(h*6)}`,'none',st('#ff5a4e',8))+el(860,560,9,9,'#1d2330')+'</g>';return r}
const desk=()=>rc(130,1290,820,46,'#b98256',12)+rc(180,1336,46,260,'#8d603d',8)+rc(854,1336,46,260,'#8d603d',8);
const laptop=(x,t)=>g(`translate(${x} 1290)`,ph('M-170 0 L-148 -196 Q-146 -212 -130 -212 L130 -212 Q146 -212 148 -196 L170 0Z','#c9d0dc')+ph('M-150 -4 L-130 -196 L130 -196 L150 -4Z','#aeb7c6')+el(0,-104,20,20,'#e6ebf3')+rc(-190,-6,380,14,'#dfe4ec',7));
function dadSit(t,x,o={}){return man('dad',x,1420,1.18,{glass:'chart',sh:false,aL:[-46,-250],aR:[46,-250],hy:14+Math.sin(t*2)*3,hx:0,...o,t})}
const glow=(x,t)=>el(x,1010,330,270,'url(#gb)',`opacity="${.75+.2*Math.sin(t*9)}"`);
function draw(t){
 let r='';
 if(t<s4){const lapse=sg(t,b3-1.5,b3-.1),day=lapse*.56,clk=1.047+lapse*2.094;
  const thud=t>go+.42?Math.exp(-(t-go-.42)*7)*Math.sin((t-go)*60)*16:0,pk=t>push?ei(sg(t,push,push+.75)):0;
  const dx=pk*1000,talk2=t>b2&&t<b2+D.b2,talk4=t>b4&&t<b4+D.b4;
  let R=room(t,{day,clk});
  R+=el(480+dx,1500,190,18,'#000','opacity=".25"')+rc(360+dx,900,240,420,'#20283a',60)+rc(462+dx,1300,36,190,'#161c29')+ph(`M${380+dx} 1496 h200`,'none',st('#161c29',22));
  if(!pk)R+=glow(480,t);R+=dadSit(t,480+dx,{face:t>go+.42?'sad':talk2||talk4?'talk':'flat',id:'a',rot:pk*10,tilt:t>go+.42&&!pk?-8:0,glass:pk>.05?'':'chart'});
  R+=desk()+laptop(480,t);
  // 등락 숫자가 노트북에서 톡톡
  if(t<go)for(let i=0;i<14;i++){const a=i*.75+.3,k=(t-a)/1.2;if(k>0&&k<1)R+=tx(480+[-215,215,-250,235][i%4],1130-k*170,['−2%','−1%','+1%','−3%'][i%4],52,i%4===2?'#ff6b5f':'#5fb0ff',`opacity="${Math.sin(k*3.14)}"`)}
  // 아이
  const kw=pk>0;R+= t<b3-1.5||kw? man('kid',870+(kw?ei(sg(t,push+.1,push+.8))*900:0),1590,1.22,{t,face:kw?'joy':t>b1&&t<b1+D.b1?'talk':t<b2+.4?'flat':'sad',lx:-1,ly:-.6,aL:[-70,-(t<b2?235+Math.sin(t*9)*12:170)],walk:kw?t*22:0,rot:Math.sin(t*6)*1.5})
   : man('kid',870,1560+30*eo(sg(t,b3-1.4,b3-1)),1.22,{t,sit:-1,face:t>b3&&t<b3+D.b3?'talk':'sad',lx:-1,ly:-.5,tilt:-6});
  if(!kw)R+=g(`translate(${t<b3-1.5?985:700} 1575) rotate(${t<b3-1.5?0:t*0})`,el(0,0,40,40,'#ff7a45')+ph('M-40 0 h80 M0 -40 v80 M-28 -28 q28 28 0 56 M28 -28 q-28 28 0 56','none',st('#7a3014',4)));
  // 차곡이 착지
  if(t>go){const k=sg(t,go,go+.42),y=lp(-300,1078,ei(k)*.35+k*.65),q=t>go+.42?Math.exp(-(t-go-.42)*6)*Math.cos((t-go-.42)*22):0,mv=eio(sg(t,push-.25,push+.15));
   R+=chagok(480+mv*30,y,1.75,{t,sx:1+q*.22,sy:1-q*.25,face:t>b5&&t<b5+D.b5?'talk':t>push?'joy':'smile',rot:mv*(1-sg(t,push+.3,push+.6))*16,lx:t>push?1:0,sh:false})}
  r+=cam(R,1.06+.03*Math.sin(t*.5),540,1010,thud*.4,thud);
  const hd=t<b3-1.5?['하루 종일','주식만 보는 아빠']:t<go?['두 시간째','"잠깐만"']:null;
  if(hd)r+=tx(540,268,hd[0],74,'#fff',out('#0d1220',14))+tx(540,366,hd[1],96,'#ffd54a',out('#0d1220',16));
  r+=bub(800,1095,770,860,['아빠, 놀자!'],t<b2+.35?(t-b1+.25)/.35:0)+bub(420,900,360,690,['잠깐만…','이것만 보고'],t<b3-1.5?(t-b2)/.35:0)+bub(790,1200,760,985,['아빠… 아직도?'],t<b4+.3?(t-b3)/.35:0,{z:60})+bub(420,900,350,740,['잠깐만…'],t<go+.35?(t-b4)/.35:0)+bub(560,800,600,560,['제가 볼게요!','다녀오세요~'],t<push+.8?(t-b5)/.35:0,{f:'#ff5a4e',c:'#fff'});
  return bg()+r+top_()}
 if(t<s5){const u=t-s4,dd=s5-s4;let R=rc(0,0,1080,1920,'#121a2b')+rc(0,1500,1080,420,'#2a2030');
  // 큰 화면
  R+=rc(70,470,940,720,'#0b1120',36,st('#3b4966',10))+rc(500,1195,80,70,'#3b4966')+rc(400,1258,280,20,'#3b4966',10);
  const Y=[620,760,900,1040],P=[0,1,2,1,2,1,0],X=i=>150+i*125;for(let i=0;i<4;i++)R+=ph(`M110 ${Y[i]} H970`,'none','stroke="#25304a" stroke-width="4" stroke-dasharray="10 14"');
  const pr=cl((u-.2)/(dd-1.0))*6,i0=Math.floor(pr),fr=pr-i0,pt=i=>[X(i),Y[P[i]]+ (0)];let d=`M${pt(0)}`;for(let i=1;i<=i0;i++)d+=` L${pt(i)}`;let e=pt(i0);if(i0<6){const q=pt(i0+1);e=[lp(e[0],q[0],eio(fr)),lp(e[1],q[1],eio(fr))];d+=` L${e}`}
  R+=ph(d,'none',st('#ffd54a',14))+el(e[0],e[1],20,20,'#fff');
  let n=1;for(let i=1;i<=i0;i++){const buy=P[i]>P[i-1],p=pt(i),k=spr((pr-i)*1.6);n+=buy?1:-1;R+=g(`translate(${p[0]} ${p[1]+(buy?84:-84)}) scale(${k})`,rc(-52,-34,104,68,buy?'#e8423a':'#2f7de1',20)+tx(0,18,buy?'삼':'팖',50))}
  const near=i0>0?cl(1-(pr-i0)*2.4):0;
  R+=chagok(540,1500,2.0,{t,n:n+1,ly:-.9,lx:cl((e[0]-540)/300,-1,1),sy:1+near*.06,sx:1-near*.05,face:'smile'});
  R+=tx(540,268,'떨어지면 하나 사고',78,'#fff')+tx(540,372,'오르면 하나 팔고',78,'#ffd54a');
  R+=g(`translate(540 1640) scale(${spr(sg(u,.3,.8))})`,rc(-330,-52,660,104,'#000',52,'opacity=".45"')+tx(0,20,'정해 둔 규칙대로 자동매매',54));
  const w=1-eo(sg(u,0,.25));return R+(w>0?rc(0,0,1080,1920,'#fff',0,`opacity="${w}"`):'')+top_()}
 if(t<s6){const u=t-s5,a=Math.sin(u*2.5-1.2)*.33;let R=rc(-100,-100,1280,2200,'url(#day)')+el(840,480,120,120,'#fff6c4')+el(840,480,190,190,'#fff6c4','opacity=".35"');
  const cd=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,90,42,'#fff')+el(-60,14,60,32,'#fff')+el(64,14,66,34,'#fff')+el(10,-28,54,44,'#fff'),.95);R+=cd(200+u*14,560,1.1)+cd(620+u*9,700,.75);
  R+=el(180,1360,520,260,'#8fd18a')+el(900,1380,560,300,'#7bc67a')+rc(-100,1430,1280,800,'#5fb563')+el(540,1450,900,60,'#6cc06f');
  R+=rc(60,1060,46,330,'#8a5a3a')+el(84,980,160,150,'#4fa457')+el(20,1060,100,90,'#479a50')+el(150,1070,100,84,'#5bb263');
  for(let i=0;i<9;i++)R+=el(60+i*127,1640+((i*53)%120),12,12,['#fff','#ffd54a','#ff8fa3'][i%3])+el(60+i*127,1640+((i*53)%120),5,5,'#f5a623');
  R+=ph('M300 1600 L410 640 M520 1600 L410 640 M860 1600 L960 640 M1060 1600 L960 640','none',st('#d8483f',24))+ph('M390 640 H980','none',st('#e85a50',30));
  const ox=700,L=640,kx=ox+Math.sin(a)*L,ky=650+Math.cos(a)*L;
  const pushA=cl(-a/.5);R+=man('dad',315,1640,1.12,{t,face:'joy',aL:[-20+pushA*10,-300],aR:[118+(1-pushA)*70,-300-(1-pushA)*18],rot:(1-pushA)*5});
  R+=ph(`M${ox-52} 650 L${kx-52} ${ky-20} M${ox+52} 650 L${kx+52} ${ky-20}`,'none',st('#7a8496',8));
  R+=g(`rotate(${-a*57.3*.55} ${kx} ${ky})`,rc(kx-76,ky-8,152,22,'#7a4b2c',8)+man('kid',kx,ky+82,1.1,{t,sit:1,sh:false,face:'joy',aL:[-66,-196],aR:[66,-196],hy:-2}));
  for(let i=0;i<5;i++){const k=((u*.7+i*.23)%1);R+=g(`translate(${kx-110+i*62} ${ky-330-k*170}) scale(${.6+.5*Math.sin(k*3.14)})`,ph('M0 14 C-34 -14 -18 -38 0 -20 C18 -38 34 -14 0 14Z','#ff5f7e'),Math.sin(k*3.14)*sg(u,.6,1.2))}
  r=cam(R,1+u*.012,560,1050)+bub(kx+10,ky-300,690,500,['우와! 아빠 얼굴','오랜만이다!'],(t-b7)/.35,{z:70});
  const w=1-eo(sg(u,0,.35));return r+(w>0?rc(0,0,1080,1920,'#fff',0,`opacity="${w}"`):'')+top_('#1b2a3a')}
 {const u=t-s6;let R=rc(-100,-100,1280,2200,'url(#sun)')+el(540,1190,210,210,'#fff0b8')+el(540,1190,300,300,'#ffe29a','opacity=".35"')+el(150,1420,480,190,'#5a3558')+el(920,1420,560,230,'#4a2c50')+rc(-100,1400,1280,900,'#2e1d38');
  const w=u*7,bx=-30+u*9;R+=ph(`M${430+bx} 1560 L${330+bx} 1820 L${480+bx} 1820Z M${650+bx} 1560 L${680+bx} 1740 L${760+bx} 1740Z`,'#1d1226','opacity=".5"');
  const sil=`<g filter="url(#sil)">`+man('dad',455+bx,1560+Math.abs(Math.sin(w/2))*-7,1.02,{t:1,walk:w,sh:false,face:'joy',glass:'',aR:[118,-190]})+man('kid',650+bx,1560+Math.abs(Math.sin(w/2+.8))*-10,1.12,{t:1,walk:w+1,sh:false,face:'joy',aL:[-88,-158],aR:[66,-105+Math.sin(w)*12]})+'</g>';
  R+=sil;r=cam(R,1.04,540,1100);
  const k1=eo(sg(t,b8,b8+.4)),k2=eo(sg(t,b8+D.b8*.52,b8+D.b8*.52+.4));
  r+=tx(540,390+(1-k1)*30,'주식은 차곡이가',92,'#fff',`opacity="${k1}"`)+tx(540,520+(1-k2)*30,'아빠는 아이랑',112,'#ffd54a',`opacity="${k2}"`);
  const k3=spr(sg(t,b8+D.b8,b8+D.b8+.6));if(k3>0)r+=g(`translate(540 700) scale(${k3})`,rc(-300,-58,600,116,'#e8423a',58)+tx(0,22,'차곡 · 주식 자동매매',58));
  const w0=1-eo(sg(u,0,.4));return r+(w0>0?rc(0,0,1080,1920,'#ffe9b0',0,`opacity="${w0}"`):'')+top_()}
}
const bg=()=>rc(0,0,1080,1920,'#1c2438');
