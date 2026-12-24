// 긴 영상 "폭락한 날에도 번 돈" — 1920x1080
const won=n=>Math.round(n).toLocaleString('en-US'),pm=n=>(n>0?'+':n<0?'−':'')+won(Math.abs(n));
const A=k=>T[k],B_=k=>T[k]+D[k],up=(t,k,d=.4,o=0)=>spr((t-A(k)-o)/d),fd=(t,k,d=.35,o=0)=>eo((t-A(k)-o)/d);
const NAVY='#111a3a',RED='#e8423a',GOLD='#ffd54a',BLUE='#4aa3ff';
const L_=(x,y,s,z,f='#fff',e='')=>tx(x,y,s,z,f,'style="text-anchor:start" '+e),pill=(x,y,s,z,c,f='#fff',w)=>{const W=w||([...s].reduce((a,c)=>a+(/[가-힣]/.test(c)?.9:c===' '?.26:.6),0)*z+z*1.1);return rc(x-W/2,y-z*.78,W,z*1.56,c,z*.78)+tx(x,y+z*.36,s,z,f)};
const sc=(x,y,k,s,o=1)=>k<=0?'':g(`translate(${x} ${y}) scale(${k})`,s,o);
const bgd=(a='#1a2550',b='#0b1128')=>rc(0,0,1920,1080,b)+`<ellipse cx="960" cy="420" rx="1250" ry="760" fill="${a}" filter="url(#bl)"/>`;
const coinB=(x,y,s=1,sx=1)=>g(`translate(${x} ${y}) scale(${s*sx} ${s})`,el(0,0,40,40,'#e79a00')+el(0,-3,40,40,'#ffd54a')+el(0,-3,30,30,'#ffbf1f')+tx(0,10,'원',34,'#7a4d00'));
const flatC=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,el(0,7,46,13,'#c98500')+rc(-46,0,92,7,'#c98500')+el(0,0,46,13,'#ffd54a')+el(0,0,34,8,'#ffc02e'));
const title=(t,k,a,b,o=0)=>{const q=fd(t,k,.3,o);return q<=0?'':g(`translate(960 ${(1-q)*24})`,(a?tx(0,112,a,54,'#cdd8ff'):'')+tx(0,a?218:180,b,100,'#fff',out('#0b1128',14)),q)};

/* 1 폭락 */
const CR=(()=>{let p=[],v=0;for(let i=0;i<=80;i++){v=-6.02*Math.pow(i/80,.8)+Math.sin(i*1.7)*.28+Math.sin(i*.6)*.35*Math.sin(i/80*3.14);p.push(i===80?-6.02:i?v:0)}return p})();
function s1(t){const u=t-SS[0],k=eio(sg(t,.3,B_('g01')-.4)),n=k*80,i0=Math.floor(n),X=i=>120+i*15.4,Y=v=>250+(-v)*84;const sh=t<B_('g01')?Math.sin(t*50)*5*k:0;let r=bgd(mix('#22366e','#5a1f3c',k),'#0a0e20');
 let d='M120 250';for(let i=1;i<=i0;i++)d+=` L${X(i)} ${Y(CR[i])}`;const vx=X(n),vy=Y(lp(CR[i0],CR[Math.min(80,i0+1)],n-i0)),v=lp(CR[i0],CR[Math.min(80,i0+1)],n-i0);d+=` L${vx} ${vy}`;
 r+=g(`translate(${sh} ${sh*.6})`,[0,1,2,3].map(i=>ph(`M120 ${250+i*168} H1360`,'none','stroke="#fff" stroke-opacity=".10" stroke-width="3"')+L_(1372,262+i*168,i?`−${i*2}%`:'0%',32,'#8d9ac4')).join('')+ph(d+` V${250} H120Z`,BLUE,'opacity=".16"')+ph(d,'none',st(BLUE,12))+el(vx,vy,16,16,'#fff'));
 const go=t>A('g02')-.1,m=eio(sg(t,A('g02')-.1,A('g02')+.6));
 r+=g(`translate(${lp(960,800,m)} 0)`,pill(0,82,'2026년 11월 6일 · 실제 기록',36,'#2a3768')+tx(0,lp(640,420,0)*0+190,'코스피',66,'#cdd8ff'));
 r+=tx(lp(960,520,m),lp(560,720,m),`${v<-.005?'−':''}${Math.abs(v).toFixed(2)}%`,lp(250,170,m),BLUE,out('#0a0e20',26));
 if(go){const q=spr((t-A('g02')-.3)/.5),c=eo(sg(t,A('g02')+D.g02*.5,B_('g02')));r+=sc(1440,560,q,rc(-400,-360,800,700,NAVY,60,st(RED,8))+tx(0,-250,'차곡이가 판 주식에서 번 돈',50,'#ffb3ac')+tx(0,-110,pm(360774*c)+'원',118,GOLD));
  if(q>0){let nn=Math.floor(c*24);for(let i=0;i<nn;i++)r+=flatC(1350+(i%4)*104,836-Math.floor(i/4)*17);for(let i=0;i<24;i++){const z=(t-A('g02')-D.g02*.5-i*.13)/.5;if(z>0&&z<1)r+=coinB(1350+(i%4)*104,lp(540,830-Math.floor(i/4)*17,ei(z)),.95,Math.cos(z*9))}r+=chagok(1160,850-Math.abs(Math.sin(t*5))*18,1.25,{t,n:3,face:c>.1?'joy':'smile',lx:.6})}}
 if(t>A('g03')){const q=fd(t,'g03');r+=rc(0,0,1920,1080,'#0a0e20',0,`opacity="${q*.82}"`)+sc(960,560,up(t,'g03',.5),tx(0,0,'이날만',130)+tx(0,170,'그런 게 아니에요',150,GOLD))}
 return r}

