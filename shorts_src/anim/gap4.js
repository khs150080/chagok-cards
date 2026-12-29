// 평단가 vs 차곡 2탄 — 본전까지 딱 4원 (12/29 형님 A 선택) · 산 값 1만원 ×0.98 다섯 주 · 평단 9,608 · 반등 9,604
const A=i=>T['YC'+i],AE=(i,f=1)=>A(i)+D['YC'+i]*f,RED='#ff4a3d',BLU='#3d86f5';
const cloud=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,46,26,'#fff')+el(-36,8,30,18,'#fff')+el(38,8,32,19,'#fff'));
const drop=(x,y,a=1)=>ph(`M${x} ${y} q-13 20 0 25 q13 -5 0 -25z`,'#58b8ff',`opacity="${a}"`);
const sweat=(x,y,t,n=5)=>Array.from({length:n},(_,i)=>{const u=(t*1.5+i/n)%1,a=(i%2?1:-1);return drop(x+a*(96+u*70),y-60-Math.sin(u*3)*50+i*8+u*70,1-u)}).join('');
const B=[0,1,2,3,4].map(i=>10000*Math.pow(.98,i)),AVG=B.reduce((a,b)=>a+b)/5,n0=v=>Math.round(v).toLocaleString('en-US');
// 값의 길 (칸 단위: 0=1만원 · 4=9,224원) — [때, 칸]
const KEY=[[A(3),0],[AE(3,.42),0],[AE(3,.54),1],[AE(3,.66),2],[AE(3,.8),3],[AE(3,.95),4],[A(5)-.25,4],[A(5)+.12,3],[AE(5,.38),2],[AE(6,1)+.1,2],[AE(6,1)+.35,3],[A(7)-.05,4],[AE(7,.3),3],[AE(7,.62),2],[AE(7,1)+.05,2],[A(8)-.18,3],[A(8)+.05,4],[AE(8,.35),3],[AE(8,.6),2],[AE(8,1)+.1,2],[AE(9,.2),3],[AE(9,.34),4],[END,4]];
const lvl=t=>{let i=0;while(i<KEY.length-2&&t>KEY[i+1][0])i++;return lp(KEY[i][1],KEY[i+1][1],eio((t-KEY[i][0])/(KEY[i+1][0]-KEY[i][0])))};
const TR=[[3,AE(7,0)*0+A(5)+.12],[2,AE(5,.38)],[3,AE(7,.3)],[2,AE(7,.62)],[3,AE(8,.35)],[2,AE(8,.6)]]; // 팔기: 4번 칸은 3에서, 3번 칸은 2에서
const RB=[[2,AE(6,1)+.35],[3,A(7)-.05],[2,A(8)-.18],[3,A(8)+.05],[2,AE(9,.2)],[3,AE(9,.34)]]; // 다시 사기
const EV=[...[0,1,2,3,4].map(i=>[i?KEY[i+1][0]:A(3)+.25,i,1]),...TR.map(([l,a])=>[a,l+1,0]),...RB.map(([l,a])=>[a,l+1,1])].sort((a,b)=>a[0]-b[0]);
const holds=(t,c,dad)=>{let h=0,at=-9;for(const[a,k,s]of EV)if(k===c&&t>=a&&!(dad&&a>A(4))){h=s;at=a}return[h,at]};
const earned=t=>EV.filter(e=>!e[2]&&t>=e[0]).reduce((a,e)=>a+B[e[1]]*.02,0),sold=t=>EV.filter(e=>!e[2]&&t>=e[0]).length;
const cells=(x,y,t,dad)=>[0,1,2,3,4].map(i=>{const[h,at]=holds(t,i,dad),u=cl((t-at)/.3),X=x+i*92;return g(`translate(${X+40} ${y+34}) scale(${h?.6+.4*spr(u):1})`,h?rc(-43,-34,86,68,'#4d68c9',14)+tx(0,10,n0(B[i]),i?29:26):rc(-38,-32,76,64,'none',14,st(at>0?'#ffb52e':'#b9c6ea',4)+' stroke-dasharray="9 9"')+(at>0?tx(0,13,'팔림',30,'#b36b00'):''))+(!h&&at>0&&t-at<.9?coin(X+40,y+20-eo((t-at)/.9)*120,.8)+tx(X+40,y-50-eo((t-at)/.9)*90,'+'+Math.round(B[i]*.02),44,'#e8423a',out('#fff',8)):'')}).join('');
const miss=(x,y,k,s=1)=>k<=0?'':g(`translate(${x} ${y}) rotate(-5) scale(${spr(k)*s})`,rc(-190,-62,380,124,RED,40)+tx(0,24,'4원 모자람!',70));
// 승강대 장면: 아빠가 본전 줄에 손을 뻗는다 (h=0 바로 밑 ~ 1 바닥)
function lift(t,h,o={}){const y=1080+h*300,jx=Math.sin(t*80)*3*(1-h),r=rc(0,0,1080,1460,h>.05?'#d3e0f8':'#fff0dc')+cloud(150+t*8,1000,1)+cloud(930-t*6,1180,.9)+rc(0,1420,1080,40,'#b7c6e4');
 return r+[250,830].map(x=>rc(x-9,y,18,1460-y,'#8494bb')).join('')+rc(180,y-6,720,46,'#4d68c9',14)+tx(540,y+30,'지금 값 '+n0(9604-h*380)+'원',34)
  +rc(0,556,1080,14,RED)+rc(300,470,480,86,RED,20)+tx(540,532,'본전 9,608원',56)
  +man('dad',540+jx,y-6,.82,{t,face:o.face||'flat',ly:-1.3,aL:h>.1?[-170,-420]:[-70,-566+jx],aR:h>.1?[170,-420]:[70,-572-jx],sh:false})+(h<.05?sweat(540,690,t,5):'')}
