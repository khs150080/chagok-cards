const {b0,b1,b2,b3,b4,tr,ba,n1,bb,swp,m1,m2,m3,s6,bc,bd,b8}=T;
function room(t,o={}){const day=o.day||0,sky=day<.6?mix('#7cc4f5','#ffb26b',day/.6):mix('#ffb26b','#1c2350',(day-.6)/.4),wall=o.light?'#7d9fd6':mix('#33425f','#1c2438',day);let r=rc(-200,-200,1480,2400,wall)+rc(-200,1500,1480,700,mix('#6b4c3a','#3a2a26',day))+rc(-200,1488,1480,16,mix('#8a6650','#4d382f',day));
 r+='<g transform="translate(-34 120) scale(.96)">'+rc(90,430,330,360,'#e9edf5',14)+`<clipPath id="win"><rect x="108" y="448" width="294" height="324" rx="6"/></clipPath><g clip-path="url(#win)">`+rc(108,448,294,324,sky)+el(170+day*220,520+Math.pow(day*1.4,2)*150,38,38,mix('#fff3b0','#ff7a3d',day))+(day>.8?[[150,500],[250,480],[340,560],[210,620]].map(p=>el(p[0],p[1],4,4,'#fff',`opacity="${(day-.8)*5}"`)).join(''):'')+el(180,800,150,70,mix('#6fbf73','#26384a',day))+el(360,810,140,90,mix('#58a862','#1e2f40',day))+'</g>'+rc(249,448,12,324,'#e9edf5')+rc(108,602,294,12,'#e9edf5')+'</g>';
 const h=o.clk||0;r+='<g transform="translate(20 70)">'+el(860,560,92,92,'#fff')+el(860,560,80,80,'#f3f5fa')+ph(`M860 560 L${860+40*Math.sin(h/2)} ${560-40*Math.cos(h/2)}`,'none',st('#1d2330',12))+ph(`M860 560 L${860+60*Math.sin(h*6)} ${560-60*Math.cos(h*6)}`,'none',st('#ff5a4e',8))+el(860,560,9,9,'#1d2330')+'</g>';return r}
const desk=()=>rc(130,1290,820,46,'#b98256',12)+rc(180,1336,46,260,'#8d603d',8)+rc(854,1336,46,260,'#8d603d',8);
const laptop=(x,t)=>g(`translate(${x} 1290)`,ph('M-170 0 L-148 -196 Q-146 -212 -130 -212 L130 -212 Q146 -212 148 -196 L170 0Z','#c9d0dc')+ph('M-150 -4 L-130 -196 L130 -196 L150 -4Z','#aeb7c6')+el(0,-104,20,20,'#e6ebf3')+rc(-190,-6,380,14,'#dfe4ec',7));
function dadSit(t,x,o={}){return man('dad',x,1420,1.18,{glass:'chart',sh:false,aL:[-46,-250],aR:[46,-250],hy:14+Math.sin(t*2)*3,hx:0,...o,t})}
const glow=(x,t)=>el(x,1010,330,270,'url(#gb)',`opacity="${.75+.2*Math.sin(t*9)}"`);
function swing(u,t){const a=Math.sin(u*2.5-1.2)*.33;let R=rc(-700,-100,2600,2200,'url(#day)')+el(840,480,120,120,'#fff6c4')+el(840,480,190,190,'#fff6c4','opacity=".35"');
  const cd=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,90,42,'#fff')+el(-60,14,60,32,'#fff')+el(64,14,66,34,'#fff')+el(10,-28,54,44,'#fff'),.95);R+=cd(200+u*14,560,1.1)+cd(620+u*9,700,.75);
  R+=el(180,1360,520,260,'#8fd18a')+el(900,1380,560,300,'#7bc67a')+rc(-700,1430,2600,800,'#5fb563')+el(540,1450,1600,60,'#6cc06f');
  R+=rc(60,1060,46,330,'#8a5a3a')+el(84,980,160,150,'#4fa457')+el(20,1060,100,90,'#479a50')+el(150,1070,100,84,'#5bb263');
  for(let i=0;i<9;i++)R+=el(60+i*127,1640+((i*53)%120),12,12,['#fff','#ffd54a','#ff8fa3'][i%3])+el(60+i*127,1640+((i*53)%120),5,5,'#f5a623');
  R+=ph('M300 1600 L410 640 M520 1600 L410 640 M860 1600 L960 640 M1060 1600 L960 640','none',st('#d8483f',24))+ph('M390 640 H980','none',st('#e85a50',30));
  const ox=700,L=640,kx=ox+Math.sin(a)*L,ky=650+Math.cos(a)*L;
  const pushA=cl(-a/.5);R+=man('dad',315,1640,1.12,{t,face:'joy',aL:[-20+pushA*10,-300],aR:[118+(1-pushA)*70,-300-(1-pushA)*18],rot:(1-pushA)*5});
  R+=ph(`M${ox-52} 650 L${kx-52} ${ky-20} M${ox+52} 650 L${kx+52} ${ky-20}`,'none',st('#7a8496',8));
  R+=g(`rotate(${-a*57.3*.55} ${kx} ${ky})`,rc(kx-76,ky-8,152,22,'#7a4b2c',8)+man('kid',kx,ky+82,1.1,{t,sit:1,sh:false,face:'joy',aL:[-66,-196],aR:[66,-196],hy:-2}));
  for(let i=0;i<5;i++){const k=((u*.7+i*.23)%1);R+=g(`translate(${kx-110+i*62} ${ky-330-k*170}) scale(${.6+.5*Math.sin(k*3.14)})`,ph('M0 14 C-34 -14 -18 -38 0 -20 C18 -38 34 -14 0 14Z','#ff5f7e'),Math.sin(k*3.14)*sg(u,.6,1.2))}
  return R}