/* 2 기록 */
function s2(t){let r=bgd();const P=CRASH,x=i=>205+i*168,mid=600;const a=A('g04');
 if(t<A('g36')-.05){r+=title(t,'g04','2026년 7월 31일 ~ 12월 24일','코스피가 5% 넘게 빠진 날 10번');
  const kk=t>=A('g05')-.1;r+=ph(`M110 ${mid} H1810`,'none',st('#4a5a90',5));P.forEach((p,i)=>{const k=eo((t-a-1.5-i*.34)/.35);if(k<=0)return;const h=-p[1]*26*k;r+=rc(x(i)-46,mid,92,h,BLUE,10)+tx(x(i),mid+h+48,p[1].toFixed(1).replace('-','−')+'%',38,'#a9d3ff',`opacity="${k}"`)+tx(x(i),908,p[0],36,'#8d9ac4');
   const q=spr((t-A('g05')-.15-i*.2)/.4);if(kk&&q>0){const hh=Math.max(10,p[2]/392120*230)*Math.max(0,q);r+=rc(x(i)-46,mid-hh,92,hh,GOLD,10)+tx(x(i),mid-hh-18,pm(p[2]),33,GOLD)}});
  if(kk)r+=g(`translate(1790 330)`,'')+sc(330,330,up(t,'g05',.4),pill(0,0,'위 = 그날 번 돈(원)',34,'#3a3310',GOLD))+sc(330,840,1,'');return r}
 {const k=up(t,'g36',.5),h=A('g36')+D.g36*.7;r+=sc(960,300,k,tx(0,0,'어떻게 매일 번 돈이 들어왔을까?',96));r+=sc(960,560,up(t,'g36',.45,D.g36*.72),rc(-480,-150,960,300,RED,70)+tx(0,-50,'가장 큰 비밀은',58,'#ffd9d5')+tx(0,90,'파는 방법!',140,GOLD));return r+chagok(960,900-Math.abs(Math.sin(t*4))*20,1.3,{t,n:3,face:t>h+1?'joy':'smile'})}}

/* 3 평단가 — 떨어짐 → 새벽 핸드폰 → 본전 오자마자 매도 (12/24 형님) */
const AP=[10000,9800,9604,9412,9224],AV5=AP.reduce((a,b)=>a+b,0)/5;
function s3(t){const nA=A('g38')-.15,nB=A('g39')-.2,gt=t<nA?t:t<nB?nA:t-(nB-nA),sh=x=>x-(nB-nA),a=A('g09');
 // 값 길: [시각, 값]
 const KP=[[a,10000],[a+.88,9800],[a+1.75,9604],[a+2.6,9412],[a+3.42,9224],[A('g10')+D.g10*.5,9330],[A('g37')+D.g37*.42,9110],[A('g37')+D.g37*.66,8640],[A('g37')+D.g37*.95,8150],[nA,8060],[sh(A('g39')+.5),8090],[sh(B_('g39')+.1),9590],[sh(A('g40')+.35),AV5],[sh(B_('g40')-.2),AV5+8],[sh(B_('g41')),10460],[sh(B_('g41'))+1.5,10520]];
 const pr=x=>{let i=0;while(i<KP.length-2&&x>=KP[i+1][0])i++;const k=cl((x-KP[i][0])/(KP[i+1][0]-KP[i][0]));return lp(KP[i][1],KP[i+1][1],k)+Math.sin(k*3.14)*(Math.sin(x*9)*34+Math.sin(x*21)*14)};
 if(t>=nA&&t<nB)return night(t,nA);
 let r=rc(0,0,1920,1080,'#dfe6f3')+rc(0,860,1920,220,'#c7d0e2');const X0=230,X1=1310,cy=280,H=500,Y=p=>cy+(10600-p)/2800*H,px=x=>X0+(X1-X0)*(x-a)/(KP[KP.length-1][0]-a);
 r+=rc(70,240,1290,600,'#fff',40,st('#b9c3d8',6));const n=AP.filter((_,i)=>gt>=KP[i][0]).length||1,avg=m=>AP.slice(0,m).reduce((q,b)=>q+b,0)/m,v=pr(gt),sold=t>=A('g40')+D.g40*.42,ay=Y(avg(n));
 let av='';for(let i=0;i<n;i++){const yy=Y(avg(i+1));av+=i?`H${px(KP[i][0])} V${yy}`:`M${X0} ${yy}`}
 const pc=(v/avg(n)-1)*100;
 // 평단가와 값 사이 = 퍼런 손실
 let d='',ar='';const g0=KP[Math.max(0,n-1)][0];for(let x=a;x<=gt;x+=.05){d+=(d?'L':'M')+px(x).toFixed(1)+' '+Y(pr(x)).toFixed(1);if(n===5&&x>=g0)ar+=(ar?'L':'M')+px(x).toFixed(1)+' '+Y(Math.min(pr(x),AV5)).toFixed(1)}
 if(ar)r+=ph(ar+`L${px(gt)} ${ay} L${px(g0)} ${ay}Z`,'#2f7de1','opacity=".28"');
 r+=ph(av+`H${px(gt)}`,'none',st('#ff7a1a',8))+(sold?'':ph(`M${px(gt)} ${ay} H${X1+20}`,'none','stroke="#ff7a1a" stroke-width="7" stroke-dasharray="20 14" opacity=".7"'))+ph(d,'none',st('#4f659a',10));
 for(let i=0;i<n;i++)r+=sc(px(KP[i][0]),Y(AP[i]),spr((gt-KP[i][0])/.35),el(0,0,20,20,'#fff')+el(0,0,14,14,'#4f659a'));
 r+=g(`translate(145 ${ay})`,rc(-68,-46,136,92,'#ff7a1a',20)+tx(0,-8,'평단가',38)+tx(0,32,won(avg(n)),36));
 const hx=px(gt),hy=Y(v);r+=el(hx,hy,15,15,'#16203f');
 if(!sold){const m=Math.max(0,-pc),zz=lp(54,128,cl(m/15)),bx=cl(hx+(hx>1000?-190:230),420,1140),by=cl(hy+(m>2?70:80),330,770);if(gt>a+1)r+=g(`translate(${bx} ${by}) scale(${1+.04*Math.sin(t*9)*cl(m/8)})`,tx(0,zz*.36,`${pc<-.05?'−':''}${m.toFixed(1)}%`,zz,m<.4?'#6b7690':'#1f6fe0',out('#fff',16)))}
 else{const sx=px(sh(A('g40')+D.g40*.42));r+=sc(sx,ay,spr((t-A('g40')-D.g40*.42)/.3),el(0,0,30,30,RED)+tx(0,12,'팖',34))+ (t>A('g41')+.6?sc(cl(hx-200,0,1090),Math.max(300,hy-50),1,tx(0,0,'팔고 나니 오르네…',42,'#c0392b',out('#fff',10))):'')}
 const day=Math.round(t<nA?lp(1,46,sg(t,A('g10'),nA)):lp(88,97,sg(t,nB,B_('g39'))));r+=sc(180,735,.62*up(t,'g10',.4),rc(-150,-120,300,250,'#fff',30,st('#b9c3d8',8))+rc(-150,-120,300,70,RED,30)+rc(-150,-80,300,30,RED)+tx(0,84,`${day}일`,110,'#1d2330'));
 const dk=t<nA?cl(-pc/15):t<A('g41')?1:.8,run=t>=A('g40')-.05&&t<A('g41')+.3;
 r+=man('dad',1650+(run?Math.sin(t*40)*5:0),950-(run?Math.abs(Math.sin(t*9))*34:0),1.2,{t,dark:dk,face:run?(t<B_('g40')?'talk':'joy'):t>=A('g41')+D.g41*.5?'sad':pc<-1?'sad':'flat',lx:-1,aL:run?[-120,-420+Math.sin(t*20)*20]:[-34,-210],aR:run?[120,-420+Math.cos(t*20)*20]:[30,-196]});
 if(!run&&t<A('g41'))r+=g('translate(1648 700) rotate(-6)',rc(-34,-56,68,112,'#1d2330',12)+rc(-28,-48,56,92,pc<-1?'#2f7de1':'#8fb4e8',6));
 r+=bub(1560,430,1230,340,['본전이다!','다 팔아!!'],run?(t-A('g40'))/.3:0,{z:74,f:RED,c:'#fff'});
 if(run&&t>A('g40')+D.g40*.42){const k=spr((t-A('g40')-D.g40*.42)/.3);r+=sc(720,600,k,g('rotate(-7)',rc(-330,-95,660,190,RED,40,st('#fff',10))+tx(0,40,'전량 매도!!',118)))}
 if(t>A('g41')+D.g41*.62)r+=sc(640,650,spr((t-A('g41')-D.g41*.72)/.4),rc(-330,-85,660,170,'#5a6580',50)+tx(0,32,'번 돈 0원',100));
 const hk=t<A('g10')?['보통은 이렇게','떨어지면 더 사서 평단가를 낮춘다']:t<A('g37')?['그리고','평단가가 올 때까지 기다린다']:t<nA?['그런데','더 떨어진다']:t<A('g40')-.05?['그러다','본전 근처까지 오면?']:t<A('g41')?['오자마자','냅다 판다']:['몇 달 마음고생하고','번 돈은 0원'];return r+tx(960,92,hk[0],50,'#5a6580')+tx(960,196,hk[1],88,'#16203f')}