function board(t,c){const X0=70,X1=1010,Y=v=>470+(10000-v)/800*330,ta=A(3),tb=AE(9,.34),pr=q=>10000*Math.pow(.98,lvl(q)),te=Math.min(t,tb),CUM=KEY.reduce((a,k,i)=>(a.push(i?a[i-1]+Math.abs(k[1]-KEY[i-1][1]):0),a),[]),cum=q=>{let i=0;while(i<KEY.length-2&&q>KEY[i+1][0])i++;return CUM[i]+Math.abs(lvl(q)-KEY[i][1])},X=c=>X0+20+c/16*700;let d='';KEY.forEach((k,i)=>{if(k[0]<=te)d+=(i?'L':'M')+X(CUM[i]).toFixed(1)+' '+Y(10000*Math.pow(.98,k[1])).toFixed(1)});const px=X(cum(te)),py=Y(pr(te)),up=lvl(t)<2.02&&t>A(5);d+=`L${px} ${py}`;
 let r=rc(0,360,1080,1100,'url(#bg6)')+rc(30,436,1020,420,'#fff',36);
 [0,1,2,3,4].forEach(i=>{const k=eo((t-A(3)-.1*i)/.4);r+=ph(`M${X0} ${Y(B[i])} H${X0+(X1-X0)*k}`,'none',st('#dde4f2',4))});
 if(t>=A(4)-.1){const k=eo((t-A(4))/.5);r+=ph(`M${X0} ${Y(AVG)} H${X0+(X1-X0)*k}`,'none',st(RED,7)+' stroke-dasharray="20 14"')+g(`translate(600 ${Y(AVG)-42})`,rc(-160,-32,320,60,RED,30)+tx(0,14,'아빠 본전 9,608',38),k)}
 r+=ph(d,'none',st('#27324d',11))+el(px,py,17,17,up?RED:BLU,st('#fff',6))+g(`translate(${px+122} ${py+(lvl(t)<3&&t>A(4)?46:0)})`,rc(-92,-30,184,58,'#27324d',28)+tx(0,14,n0(pr(te))+'원',38));
 const W=(sold(t)/2)|0,wt=TR[Math.max(0,W*2-1)][1],hit=up&&W>0,sad=c>=9||(!hit&&t>AE(6,1)),dark=Math.min(1,Math.max(0,W-1)*.6);
 [[30,'아빠','평단가','#fff4ec'],[550,'차곡이','칸마다 따로','#eaf1ff']].forEach(([x,n,s,bg],i)=>{r+=rc(x,880,500,560,bg,36)+tx(x+(i?150:130),944,i?'차곡이':'아빠',50,i?'#e8423a':'#27324d')+tx(x+355,942,s,34,'#6b7690',bold)+cells(x+22,966,t,!i)});
 const nn=t>=A(4),shake=hit&&t-wt<.7?Math.sin(t*70)*7:0;
 r+=`<clipPath id="lp"><rect x="30" y="880" width="500" height="560" rx="36"/></clipPath><g clip-path="url(#lp)">`+man('dad',150+shake,1470,.66,{t,face:hit?'sad':sad?'sad':c>=5?'talk':'joy',dark,ly:c>=5?-1.2:0,lx:.6,aL:hit?[-46,-440]:c===7||c===8?[-16,-300]:[-100,-210],aR:hit?[46,-440]:c===7||c===8?[16,-300]:[100,-210]})+(hit||c===8?sweat(150,1140,t,5):'')+'</g>'+tx(385,1250,'번 돈',40,'#6b7690',bold)+tx(385,1346,'0원',104,'#6b7690');
 const e=earned(t),pu=Math.max(0,...EV.filter(q=>!q[2]).map(q=>t>=q[0]?Math.exp(-(t-q[0])*7):0));
 r+=chagok(672,1424,.92,{t,n:3,face:e?'joy':'smile',sx:1+pu*.1,sy:1-pu*.1,lx:-.5})+tx(915,1250,'번 돈',40,'#6b7690',bold)+g(`translate(915 1346) scale(${1+pu*.18})`,tx(0,0,n0(e)+'원',e>=1000?76:e?84:96,e?'#e8423a':'#6b7690'));
 if(hit)r+=miss(392,1128,(t-wt-.08)/.3,W===3?.82:.72);
 return r}