function park(){return rc(-100,-100,1280,2200,'url(#day)')+el(220,520,110,110,'#fff6c4')+el(220,520,170,170,'#fff6c4','opacity=".35"')+el(180,1360,520,260,'#8fd18a')+el(900,1380,560,300,'#7bc67a')+rc(-100,1430,1280,800,'#5fb563')+rc(960,1060,46,330,'#8a5a3a')+el(984,980,160,150,'#4fa457')+el(920,1060,100,90,'#479a50')}
function play(u,t){const k=(u*1.05)%2,f=k<1?k:2-k,x=lp(400,740,f),y=1120-Math.sin(f*Math.PI)*330;return park()+man('dad',250,1640,1.12,{t,face:'joy',aL:[-40,-190],aR:[120,-310-(k>1.75||k<.25?40:0)],rot:3})+man('kid',860,1640,1.25,{t,face:'joy',aL:[-80,-200-(Math.abs(k-1)<.25?26:0)],aR:[60,-120]})+g(`translate(${x} ${y}) rotate(${u*260})`,el(0,0,46,46,'#ff7a45')+ph('M-46 0 h92 M0 -46 v92 M-32 -32 q32 32 0 64 M32 -32 q-32 32 0 64','none',st('#7a3014',5)))}
function lunch(u,t){let R=rc(-100,-100,1280,2200,'#ffe3b8')+rc(-100,1380,1280,900,'#d9a066');for(let i=0;i<9;i++)R+=rc(-60+i*150,-100,70,1480,'#ffd9a0',0,'opacity=".6"');
 R+=rc(415,640,250,210,'#fff',16)+rc(431,656,218,178,'#8fd2ff',8)+el(600,700,28,28,'#fff6c4')+rc(535,656,10,178,'#fff');
 const ch=o=>Math.abs(Math.sin(u*7+o));
 R+=man('dad',300,1580,1.15,{t,sh:false,face:'joy',aL:[-60,-215],aR:[52,-235-ch(0)*42],hy:ch(0)*4})+man('kid',780,1460,1.3,{t,sh:false,face:ch(1)>.5?'joy':'talk',aL:[-46,-118-ch(1)*42],aR:[62,-118],hy:ch(1)*4});
 R+=rc(90,1330,900,56,'#a86a3a',18)+rc(150,1386,50,330,'#8a5430')+rc(880,1386,50,330,'#8a5430');
 const bowl=(x,c)=>ph(`M${x-78} 1298 Q${x-60} 1352 ${x} 1352 Q${x+60} 1352 ${x+78} 1298Z`,c)+el(x,1296,78,20,'#fff8ea')+el(x,1290,60,20,'#ffffff');
 R+=bowl(310,'#e8423a')+bowl(780,'#2f7de1')+el(550,1318,120,26,'#fff')+el(520,1296,36,24,'#c9682f')+el(575,1298,40,24,'#d97a3a')+el(548,1280,36,22,'#e08a45');
 for(const x of[310,550,780])for(let i=0;i<2;i++){const k=(u*.6+i*.5+x*.01)%1;R+=ph(`M${x-14+i*28} ${1262-k*90} q14 -20 0 -40 q-14 -20 0 -40`,'none',st('#fff',9)+` opacity="${Math.sin(k*3.14)*.8}"`)}return R}