function night(t,a){const u=t-a,z=1+u*.012,ph_=1+.05*Math.sin(t*7);let r=rc(0,0,1920,1080,'#0a1024');r+=rc(120,120,420,330,'#1c2c5c',20,st('#3a4a80',14))+el(420,220,46,46,'#fff3c4')+el(400,208,40,40,'#1c2c5c')+[[180,180],[260,320],[330,170],[480,370],[210,400]].map(p=>el(p[0],p[1],4,4,'#fff',`opacity="${.5+.5*Math.sin(t*3+p[0])}"`)).join('')+rc(322,120,14,330,'#3a4a80');
 const mn=Math.floor(u*9)%60;r+=rc(640,150,300,130,'#111827',24,st('#334155',6))+tx(790,240,`3:${String(12+mn%48).padStart(2,'0')}`,84,'#ff5a4e');
 r+='<radialGradient id="phg"><stop offset="0" stop-color="#4aa3ff" stop-opacity=".55"/><stop offset="1" stop-color="#4aa3ff" stop-opacity="0"/></radialGradient>'+el(1100,680,760,560,'url(#phg)',`opacity="${ph_*.95}"`);
 // 이불 + 얼굴
 const q=t>=A('g11')&&t<B_('g11');r+=g(`translate(1370 ${600+Math.sin(t*1.7)*6}) scale(${z})`,rc(-330,-210,660,460,'#d5dcec',90,'opacity=".9"')+g('scale(2.75)',head('dad',{t:t%3,dark:1,face:q?'talk':'sad',lx:-1.1,ly:.8})));r+=ph('M760 1080 Q900 850 1370 900 Q1800 860 1960 1080Z','#33508f')+ph('M760 1080 Q900 850 1370 900 Q1800 860 1960 1080','none',st('#4a69ad',10));
 // 핸드폰
 const v=-15.2-Math.sin(u*1.4)*1.3-u*.15;let d='';for(let i=0;i<=40;i++){const x=-150+i*7.5,y=-150+i*5.6+Math.sin(i*.9+u*2)*16;d+=(i?'L':'M')+x+' '+y.toFixed(1)}
 r+=g(`translate(640 ${650+Math.sin(t*2.1)*5}) rotate(-5)`,rc(-215,-340,430,680,'#0b0f1a',56,st('#5a6580',9))+rc(-192,-312,384,624,'#eef4ff',36)+ph(d+' L150 130 L-150 130Z','#2f7de1','opacity=".22"')+ph(d,'none',st('#1f6fe0',10))+tx(0,-232,'내 주식',44,'#5a6580')+tx(0,232,`−${Math.abs(v).toFixed(1)}%`,94*ph_**.4,'#1f6fe0'))+el(884,770,44,60,'#f3c6a0','transform="rotate(-18 884 770)"')+el(888,868,42,54,'#eab992','transform="rotate(-14 888 868)"');
 r+=bub(1190,520,1130,330,['조금만 더…','조금만 더…!'],t>A('g11')?(t-A('g11'))/.35:0,{z:62});
 return r+tx(1430,118,'새벽 3시에도',54,'#9fb0dc')+tx(1430,222,'핸드폰만 본다',104,'#fff',out('#0a1024',12))}