function draw(t){let r='',c=1;for(let i=2;i<=11;i++)if(t>=A(i)-.14)c=i;
 if(c<=2){const h=c===1?.22*(1-eo((t+.25)/.8)):eio((t-A(2)-D['YC2']*.18)/.55);r=cam(lift(t,h,{face:c===1?'flat':h>.1?'sad':'talk'}),1+(c===1?.06*sg(t,0,A(2)):.06*(1-sg(h,0,.5))),540,960);
  if(c===1&&t>AE(1,.28))r+=g(`translate(850 690) scale(${spr((t-AE(1,.28))/.3)})`,rc(-130,-66,260,132,'#ffe14a',40)+tx(0,32,'딱 4원',86,'#3a2700'));if(c===2&&h>.3)r+=bub(530,884,270,700,['안 돼!!'],(h-.3)/.5,{z:76})}
 else if(c<=9)r=board(t,c);
 else if(c===10){const k=spr((t-A(10)-.05)/.45),k2=spr((t-AE(10,.42))/.4);r=rc(0,360,1080,1100,'#d9e6ff');[[30,'#fff4ec',0],[550,'#eaf1ff',1]].forEach(([x,bg,i])=>{r+=rc(x,440,500,980,'#fff',40)+tx(x+250,526,i?'차곡이':'아빠',62,i?'#e8423a':'#27324d')+tx(x+250,592,'들고 있는 주식',38,'#6b7690',bold)+g(`translate(${x+250} 700) scale(${k})`,tx(0,16,'5주',120,'#4d68c9'))+cells(x+24,740,t,!i)
   +g(`translate(${x+250} 1010) scale(${k2})`,rc(-200,-110,400,210,i?'#ffe14a':'#e6ebf6',36)+tx(0,-42,'번 돈',42,i?'#7a5a00':'#6b7690',bold)+tx(0,60,i?'1,118원':'0원',i?100:110,i?'#e8423a':'#6b7690'))});
  r+='<clipPath id="cd"><rect x="30" y="440" width="500" height="980" rx="40"/></clipPath><g clip-path="url(#cd)">'+man('dad',280,1640,.8,{t,face:'sad',dark:.7,aL:[-46,-452],aR:[46,-452]})+'</g>'+chagok(790,1400,1.1,{t,n:3,face:'joy',rot:Math.sin(t*5)*4})+rc(0,1452,1080,468,'#0f1833')}
 else{const h=.0;r=cam(lift(t,h,{face:'talk'}),1.0,540,960)+chagok(800,1076,.8,{t,n:3,face:'joy',lx:-.8,sh:false})+g(`translate(850 690)`,rc(-130,-66,260,132,'#ffe14a',40)+tx(0,32,'딱 4원',86,'#3a2700'))}
 const cut=[3,10,11].map(i=>A(i)-.14).reduce((a,b)=>Math.max(a,1-Math.abs(t-b)/.07),0);if(cut>0)r+=rc(0,360,1080,1100,'#fff','',`opacity="${cut*.7}"`);
 r+=subs(t,[[0,'본전까지','딱 4원 남았는데'],[A(2),'어?','또 떨어집니다'],[A(3),'둘은 똑같이 샀습니다','한 주씩, 모두 5주'],[A(4),'아빠는 평단가 9,608원','오면 다 팔 계획'],[A(5),'9,604원!','4원이 모자랍니다'],[A(6),'차곡이는 오른 두 칸을','이미 팔았습니다'],[A(7),'두 번째 기회','또 4원…'],[A(8),'세 번째','또!! 4원…'],[A(9),'아빠 0원','차곡이 1,118원'],[A(10),'들고 있는 주식은','둘 다 똑같이 5주'],[A(11),'4원 때문에','못 판 적 있나요?']],[[0,['이해를 돕는 예시 · 1만원짜리 주식 · 2%마다 1주']],[A(5),['예시 · 산 값보다 2% 오르면 그 칸만 팔기','번 돈 = 판 칸만 더한 값 · 수수료 · 세금 빼기 전']],[A(10),['두 쪽 다 못 판 5주는 산 값보다 내려가 있어요','값이 한 번에 크게 오르면 평단가 쪽이 더 벌 수도 있어요']],[A(11),['차곡 = 정한 규칙대로 사고파는 자동매매 프로그램','원금 손실이 날 수 있어요']]]);
 r+=endc(t,AE(11)+.35);return r+hdr('평단가 vs 차곡 2탄','본전까지 딱 4원')}