const PX=[0,1,2,1,2,1,0,1,0,1,2,3,2,1,2,1];
function desk2(t){const u=t-m1;let R=rc(0,1130,1080,790,'#121a2b')+rc(0,1130,1080,14,'#ffd54a')+rc(40,1290,560,420,'#0b1120',26,st('#3b4966',8));for(let i=0;i<4;i++)R+=ph(`M66 ${1360+i*92} H574`,'none','stroke="#25304a" stroke-width="4" stroke-dasharray="8 12"');
 const Y=i=>1360+PX[i%16]*92,pr=u*2.3,i0=Math.floor(pr),X=i=>500-(pr-i)*92;let d='';for(let i=Math.max(0,i0-5);i<=i0;i++)d+=(d?' L':'M')+X(i)+' '+Y(i);const q=pr-i0,ey=lp(Y(i0),Y(i0+1),eio(q));d+=` L500 ${ey}`;
 R+=`<clipPath id="scr"><rect x="46" y="1296" width="548" height="408" rx="22"/></clipPath><g clip-path="url(#scr)">`+ph(d,'none',st('#ffd54a',11))+el(500,ey,16,16,'#fff');let n=1;
 for(let i=1;i<=i0;i++){const buy=PX[i%16]>PX[(i-1)%16];n=1+PX[i%16];if(X(i)>60)R+=g(`translate(${X(i)} ${Y(i)+(buy?42:-42)}) scale(${spr((pr-i)*1.6)})`,rc(-38,-25,76,50,buy?'#e8423a':'#2f7de1',14)+tx(0,14,buy?'삼':'팖',38))}R+='</g>';
 return R+chagok(830,1690,1.6,{t,n:n+1,lx:-1,ly:-.3,sy:1+.05*Math.exp(-q*5),sx:1-.04*Math.exp(-q*5)})+g('translate(830 1778)',rc(-195,-42,390,84,'#e8423a',42)+tx(0,17,'차곡이 자동매매 중',45))}
const bball=(x,y)=>g(`translate(${x} ${y})`,el(0,0,40,40,'#ff7a45')+ph('M-40 0 h80 M0 -40 v80 M-28 -28 q28 28 0 56 M28 -28 q-28 28 0 56','none',st('#7a3014',4)));
const chair=(a,b)=>el(480,1500,190,18,'#000','opacity=".25"')+rc(360,900,240,420,a,60)+rc(462,1300,36,190,b)+ph('M380 1496 h200','none',st(b,22));
function past(t){let N_='';const la=sg(t,b3-1.35,b3-.1),day=la*.56,clk=1.047+la*2.094,tb=(a,k)=>t>a&&t<a+D[k];let R=room(t,{day,clk})+chair('#20283a','#161c29')+glow(480,t)+dadSit(t,480,{face:tb(b2,'b2')||tb(b4,'b4')?'talk':'flat',id:'a'})+desk()+laptop(480,t);
 for(let i=0;i<16;i++){const a=i*.62+.2,k=(t-a)/1.2;if(k>0&&k<1)N_+=tx(480+[-215,215,-250,235][i%4],1130-k*170,['−2.1%','−1.4%','+0.8%','−3.2%'][i%4],66,i%4===2?'#ff6b5f':'#5fb0ff',`opacity="${Math.sin(k*3.14)}"`)}
 const s1=t<b3-1.35;R+=s1?man('kid',870,1590,1.22,{t,face:tb(b1,'b1')?'talk':t<b2+.4?'flat':'sad',lx:-1,ly:-.6,aL:[-70,-(t<b2?235+Math.sin(t*9)*12:170)],rot:Math.sin(t*6)*1.5}):man('kid',870,1590,1.22,{t,sit:-1,face:tb(b3,'b3')?'talk':'sad',lx:-1,ly:-.5,tilt:-6});
 R+=bball(s1?985:700,1575);
 return `<g filter="url(#old)">`+rc(0,0,1080,1920,'#1c2438')+cam(R,1.06+.03*Math.sin(t*.5),540,1010)+'</g>'+cam(N_,1.06+.03*Math.sin(t*.5),540,1010)+bub(800,1095,770,860,['아빠, 놀자!'],t<b2+.3?(t-b1+.2)/.35:0)+bub(420,900,360,690,['잠깐만…','이것만 보고'],s1?(t-b2)/.35:0)+bub(790,1200,760,985,['아빠… 아직도?'],t<b4+.3?(t-b3)/.35:0,{z:60})+bub(420,900,350,740,['잠깐만…'],(t-b4)/.35)}