/* 4 독립차수 */
const STP=[10000,9800,9604,9412],SXx=i=>150+i*330,SYy=i=>430+i*105;
function s4(t){let r=rc(0,0,1920,1080,'url(#nite)');const cd=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,90,42,'#fff')+el(-60,14,60,32,'#fff')+el(64,14,66,34,'#fff')+el(10,-28,54,44,'#fff'),.85);r+=cd(300+t*4%200,330,.8)+cd(1650-t*5%200,360,1);
 if(t<A('g14')-.1){const j=Math.abs(Math.sin((t-A('g13'))*6))*50;return r+rc(0,860,1920,220,'#7fbf6a')+chagok(960,880-j,3,{t,n:4,face:'joy'})+bub(1130,470,1450,330,['저는','다르게 해요!'],up(t,'g13',.4)>0?(t-A('g13'))/.35:0,{f:RED,c:'#fff',z:84})}
 const a=A('g14'),b=A('g15'),c=A('g16');
 // 값 이동: 칸 번호 (0~3)
 const KT=[[a+1.3,0],[a+D.g14*.42,1],[a+D.g14*.52,2],[a+D.g14*.62,3],[b+D.g15*.12,2.02],[b+D.g15*.36,3],[b+D.g15*.74,2],[c+D.g16*.3,3],[c+D.g16*.62,2]];let i=0;while(i<KT.length-1&&t>=KT[i+1][0])i++;
 const nx=KT[i+1];let pos=KT[i][1],hop=0;if(nx&&t>nx[0]-.45){const k=(t-nx[0]+.45)/.45;pos=lp(KT[i][1],nx[1],eio(k));hop=Math.sin(k*3.14)*110}
 const sold=t>=b+D.g15*.74&&t<c+D.g16*.3||t>=c+D.g16*.62,own=j=>j<3?t>=KT[j][0]:t>=KT[3][0]&&!sold;
 for(let j=0;j<4;j++){const x=SXx(j),y=SYy(j),o=own(j),hot=Math.round(pos)===j;r+=rc(x,y,j===3?620:332,700,'url(#stp)')+rc(x,y,j===3?620:330,18,hot?GOLD:'#a9bdf0',6)+tx(x+165,y+82,won(STP[j])+'원',50)+(t>=KT[j][0]?sc(x+165,y+146,spr((t-KT[j][0])/.4),o?pill(0,0,`${j+1}차 보유`,42,RED):pill(0,0,`${j+1}차 팖 ✓`,42,'#2f7de1')):'')
  +(j&&t>b-.1?sc(x-2,y-46,up(t,'g15',.3,.1*j),pill(0,0,'−2%',36,'#16224a','#8cc8ff')):'')}
 const pi=Math.min(3,Math.max(0,Math.floor(pos))),py=lp(SYy(pi),SYy(Math.min(3,pi+1)),pos-pi)-66-hop,pxx=SXx(0)+165+pos*330;
 if(t>=KT[0][0]-.3)r+=g(`translate(${pxx} ${py})`,el(0,0,62,62,'#ffc928')+el(-16,-20,18,13,'#ffe58a')+el(-18,-4,6,9,'#3a2700')+el(18,-4,6,9,'#3a2700')+ph('M-14 14 q14 14 28 0','none',st('#3a2700',5)));
 for(const s of [KT[6][0],KT[8][0]]){const k=(t-s)/1.3;if(k>0&&k<1)r+=coinB(lp(SXx(3)+165,1690,eio(k)),lp(SYy(3)-20,840,ei(k))-Math.sin(k*3.14)*260,1.5,Math.cos(k*12))+sc(SXx(3)+165,SYy(3)-150-k*90,Math.min(1,k*6),pill(0,0,'+2% 벌고 나감!',46,GOLD,'#3a2700'),1-ei(k))}
 const nc=[KT[6][0],KT[8][0]].filter(s=>t>s+1.2).length;r+=chagok(1690,1010,1.75,{t,n:3,face:nc||t>c?'joy':'smile',lx:-1,ly:-.4});for(let q=0;q<nc;q++)r+=flatC(1500,985-q*17,1.1);
 if(t>c){r+=sc(SXx(0)+165,SYy(0)-46-(pos<.5?120:0),up(t,'g16',.4,.3),pill(0,0,'1차는 기다리는 중',38,'#3a4672','#cdd8ff'))}
 const hk=t<b?['산 주식을 하나로 묶지 않는다','1차 · 2차 · 3차 · 4차 따로따로']:t<c?['2% 떨어지면 다음 칸을 사고','2% 오르면 그 칸만 판다']:['칸마다 따로 벌고 나오는','독립차수'];const kz=t<b?1:t<c?fd(t,'g15',.25):fd(t,'g16',.25);
 return r+g(`translate(960 ${(1-kz)*20})`,tx(0,92,hk[0],54,'#fff',out('#14306e',12))+tx(0,206,hk[1],t<c?92:124,'#ffe14a',out('#14306e',18)),kz)}

/* 5 시합 */
function s5(t){let r=rc(0,0,1920,1080,'url(#nite)');const a=A('g17')+D.g17*.45,b=A('g20')-.9,vt=Math.min(VS.PE+1.5,Math.max(0,(t-a)/(b-a))*VS.PE);
 const l=VS.topP(vt),q=VS.botP(vt);r+=g('translate(-21 -82) scale(.93)',l)+g('translate(937 -664) scale(.93)',q);
 const v=spr((t-A('g17')-.1)/.4)*(1+.05*Math.sin(t*5));r+=g(`translate(960 755) scale(${v*.85}) rotate(-7)`,rc(-90,-52,180,104,'#ffe14a',30,st('#14306e',9))+tx(0,28,'VS',80,'#14306e'));
 {const m=VS.loss(vt);if(m<-.3)r+=g(`translate(810 345) scale(${1+.04*Math.sin(t*9)})`,tx(0,0,`−${Math.abs(m).toFixed(1)}%`,76,'#1f6fe0',out('#fff',14)))}
 const hk=t<A('g18')?'똑같은 주식, 똑같은 값에 샀다':t<A('g19')?'왼쪽은 기다리고, 오른쪽은 칸마다 판다':t<A('g20')?'평단가는 안 왔는데, 동전은 쌓인다':'0원  대  25,571원';r+=tx(960,170,hk,t<A('g20')?84:130,'#ffe14a',out('#14306e',18));
 if(t>A('g20')){const k=up(t,'g20',.5,.9);for(let i=0;i<26;i++){const z=((t-A('g20')-.9)*.55+i*.137)%1;if(t>A('g20')+.9)r+=coinB(1000+(i*97)%860,-60+z*1200,.8,Math.cos(z*14+i))}}
 return r+tx(960,868,'설명용 예시 · 칸마다 10주 · 번 돈은 판 칸만 더한 값(수수료 빼기 전) · 못 판 칸은 아직 들고 있어요',32,'#fff','style="font-weight:700"')}

