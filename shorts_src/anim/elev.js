// 10층에서 산 남자 · 화면은 늘 엘리베이터를 따라간다. 한 층 = 2%
const {u1,u2,u3,u4,u5,u6,u7,u8,u9,K,E:EV}=T,CB=1392,CT=600,CX=118,CW=672,FH=792,LX=934;
const fl=t=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,p]=K[i],[b,q]=K[i+1];return lp(p,q,eio((t-a)/(b-a)))};
const Y=(f,n)=>CB+(f-n)*FH,talk=(t,k)=>t>=T[k]&&t<T[k]+D[k];
const coin=(x,y,s=1,sx=1)=>g(`translate(${x} ${y}) scale(${s*sx} ${s})`,el(0,0,40,40,'#e79a00')+el(0,-3,40,40,'#ffd54a')+el(0,-3,30,30,'#ffbf1f')+tx(0,10,'원',34,'#7a4d00'));
const pr=n=>Math.round(10000*Math.pow(.98,10-n)/10)*10;
function world(f,t){let r=rc(0,0,1080,1920,'#25345f');for(let n=Math.floor(f)-2;n<=Math.ceil(f)+2;n++){if(n<1||n>12)continue;const y=Y(f,n),c=['#ffcf86','#a9dcff','#c9efb0','#ffc0cf'][((n%4)+4)%4];
  r+=rc(800,y-FH+26,280,FH-26,c)+rc(836,y-430,206,430,mix(c,'#6b4a2f',.55),10)+rc(850,y-416,178,416,mix(c,'#ffffff',.35),6)+el(1008,y-200,9,9,'#8a5a2a')
   +rc(828,y-596,226,128,n===10?'#e8323c':'#24365f',22)+tx(941,y-512,n+'층',78)
   +rc(0,y,1080,26,'#e9edf5')+rc(0,y+26,1080,10,'#8d99b8');
  r+=rc(0,y-FH+26,104,FH-26,'#1b2747')+[0,1,2,3].map(i=>rc(24,y-640+i*170,56,84,(i+n)%3?'#ffd98a':'#33467c',8)).join('')}
 return r+rc(104,0,700,1920,'#141d3a')+rc(446,0,8,1920,'#3b4b7d')+rc(470,0,8,1920,'#3b4b7d')+rc(104,0,10,1920,'#50619a')+rc(794,0,10,1920,'#50619a')}
function beard(x,y,s,k,t){if(k<=0)return'';return g(`translate(${x} ${y-424*s}) scale(${s})`,ph(`M-74 14 Q-80 ${70+40*k} ${-46} ${70+110*k} Q0 ${100+190*k} 46 ${70+110*k} Q80 ${70+40*k} 74 14 Q52 40 30 34 Q0 24 -30 34 Q-52 40 -74 14Z`,'#f4f6fb',st('#cfd6e6',5))+ph(`M-24 ${76+30*k} q8 40 2 ${70*k} M18 ${76+30*k} q-6 40 4 ${74*k}`,'none',st('#d5dcec',5))+el(0,49,20,7+4*Math.abs(Math.sin(t*2)),'#8a4a3a')+ph('M-56 -36 q18 -14 36 -2 M20 -38 q18 -12 36 4','none',st('#f4f6fb',13)),cl(k*3))}
function home(k,t){if(k<=0)return'';const p=i=>spr(k*4-i*.55);let r='';
 r+=g(`translate(0 ${-(1-cl(k*2))*260})`,ph(`M${CX+20} 742 Q${CX+336} 800 ${CX+652} 742`,'none',st('#e9edf5',6))+[[190,'#ff6b5f'],[290,'#ffd54a'],[560,'#6fc3ff'],[640,'#8be08b']].map(([x,c],i)=>{const y=760+26*Math.sin((x-118)/672*3.14),a=Math.sin(t*3+i)*5;return g(`translate(${x} ${y}) rotate(${a})`,i%2?ph('M-24 0 h48 l-4 62 h-17 l-3 -36 l-3 36 h-17Z',c):ph('M-34 6 L-16 0 h32 L34 6 L26 28 L17 24 V66 H-17 V24 L-26 28Z',c)+rc(-3,-12,6,16,'#b98256',2))}).join(''));
 r+=g(`translate(706 ${CB}) scale(${p(1)})`,rc(-46,-66,92,66,'#c9682f',10)+rc(-54,-78,108,20,'#dd7d40',8)+ph('M0 -78 V-190 M0 -120 Q-50 -130 -58 -176 Q-6 -176 0 -120 M0 -150 Q46 -164 52 -214 Q2 -206 0 -150','#4fb35a',st('#3b8f47',8)));
 r+=g(`translate(590 ${CB}) scale(${p(2)})`,ph('M-46 -86 L-34 0 H34 L46 -86Z','#fff')+rc(-48,-60,96,30,'#e8323c')+tx(0,-36,'라면',26)+el(0,-86,48,12,'#ffe9b8')+[0,1].map(i=>ph(`M${-14+i*28} ${-104-((t*40+i*30)%60)} q12 -16 0 -32 q-12 -16 0 -32`,'none',st('#fff',7)+' opacity=".55"')).join(''));
 r+=g(`translate(196 ${CB}) scale(${p(3)})`,rc(-58,-60,116,60,'#8d603d',8)+rc(-48,-52,96,20,'#a87850',4)+rc(-40,-150,80,90,'#2b3447',10)+rc(-32,-142,64,66,mix('#6fc3ff','#ffffff',.3+.3*Math.sin(t*11)),5)+ph('M-10 -150 L-28 -186 M10 -150 L28 -186','none',st('#2b3447',5)));
 return r}