const tag=(s,c)=>g('translate(540 252)',rc(-120,-46,240,84,c,42)+tx(0,16,s,56));
function draw(t){
 if(t<tr)return past(t)+tag('과거','#5b6474')+tx(540,392,'아빠의 주식',108,'#fff',out('#1a1d24',18))+top_();
 if(t<n1){const u=t-tr,k=eio(u/.4);return past(tr-.01)+g(`translate(${1080*(1-k)} 0)`,rc(0,0,1080,1920,'#e8423a')+rc(-40,0,40,1920,'#ffd54a')+g(`translate(540 760) scale(${spr((u-.3)/.5)})`,rc(-170,-62,340,116,'#fff',58)+tx(0,20,'현재',78,'#e8423a')+tx(0,210,'아빠의 주식',156,'#fff'))+chagok(540,1500-Math.abs(Math.sin(u*7))*60,2,{t,face:'joy'}))}
 if(t<m1){const u=t-n1,go=t>swp,k=ei(sg(t,swp+.15,swp+1.05)),jp=sg(t,swp+.1,swp+.6),ts=t-swp-.6;let R=room(t,{day:.02,clk:9.425,light:1})+chair('#33405e','#222b40');
  const cx=lp(-140,205,cl(u/.95)),hop=Math.abs(Math.sin(cl(u/.95)*Math.PI*3))*90;
  if(!go)R+=man('dad',480,1420,1.18,{t,sh:false,face:u>.9?'joy':'flat',lx:u>.5?-1:0,aL:[-46,-250],aR:[46,-250]});
  if(jp>=1)R+=chagok(480,1200+Math.sin(ts*16)*10*Math.exp(-ts*5),1.8,{t,sh:false,face:'joy'});
  R+=desk()+laptop(480,t);
  if(go)R+=man('dad',lp(640,1500,k),1610,1.15,{t,face:'joy',walk:t*17,aR:[110,-190],aL:[-80,-170]});
  R+=man('kid',870+k*760,1610,1.22,{t,face:'joy',walk:go?t*20:0,hy:-Math.abs(Math.sin(u*8))*8,aL:[-72,-165],aR:[74,go?-150:-230-Math.sin(u*14)*14]});
  if(jp<1)R+=chagok(lp(cx,480,eio(jp)),lp(1590-hop,1200,jp)-Math.sin(jp*Math.PI)*430,1.7,{t,lx:1,sh:jp<=0,face:t>bb&&t<bb+D.bb?'talk':'smile',rot:u<1?Math.sin(u*9)*3:0});
  if(!go)R+=bball(985,1590);
  if(ts>0)for(let i=0;i<3;i++){const q=(ts-i*.25)/.8;if(q>0&&q<1)R+=g(`translate(${480+[-230,240,-200][i]} ${1130-q*150})`,rc(-52,-34,104,68,i%2?'#2f7de1':'#e8423a',20)+tx(0,18,i%2?'팖':'삼',50),Math.sin(q*3.14))}
  return rc(0,0,1080,1920,'#7d9fd6')+cam(R,1.06,540,1010)+tag('현재','#e8423a')+tx(540,392,'아침 9시, 교대!',108,'#fff',out('#23365a',18))+bub(235,1330,320,1105,['9시! 이제','제가 할게요!'],t<swp+.1?(t-bb)/.35:0,{f:'#ff5a4e',c:'#fff'})+top_()}
 if(t<s6){const i=t<m2?0:t<m3?1:2,a=[m1,m2,m3][i],b=[m2,m3,s6][i],u=t-a,sc=[play,lunch,swing][i](u,t),hr=[10,12,14][i],mm=Math.floor(sg(t,a,b)*59),tm=`${hr>12?'오후 '+(hr-12):hr===12?'낮 12':'오전 '+hr}:${String(mm).padStart(2,'0')}`;
  let r=`<clipPath id="up"><rect width="1080" height="1130"/></clipPath><g clip-path="url(#up)">`+g(`translate(540 ${[640,745,700][i]}) scale(${[.84,.9,.68][i]}) translate(-${[540,540,600][i]} -${[1165,1150,1130][i]})`,(i===2?rc(-600,-900,2400,2400,'#4db4f2')+rc(-600,1430,2400,900,'#5fb563'):'')+sc)+'</g>'+desk2(t);
  const k=spr(u/.4);r+=g(`translate(540 1140) scale(${lp(.8,1,k)})`,rc(-215,-60,430,120,'#fff',60,st('#ffd54a',10))+tx(0,25,tm,72,'#16181d'))+g(`translate(540 270) scale(${k})`,tx(0,0,['공놀이하는 아빠','같이 밥 먹는 아빠','놀이터 간 아빠'][i],94,'#fff',out('#1b3a5a',20)));
  if(i===2)r+=bub(700,560,740,400,['오늘 진짜 재밌다!'],(t-bd)/.35,{z:58});
  const w=1-eo(u/.25);return r+(w>0?rc(0,0,1080,1130,'#fff',0,`opacity="${w}"`):'')+top_(i===1?'#4a3216':'#fff')}
 {const u=t-s6;let R=rc(-100,-100,1280,2200,'url(#sun)')+el(540,1190,210,210,'#fff0b8')+el(540,1190,300,300,'#ffe29a','opacity=".35"')+el(150,1420,480,190,'#5a3558')+el(920,1420,560,230,'#4a2c50')+rc(-100,1400,1280,900,'#2e1d38');
  const w=u*7,bx=-30+u*9;R+=ph(`M${430+bx} 1560 L${330+bx} 1820 L${480+bx} 1820Z M${650+bx} 1560 L${680+bx} 1740 L${760+bx} 1740Z`,'#1d1226','opacity=".5"');
  const sil=`<g filter="url(#sil)">`+man('dad',455+bx,1560+Math.abs(Math.sin(w/2))*-7,1.02,{t:1,walk:w,sh:false,face:'joy',glass:'',aR:[118,-190]})+man('kid',650+bx,1560+Math.abs(Math.sin(w/2+.8))*-10,1.12,{t:1,walk:w+1,sh:false,face:'joy',aL:[-88,-158],aR:[66,-105+Math.sin(w)*12]})+'</g>';
  R+=sil;r=cam(R,1.04,540,1100);
  const k1=eo(sg(t,b8,b8+.4)),k2=eo(sg(t,b8+D.b8*.52,b8+D.b8*.52+.4));
  r+=tx(540,390+(1-k1)*30,'주식은 차곡이가',92,'#fff',`opacity="${k1}"`)+tx(540,520+(1-k2)*30,'아빠는 아이랑',112,'#ffd54a',`opacity="${k2}"`);
  const k3=spr(sg(t,b8+D.b8,b8+D.b8+.6));if(k3>0)r+=g(`translate(540 700) scale(${k3})`,rc(-370,-58,740,116,'#e8423a',58)+tx(0,22,(VER==='rl'?"댓글에 '차곡' 남겨 주세요":'차곡 · 주식 자동매매'),58));
  const w0=1-eo(sg(u,0,.4));return r+(w0>0?rc(0,0,1080,1920,'#ffe9b0',0,`opacity="${w0}"`):'')+top_()}
}
const bg=()=>rc(0,0,1080,1920,'#1c2438');