/* 6 폭락일 출렁임 */
const ZG=[[0,-2.24],[.1,-8.05],[.17,-6.7],[.25,-7.84],[.33,-6.2],[.4,-6.9],[.5,-4.6],[.58,-5.4],[.64,-4.7],[.75,-6.1],[.81,-5.3],[.92,-6.5],[1,-6.02]];
function s6(t){let r=bgd('#2a2350','#0a0e20');if(t<A('g22')-.1)return r+sc(960,470,up(t,'g21',.5),tx(0,-60,'폭락한 날에는',100,'#cdd8ff')+tx(0,110,'어떻게 벌었을까?',170,GOLD))+chagok(960,930-Math.abs(Math.sin(t*4))*20,1.6,{t,n:3});
 const a=A('g22')+.2,b=A('g24')+.3,k=sg(t,a,b),X=q=>150+q*1180,Y=v=>290-(v+2)*82;let j=0;while(j<ZG.length-2&&k>=ZG[j+1][0])j++;const f=(k-ZG[j][0])/(ZG[j+1][0]-ZG[j][0]),v=lp(ZG[j][1],ZG[j+1][1],cl(f));let d=`M${X(0)} ${Y(ZG[0][1])}`;for(let i=1;i<=j;i++)d+=` L${X(ZG[i][0])} ${Y(ZG[i][1])}`;d+=` L${X(k)} ${Y(v)}`;
 r+=rc(90,230,1300,640,'#0c1430',40,st('#34426f',5));let n=0;for(let i=1;i<ZG.length-1;i+=2){const U=ZG[i+1],z=(k-U[0]);r+=k>ZG[i][0]?ph(`M${X(ZG[i][0])} ${Y(ZG[i][1])} L${X(Math.min(k,U[0]))} ${Y(k<U[0]?v:U[1])}`,'none',st(GOLD,24)+' opacity=".35"'):'';}
 r+=ph(d,'none',st(BLUE,11))+el(X(k),Y(v),16,16,'#fff');
 const ups=ZG.filter((z,i)=>i&&i%2===0);ups.forEach((U,i)=>{const w=a+U[0]*(b-a),z=(t-w);if(z>0){n++;r+=sc(X(U[0]),Y(U[1])-52,spr(z/.3),t>A('g23')?pill(0,0,'팖',34,GOLD,'#3a2700'):pill(0,0,'튐',34,'#fff','#16203f'));if(z<.9&&w>A('g23')+D.g23*.5)r+=coinB(lp(X(U[0]),1640,eio(z/.9)),lp(Y(U[1]),800,z/.9)-Math.sin(z/.9*3.14)*180,1.1,Math.cos(z*12))}});
 const hk=t<A('g23')?'떨어지는 날도 일직선이 아니다':t<A('g24')?'튈 때마다, 그 칸만 판다':'하루에 180번 넘게 팔았다';r+=tx(960,170,hk,96,'#fff',out('#0a0e20',14));
 if(t<A('g23')+D.g23*.55)r+=g('translate(1640 560)',g('scale(1.35)',head('dad',{t,face:'sad',lx:-1,ly:.3}))+(t>A('g23')?'':''))+(t>A('g23')?bub(1600,430,1590,310,[t<A('g23')+D.g23*.28?'무서워…':'아까워…'],(t-A('g23'))/.3,{z:62}):'');
 else r+=chagok(1640,840-Math.abs(Math.sin(t*6))*24,1.9,{t,n:4,face:'joy'});
 for(let i=0;i<n&&t>=A('g23')+D.g23*.55;i++)r+=flatC(1480,840-i*17,1);
 return r+tx(740,840,'2026년 11월 6일 코스피 · 장중 −8% → −4%대 → −6.02% 마감 (작은 출렁임은 예시)',30,'#8d9ac4','style="font-weight:700"')}

/* 7 자동 */
function pan(x,w,s,i){return `<clipPath id="pn${i}"><rect x="${x}" y="240" width="${w}" height="640" rx="44"/></clipPath><g clip-path="url(#pn${i})">${s}</g>`+rc(x,240,w,640,'none',44,st('#fff',8))}
function desk7(t){const x0=1000,u=t-A('bb');let r=rc(980,240,860,640,'#121a2b');const PP=[0,1,2,1,2,1,0,1,0,1,2,3,2,1,2,1],pr=Math.max(0,u*2.2),i0=Math.floor(pr),X=i=>1490-(pr-i)*88,Y=i=>380+PP[((i%16)+16)%16]*95;r+=rc(1010,280,540,430,'#0b1120',26,st('#3b4966',7));let d='';for(let i=Math.max(0,i0-6);i<=i0;i++)d+=(d?' L':'M')+X(i)+' '+Y(i);const q=pr-i0,ey=lp(Y(i0),Y(i0+1),eio(q));d+=` L1490 ${ey}`;r+='<clipPath id="s7c"><rect x="1016" y="286" width="528" height="418" rx="22"/></clipPath><g clip-path="url(#s7c)">'+ph(d,'none',st(GOLD,11))+el(1490,ey,15,15,'#fff');for(let i=Math.max(1,i0-6);i<=i0;i++){const buy=PP[i%16]>PP[(i-1)%16];r+=sc(X(i),Y(i)+(buy?44:-44),spr((pr-i)*1.6),rc(-38,-25,76,50,buy?RED:'#2f7de1',14)+tx(0,14,buy?'삼':'팖',38))}r+='</g>';
 return r+chagok(1695,740,1.45,{t,n:2+PP[i0%16],lx:-1,ly:-.3,face:'smile'})+pill(1410,810,'차곡이 자동매매 중',46,RED)}