function cab(t,f){const v=(fl(t+.03)-fl(t-.03))/.06,fall=t>u9+D.u9+.1,op=cl(sg(t,u3-.1,u3+.12)-sg(t,u3+D.u3-.05,u3+D.u3+.15)+sg(t,u7+D.u7*.45,u7+D.u7*.45+.3)-sg(t,u9,u9+D.u9*.9)),old=sg(t,u5+.5,u6+.4),hk=sg(t,u6-.1,u6+1.7);let r='';
 r+=ph(`M430 ${CT-40} V0 M494 ${CT-40} V0`,'none',st('#93a2cc',9));
 r+=rc(CX,CT-40,CW,CB-CT+66,'#aeb9d6',26)+rc(CX+20,CT+64,CW-40,CB-CT-64,'#f3ead8',10)+rc(CX+20,CT+64,CW-40,18,'#dfd2b8')+[1,2,3].map(i=>rc(CX+20+i*158,CT+82,5,CB-CT-82,'#e2d6bf')).join('')+rc(CX+20,CB-260,CW-40,14,'#c9a878',7)+el(CX+CW/2,CT+72,150,12,'#fffbe6');
 r+=rc(CX+176,CT-26,320,84,'#0c1226',18)+tx(CX+336,CT+38,`${v<-.15?'▼':v>.15?'▲':'●'} ${Math.round(f)}층`,62,v<-.15?'#5fb0ff':v>.15?'#ff6b5f':'#ffd54a');
 r+=rc(CX+CW-30,CT+64,34,CB-CT-64,'#fff0b8')+rc(CX+CW-32,CT+64,38,(CB-CT-64)*(1-op),'#e8423a',6);
 r+=home(hk,t);
 const x=t>u6-.2?lp(330,400,eio(sg(t,u6-.2,u6+.4))):330,s=1.16,ten=t>u7+D.u7*.45,at9=t>u3-.1&&t<u3+D.u3+.1;
 const face=fall?'sad':ten&&t<u8?'joy':t>u8?'talk':at9?'flat':v<-.6?'sad':'flat';
 const sh=fall?Math.sin(t*60)*7:0,up=fall?-60:0;
 const pt=t<u1+D.u1;  // 처음: 손을 들어 10층을 가리킨다
 r+=man('dad',x+sh,CB+up,s,{t,face,shirt:'#4d6fa8',lx:at9||ten?.9:pt?.5:.1,ly:pt?-.7:0,tilt:Math.sin(t*2)*1.5,aL:fall?[-120,-420]:null===0?0:[-92,-170],aR:fall?[120,-420]:pt?[128,-450+Math.sin(t*9)*8]:at9?[118,-300+Math.sin(t*16)*10]:t>u8&&t<u9?[60,-330]:ten?[118,-430]:[92,-170],hy:Math.sin(t*3)*3})+beard(x+sh,CB+up+Math.sin(t*3)*3*s,s,old,t);
 return r}
function riders(t,f){let r='',top='';for(const[a,n,b,sl]of EV){if(t<a-.55||(b<1e8&&t>b+1.6))continue;if(b>1e8&&t>u6+.3)continue;const sx=sl?716:570;let x,y,face='smile',o=1;
  if(t<a){x=LX;y=Y(f,n);o=sg(t,a-.55,a-.4);face='joy'}
  else if(t<a+.26){const k=sg(t,a,a+.26);x=lp(LX,sx,k);y=CB-Math.sin(k*Math.PI)*110}
  else if(t<b){x=sx;y=CB;if(b>1e8)o=1-sg(t,u6-.1,u6+.2)}
  else{const k=sg(t,b,b+.28);x=lp(sx,LX,k);y=(k<1?CB:Y(f,n+1))-Math.sin(k*Math.PI)*130;face='joy'}
  r+=g('',chagok(x,y-16,1.02,{t:t+n,n:3,face,lx:t<b?.3:0,rot:t>b?Math.sin(t*16)*5:0}),o);
  if(t>b){const k=(t-b)/1.0;if(k<1.2){const yy=Y(f,n+1);top+=coin(LX,yy-250-eo(k)*110,1.25*spr(k*4),Math.cos(k*13)||.1)+g(`translate(${LX} ${yy-420-eo(k)*70}) scale(${spr(k*3)})`,rc(-88,-44,176,76,'#ffe14a',38)+tx(0,14,'+2%',56,'#3a2700'),1-sg(k,.85,1.2))}}}
 return r+top}