function s7(t){let r=bgd('#24407e','#0b1128');const go=t>=A('bb')-.05;
 if(!go){const h=eio(sg(t,A('g25')+.2,A('g25')+D.g25*.55));r+=pan(410,1100,g('translate(540 -395) scale(.8)',rc(-600,0,2400,2200,mix('#33425f','#1c2438',h))+rc(-600,1500,2400,700,'#6b4c3a')+D7.room(t,{day:h*.9,clk:1.5+h*6})+D7.chair('#20283a','#161c29')+D7.dadSit(t,480,{face:'flat',glass:'',id:'z'})+D7.desk()+D7.laptop(480,t)),1);
  r+=tx(960,170,'사람이 하루 종일 할 수 있을까?',92,'#fff');if(t>A('g25')+D.g25*.68)r+=sc(960,560,spr((t-A('g25')-D.g25*.7)/.45),rc(-420,-130,840,260,RED,70)+tx(0,50,'그래서, 자동!',150,GOLD));return r}
 const a=A('g26'),e=B_('bd')+.5,i=t<a+(e-a)*.36?0:t<a+(e-a)*.66?1:2,st0=[A('bb'),a+(e-a)*.36,a+(e-a)*.66][i],u=t-st0,SCN=[D7.play,D7.lunch,D7.swing][i](u,t),sclx=[.8,.86,.62][i],cx=[540,540,600][i],cyy=[1290,1200,1130][i];
 r+=pan(80,860,g(`translate(510 560) scale(${sclx}) translate(${-cx} ${-cyy})`,(i===2?rc(-900,-900,3000,2400,'#4db4f2')+rc(-900,1430,3000,900,'#5fb563'):i===1?rc(-600,-600,2300,2000,'#ffe3b8')+rc(-600,1380,2300,900,'#d9a066'):rc(-600,-600,2300,2100,'#8fd0f7')+rc(-600,1430,2300,900,'#5fb563'))+SCN),2)+pan(980,860,desk7(t),3);
 const day=sg(t,a,e),mn=540+Math.round(day*390),hh=Math.floor(mn/60),mm=String(mn%60).padStart(2,'0'),s=`${hh>12?'오후 '+(hh-12):hh===12?'낮 12':'오전 '+hh}:${mm}`;
 r+=pill(960,868,s,54,'#fff','#16203f',420);r+=bub(1640,560,1560,330,['9시! 이제','제가 할게요!'],t<a-.05?(t-A('bb'))/.3:0,{f:RED,c:'#fff',z:58});r+=bub(620,480,560,330,['오늘 진짜 재밌다!'],(t-A('bd'))/.3,{z:56});
 return r+tx(960,112,'아침 9시부터 장 끝까지',54,'#cdd8ff')+tx(960,206,'차곡이가 보고, 사고, 판다',88,GOLD)}

/* 8 종목 */
const bld=(x,y,h,c,w=150)=>{let r=rc(x-w/2,y-h,w,h,c,12);for(let i=0;i<Math.floor(h/52)-0;i++)for(let j=0;j<3;j++)r+=rc(x-w/2+20+j*(w-40-26)/2,y-h+20+i*48,26,26,'#fff7d1',5,'opacity=".85"');return r};
function s8(t){let r=rc(0,0,1920,1080,'url(#nite)')+rc(0,850,1920,230,'#7fbf6a')+rc(0,850,1920,16,'#96d480');
 if(t<A('g34')-.05){const u=t-A('g33'),k=sg(t,A('g33')+D.g33*.45,B_('g33'));let x=720+eio(k)*940;r+=ph(`M640 840 Q900 820 ${x-60} ${lp(780,330,ei(k))}`,'none','stroke="#fff" stroke-width="12" stroke-dasharray="4 26" stroke-linecap="round" opacity=".8"')+g(`translate(${x} ${lp(780,300,ei(k))}) rotate(${lp(10,-50,k)})`,ph('M-70 -34 H40 Q100 0 40 34 H-70Z','#ff7a45')+el(30,0,16,16,'#fff')+ph('M-70 -20 L-120 0 L-70 20Z','#ffd54a')+tx(-24,18,'급등주',0.1));
  r+=sc(x-20,lp(780,300,ei(k))-110,Math.min(1,u*2),pill(0,0,'급등 주식',46,'#ff7a45'));r+=chagok(330,900,2,{t,n:4,lx:.8,ly:-.5,face:'smile'});if(t>A('g33')+D.g33*.7)r+=bub(430,600,560,420,['안 쫓아가요'],(t-A('g33')-D.g33*.7)/.3,{z:70});return r+tx(960,170,'아무 주식이나 사지 않는다',100,'#ffe14a',out('#14306e',18))}
 if(t<A('g35')-.05){const u=t-A('g34');const C=[[330,470,'#4a66b0','큰 회사 A'],[650,300,'#8a8f9f','적자 회사'],[960,520,'#3f5aa5','큰 회사 B'],[1270,260,'#8a8f9f','위험 회사'],[1590,490,'#4a66b0','큰 회사 C']];
  C.forEach((c,i)=>{const bad=i%2,w=A('g34')+D.g34*(i===1?.36:.5),z=bad?ei((t-w-.25)/.6):0;r+=sc(c[0],850,spr((u-i*.12)/.4),g(`translate(0 ${z*420}) rotate(${z*18})`,bld(0,0,c[1],c[2],210)+pill(0,-c[1]-46,c[3],40,bad?'#5b6474':RED)),1-z);if(bad&&t>w&&z<1)r+=sc(c[0],850-c[1]/2,spr((t-w)/.25),ph('M-90 -90 L90 90 M90 -90 L-90 90','none',st('#ff3b30',34)),1-z)});
  if(t>A('g34')+D.g34*.66)r+=sc(960,240,1,'')+[330,960,1590].map((x,i)=>sc(x+100,850-C[i*2][1]+30,spr((t-A('g34')-D.g34*.68-i*.12)/.35),el(0,0,48,48,'#2fb463')+ph('M-22 0 L-6 18 L24 -18','none',st('#fff',13)))).join('');
  return r+tx(960,100,'시가총액 5,000억 넘는 큰 회사 중에서',56,'#fff',out('#14306e',12))+tx(960,208,'적자 · 위험한 회사는 거른다',96,'#ffe14a',out('#14306e',18))}
 {const u=t-A('g35');r+=rc(120,280,1230,480,'#fff',44,st('#14306e',7))+rc(160,430,1150,190,'#ffe9b0',20,'opacity=".7"');let d='';const n=cl(u/(D.g35*.85));for(let i=0;i<=n*220;i++){const x=170+i*5.15,y=525+Math.sin(i*.17)*62+Math.sin(i*.41+1)*22;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}r+=ph(d,'none',st('#4f659a',10));for(let i=1;i<=6;i++){const pk=(i*36.96-27.7+0)/220;if(n>pk)r+=coinB(170+pk*220*5.15,400-Math.abs(Math.sin((u-i*.3)*5))*16,.8*spr((n-pk)*14))}
  r+=tx(735,690,'옆으로 출렁출렁',52,'#8a6a1a');const eat=t>A('g35')+D.g35*.68;r+=chagok(1620,890,2.3,{t,n:4,face:eat?'talk':'smile',lx:-1,ly:-.3});if(eat)r+=bub(1600,560,1590,400,['냠냠! 맛있다'],(t-A('g35')-D.g35*.68)/.3,{z:62});
  return r+tx(960,100,'한 자리에서 오르락내리락하는 주식',56,'#fff',out('#14306e',12))+tx(960,208,'출렁임이 차곡이의 밥',104,'#ffe14a',out('#14306e',18))}}