const SUB=[['u1','10층에서 산 남자가','있습니다'],['u2','남자는','10층에서만 내립니다'],['u3','9층입니다','안 내립니다'],['u4','옆 사람은','한 층만 올라도 내립니다'],['u4b','동전을 챙겨서','또 탑니다'],['u5','그렇게 11월에만','94종목에서'],['u5b','판 주식으로 번 돈','+5,636,368원'],['u6','남자는 결국','살림을 차렸습니다'],['u7','마침내!','10층입니다!'],['u8','남자는','안 내립니다'],['u9','문이','닫힙니다']];
const ST=k=>k==='u4b'?u4+D.u4*.62:k==='u5b'?u5+D.u5*.42:T[k];
function draw(t){const f=fl(t),fall=t>u9+D.u9+.1,z=1+.05*sg(t,u6,u6+2)*(1-sg(t,u7-.5,u7-.2));let r=cam(world(f,t)+cab(t,f)+riders(t,f),z,454,1000,-86*(1),40);
 r+=bub(424,930,610,800,['저는','10층이요!'],1-sg(t,u1+D.u1-.1,u1+D.u1+.05),{z:58});
 r+=bub(424,930,600,800,['10층 아니면','안 내려!'],sg(t,u2+.9,u2+1.2)*(1-sg(t,u3-.35,u3-.2)),{z:54});
 r+=bub(424,930,610,800,['여기','아니에요'],sg(t,u3+D.u3*.5,u3+D.u3*.5+.3)*(1-sg(t,u3+D.u3+.1,u3+D.u3+.25)),{z:56});
 r+=bub(505,930,630,770,['더 오를 것','같은데?'],sg(t,u8+D.u8*.35,u8+D.u8*.35+.3)*(1-sg(t,u9+D.u9,u9+D.u9+.1)),{z:70});
 if(fall)r+=bub(520,850,600,680,['으아아아악!!'],sg(t,u9+D.u9+.2,u9+D.u9+.4),{z:70});
 r+=ph('M0 0 H1080 V400 Q540 440 0 400Z','#0f1833')+g('translate(540 104)',rc(-112,-38,224,72,'#e8423a',36)+tx(0,14,'차곡이는?',44))+tx(540,232,'주식을 10층에서 산 남자',70)+tx(540,346,'오늘도 못 내렸다',100,'#ffe14a');
 let s=SUB[0];for(const q of SUB)if(t>=ST(q[0])-.05)s=q;const big=s[0]==='u5b',k=eo((t-ST(s[0])+.05)/.2);
 r+=rc(0,1452,1080,468,'#0f1833');
 if(!fall)r+=g(`translate(540 ${1560+(1-k)*16})`,tx(0,0,s[1],62)+tx(0,big?96:84,s[2],big?100:74,'#ffe14a'),t<.1?1:k);
 if(t>u5-.05&&t<u6-.05)r+=tx(540,1728,'실제 기록 · 11월 계좌 6개 합계(미국 포함 · 12/25 환율)',32,'#c9d4f2','style="font-weight:700"')+tx(540,1774,'못 판 주식은 빠져 있어요 · 과거 결과이며 미래 수익을 보장하지 않아요',32,'#c9d4f2','style="font-weight:700"');
 else r+=tx(540,1774,'웃자고 만든 이야기 · 한 층 = 2% · 차곡이도 못 판 주식은 들고 있어요',30,'#aebbe0','style="font-weight:700"');
 if(fall){const q=spr((t-u9-D.u9-.5)/.4);r+=chagok(230,1690,.95*q,{t,n:3,face:'joy'})+g(`translate(620 1570) scale(${q})`,VER==='rl'?tx(0,0,'모의계좌가 궁금하면',60)+tx(0,84,"댓글에 '차곡'",80,'#ffe14a'):tx(0,0,'차곡이가 궁금하면',60)+tx(0,84,'구독 · 좋아요',80,'#ffe14a'))}
 return r}