/* 9 솔직 */
function s9(t){let r=bgd('#24305e','#0b1128');if(t<A('k1')-.05){const u=t-A('g27'),n=Math.min(9,Math.floor(u/D.g27*10));r+=title(t,'g27','만능은 아니에요','계속 떨어지기만 하면 손해');let d='M160 330';for(let i=1;i<=n*4+2;i++)d+=` L${160+i*24} ${330+i*12+Math.sin(i*2)*10}`;r+=ph(d,'none',st(BLUE,12));for(let i=0;i<n;i++){const y=850-i*64;r+=sc(1420,y,spr((u-(i+1)*D.g27/10)/.3),rc(-210,-26,420,56,'#1d3f77',28)+rc(-210,-30,420,54,BLUE,27)+tx(0,12,`${i+1}차 · 아직 못 팖`,38,'#0b1128'))}
  r+=chagok(1030,870,1.7,{t,n:3,face:'worry',lx:.8});return r}
 const ft=s=>tx(960,892,s,32,'#8d9ac4','style="font-weight:700"');
 if(t<A('k2')-.05){const u=t-A('k1'),k=eo((u-.6)/.6),h=eio(sg(u,D.k1*.5,D.k1*.72));r+=title(t,'k1','가진 돈을 다 넣지 않는다','절반은 현금으로 남긴다');if(k<=0)return r;const X=230,W=1460*k,cut=W*(1-.5*h);
  r+=tx(960,320,'예) 내 원금 2,000만원',52,'#cdd8ff',`opacity="${k}"`)+rc(X,370,W,250,RED,40)+(h>0?rc(X+cut,370,W-cut,250,'#2fb463',40)+rc(X+cut,370,Math.min(40,W-cut),250,'#2fb463'):'');
  if(h<.2)r+=tx(960,525,'가진 돈 전부',84,'#fff',`opacity="${k*(1-h*5)}"`);
  if(h>.9){const q=spr((u-D.k1*.72)/.4);r+=sc(X+365,495,q,tx(0,-20,'주식 사는 돈',60)+tx(0,70,'1,000만원',84,GOLD))+sc(X+1095,495,q,tx(0,-20,'현금(예수금)',60)+tx(0,70,'1,000만원',84,'#eafff0'))
   +sc(X+1095,730,spr((u-D.k1*.78)/.4),ph('M0 -78 L74 -50 V8 Q70 62 0 92 Q-70 62 -74 8 V-50Z','#2fb463',st('#d9ffe6',8))+ph('M-32 4 L-8 30 L36 -24','none',st('#fff',15)))+sc(X+1095+250,735,spr((u-D.k1*.8)/.4),tx(0,14,'폭락 대비',58,'#a9f0c3'))}
  return r+chagok(X+365,850,1.15,{t,n:3,face:h>.9?'joy':'smile',lx:.8})+ft('설명용 예시 · 비율은 원금과 시장에 따라 달라요')}
 if(t<A('k3')-.05){const u=t-A('k2'),n=Math.min(10,Math.floor(sg(u,D.k2*.34,D.k2*.74)*10.001)+(u>D.k2*.34?0:0));r+=title(t,'k2','한 번에 크게 사지 않는다','한 칸에 10만원씩');
  for(let i=0;i<10;i++){const x=150+i*112,y=300+i*46,k=spr((u-.4-i*.05)/.35),o=i<n;r+=sc(x+52,y+34,k,rc(-54,-36,108,72,o?RED:'#2b3a70',18,st(o?'#ff9b92':'#4a5a90',4))+tx(0,-6,`${i+1}차`,28,o?'#ffd9d5':'#8d9ac4')+tx(0,26,'10만',32,o?'#fff':'#8d9ac4'));if(o&&i===n-1)r+=el(x+52,y-26-Math.abs(Math.sin(t*8))*14,22,22,GOLD)}
  r+=rc(1330,300,460,300,NAVY,44,st(GOLD,7))+tx(1560,370,'한 종목에 들어간 돈',42,'#cdd8ff')+tx(1560,500,`${n*10}만원`,n===10?116:104,GOLD)+(n===10?sc(1560,562,spr((u-D.k2*.76)/.35),tx(0,10,'10차까지 다 사도',38,'#ffe9a6')):'')+chagok(1560,880,1.35,{t,n:3,face:n===10?'joy':'smile',lx:-1});
  return r+ft('설명용 예시 · 한 칸 금액과 차수는 바꿀 수 있어요')}
 if(t<A('k4')-.05){const u=t-A('k3'),n=Math.min(10,Math.floor(u/D.k3*18)-1);r+=title(t,'k3','대신','종목 수를 늘린다');
  for(let i=0;i<10;i++){if(i>=n)continue;const x=300+(i%5)*330,y=i<5?400:660,k=spr((u-(i+2)*D.k3/18)/.35),wait=[1,4,7].includes(i)&&u>D.k3*.55;r+=sc(x,y,k,rc(-145,-110,290,220,wait?'#23406f':NAVY,30,st(wait?BLUE:GOLD,6))+bld(-78,72,120,wait?'#4a6ea8':['#e8423a','#ff7a45','#2fb463','#8a5bd6','#c98a1a'][i%5],96)+tx(58,-20,'100만',46)+tx(58,40,wait?'기다림':'버는 중',34,wait?'#8cc8ff':GOLD));
   if(!wait&&u>D.k3*.55){const z=(t*.9+i*.31)%1;r+=coinB(x+58,y-70-Math.sin(z*3.14)*70,.6,Math.cos(z*12))}}
  return r+ft('예) 100만원 × 10종목 = 1,000만원 · 설명용 예시')}
 {const u=t-A('k4'),C=[[1000,5],[2000,10],[5000,25]],q=u<D.k4*.45?0:Math.min(2,Math.floor((u-D.k4*.45)/(D.k4*.2))),c=C[q],z=q?spr((u-D.k4*.45-q*D.k4*.2)/.3):1,w=won;r+=title(t,'k4','원금마다 다르니까','미리 예상 시뮬레이션');
  r+=sc(860,548,up(t,'k4',.45,.3),rc(-640,-290,1280,580,'#f4f7ff',50,st('#4a69ad',8))+rc(-640,-290,1280,90,'#24365f',50)+rc(-640,-240,1280,40,'#24365f')+tx(0,-226,'차곡 예상 시뮬레이션',48)
   +tx(-400,-120,'내 원금',44,'#5a6580')+rc(-250,-168,820,74,'#dde5f5',37)+rc(-250,-168,820*[.2,.4,1][q],74,RED,37)+tx(160,-116,`${w(c[0])}만원`,50,q===2?'#fff':'#16203f')
   +[['현금으로',`${w(c[0]/2)}만원`,'#1f8f4b'],['종목 수',`${c[1]}종목`,RED],['차수','10차까지','#2f7de1']].map((b,i)=>g(`translate(${-410+i*410} 95) scale(${i<2?.94+.06*z:1})`,rc(-185,-120,370,270,'#fff',34,st('#cfd8ea',5))+tx(0,-48,b[0],46,'#5a6580')+tx(0,62,b[1],i===0?64:76,b[2]))).join(''));
  r+=chagok(1680,870,1.6,{t,n:3,face:'joy',lx:-1});return r+ft('설명용 예시 · 한 칸 10만원 기준 · 실제 결과는 달라질 수 있어요')}}

/* 10 실제 기록 */
function s10(t){let r=bgd('#1b2a5c','#0a0f24');const n=REC.length,k=eio(sg(t,A('g29')+.4,A('g30')+D.g30*.5)),m=k*(n-1),X=i=>170+i/(n-1)*1180,Yw=v=>690-v/11000000*400,Yk=v=>690-v*9;
 r+=rc(110,250,1700,610,'#0c1430',44,st('#34426f',5))+ph(`M150 690 H1370`,'none','stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="10 12"');
 const pth=(f,c,w)=>{let d='';for(let i=0;i<=Math.floor(m);i++)d+=(i?'L':'M')+X(i).toFixed(1)+' '+f(i).toFixed(1);return ph(d,'none',st(c,w))};
 const i=Math.floor(m),R=REC[i];r+=pth(i=>Yk(REC[i][3]),'#8d9ac4',7)+pth(i=>Yw(REC[i][2]),'#fff',7)+pth(i=>Yw(REC[i][1]),RED,12)+el(X(i),Yw(R[1]),16,16,GOLD);
 const row=(y,c,a,b,z=60)=>rc(1400,y-16,34,14,c,7)+L_(1446,y,a,34,'#cdd8ff')+L_(1400,y+72,b,z,c);
 r+=row(330,'#ff6b5f','차곡차곡 쌓은 돈',pm(R[1])+'원',52)+row(500,'#ffffff','계좌 손익(못 판 손해 포함)',pm(R[2])+'원',52)+row(670,'#a9b5dc','코스피',(R[3]<0?'−':'+')+Math.abs(R[3]).toFixed(1)+'%',64);
 r+=tx(760,320,R[0].slice(5).replace('-','월 ')+'일',50,'#8d9ac4')+tx(960,908,'실제 계좌 6개 합계(국내) · 계좌와 원금은 그사이 늘어남 · 과거 결과이며 미래 수익을 보장하지 않아요',30,'#8d9ac4','style="font-weight:700"');
 return r+tx(960,100,'2026년 7월 31일 ~ 12월 24일 · 실제 기록',52,'#cdd8ff')+tx(960,206,t<A('g30')?'코스피는 6% 내렸는데':'차곡차곡 +1,084만 원',100,t<A('g30')?'#fff':GOLD)}

/* 11 끝 */
function s11(t){let r=rc(0,0,1920,1080,'#e4e9f3')+rc(960,0,960,1080,'#17224a');if(t<A('g32')-.05){const k2=up(t,'g31',.4,D.g31*.55);r+=tx(480,210,'평단가 올 때까지',72,'#5a6580')+tx(480,330,'기다린다?',130,'#24365f')+man('dad',480,930,1.02,{t:3.2,face:'sad',tilt:10+Math.sin(t*1.6)*3})+tx(1440,210,'칸마다 따로',72,'#ffb3ac',`opacity="${cl(k2)}"`)+sc(1440,300,k2,tx(0,34,'번다?',150,GOLD))+chagok(1440,960-Math.abs(Math.sin(t*5))*34,2.5,{t,n:4,face:'joy'});for(let i=0;i<8;i++){const z=((t*.7+i*.19)%1);if(k2>0)r+=coinB(1130+(i*173)%640,880-Math.sin(z*3.14)*420,.9,Math.cos(z*12+i))}return r}
 r=bgd('#8a2a2a','#1a0d18');const j=Math.abs(Math.sin((t-A('g32'))*5))*26;r+=tx(960,190,'모의계좌로 먼저 구경하기',110,'#fff')+sc(960,330,up(t,'g32',.45,.4),pill(0,0,'chagoktrade.com · 링크는 설명란',58,'#fff',RED))+chagok(960,880-j,2,{t,n:5,face:'joy'});for(let i=0;i<14;i++){const s=i%2?1:-1,q=Math.floor(i/2);r+=flatC(960+s*(330+(q%3)*110),850-Math.floor(q/3)*18,1.1)}return r}

const SCN=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11];
function draw(t){let i=0;while(i<SS.length-1&&t>=SS[i+1])i++;let r=SCN[i](t);
 // 장면 넘김: 빨간 띠
 for(const s of SS.slice(1)){const k=(t-s+.22)/.5;if(k>0&&k<1){const x=lp(-2600,2200,k);r+=g(`translate(${x} 0) skewX(-14)`,rc(0,-40,1700,1160,RED)+rc(1700,-40,90,1160,GOLD)+rc(-90,-40,90,1160,GOLD))}}
 const lt=(i===2&&!(t>=A('g38')-.15&&t<A('g39')-.2))||i===10&&t<A('g32');r+=g('translate(150 62)',rc(-116,-36,232,72,'#e8423a',36)+tx(0,16,'차곡이는?',44));
 for(const [k,s] of SUB){if(t>=T[k]-.05&&t<T[k]+D[k]+.3){const ls=s.split('|');const w=D[k]/ls.length;const li=Math.min(ls.length-1,Math.max(0,Math.floor((t-T[k])/w))),tt=ls[li],W=[...tt].reduce((a,c)=>a+(/[가-힣]/.test(c)?.9:c===' '?.26:/[%−…]/.test(c)?.95:.58),0)*52+80;r+=rc(960-W/2,946,W,92,'#000',24,'opacity=".72"')+tx(960,1009,tt,52,'#fff')}}
 const pg=t/END;r+=rc(0,1070,1920,10,'#000',0,'opacity=".4"')+rc(0,1070,1920*pg,10,RED);
 if(t>END-.6)r+=rc(0,0,1920,1080,'#000',0,`opacity="${(t-END+.6)/.6}"`);return r}
