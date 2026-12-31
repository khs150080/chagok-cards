// 담백한 1편 · 지금 애니 그림체 (lib.js 의 아빠 · 차곡이) — 숫자 규칙: 9,600×1.02→9,800 · 9,800×1.02→10,000 · 10,000×1.02=10,200
const INK='#23262e',SUB='#8a8578',RD='#d8483f',BL='#3b6fb5',LN='#d9d2c3',FL=1390,Q=i=>window.TM['YH'+i],QE=(i,f=1)=>Q(i)+window.DR['YH'+i]*f;
const t7=(x,y,s,z,f=INK,e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" font-weight="700" letter-spacing="${-z*.03}" ${e}>${s}</text>`;
const floor_=ph(`M90 ${FL} H990`,'none',st(LN,6));
const box=(x,y,w,h,f='#fff',r=28,e=`stroke="${LN}" stroke-width="4"`)=>rc(x-w/2,y-h/2,w,h,f,r,e);
const fade=(s,o)=>`<g opacity="${cl(o)}">${s}</g>`,up=(s,k,d=26)=>fade(g(`translate(0 ${(1-eo(k))*d})`,s),k*1.6);
// 물건 한 개 (산 주식): 가운데 x, 바닥 y
function block(x,y,buy,sell,o={}){const k=o.tag??1;return g(`translate(${x} ${y})`,(o.sh===false?'':el(0,2,120,12,'#000','opacity=".08"'))+rc(-110,-150,220,150,o.c||'#e9b9a7',20)+rc(-110,-150,220,38,'#ffffff',20,'opacity=".25"')+t7(0,-84,'산 값',34,'#7a3f30')+t7(0,-36,buy,46,'#4c2018')+(k>0?g(`translate(0 -150) scale(1 ${eo(k)})`,ph('M0 0 V-40','none',st('#b9ad97',5))+rc(-118,-146,236,108,'#fff',16,`stroke="${RD}" stroke-width="5"`)+t7(0,-106,'팔 값',30,RD)+t7(0,-58,sell,46,RD)):''))}
function s1(t){const buz=t<2.6?Math.sin(t*46)*3*Math.max(0,Math.sin(t*3.1)):0;let r=floor_+man('dad',330,FL,1.42,{t,face:'flat',lx:.7,ly:-.1,aL:[-104,-250],aR:[128,-372]});
 r+=g(`translate(${742+buz} 900) rotate(${3+buz*.2})`,rc(-190,-330,380,690,'#2a2d35',50)+rc(-172,-312,344,654,'#fbfaf7',36)+t7(0,-222,'9:01',74)+g(`translate(0 -84)`,rc(-152,-74,304,170,'#eceae4',26)+t7(0,-22,'새 문자',32,SUB)+t7(0,50,'이 종목 사세요',50)));return r}
function s2(t){const a=Q(2)-.25,k=sg(t,a+.1,a+.5),k2=sg(t,QE(2,.42),QE(2,.42)+.4),cur=Math.sin(t*6)>-.2;let r=floor_;
 r+=up(box(540,600,900,170)+t7(300,623,'언제 살까',64,SUB)+t7(740,628,'지금',82),k)+up(box(540,796,900,170)+t7(300,819,'언제 팔까',64,SUB)+(cur?rc(736,760,7,72,'#b9b2a3'):''),k2);
 return r+man('dad',540,FL,.86,{t,face:t>QE(2,.8)?'sad':'flat',ly:-.9,aL:[-104,-150],aR:t>QE(2,.55)?[62,-452+Math.sin(t*7)*5]:undefined,tilt:t>QE(2,.6)?-5:0})}
// 오르면 못 팔고 내리면 못 팔고: 선 + 단추 앞에서 멈칫
const C3=[[0,1010],[110,985],[200,1000],[300,900],[380,925],[470,790],[540,770],[620,860],[700,835],[790,990],[860,970],[950,1090]];
const y3=x=>{let i=0;while(i<C3.length-2&&x>C3[i+1][0])i++;return lp(C3[i][1],C3[i+1][1],eio(cl((x-C3[i][0])/(C3[i+1][0]-C3[i][0]))))};
const Y3=x=>560+(y3(x)-770)*.82;
function s3(t){const m=QE(3,.5),a=Q(3)-.2,z=QE(3)+.3,x=t<m?lp(60,540,eio(sg(t,a,m-.25))):lp(540,950,eio(sg(t,m,z-.3))),dn=t>=m;let d='';for(let q=0;q<=x;q+=6)d+=(d?'L':'M')+(65+q)+' '+Y3(q);let r=ph(`M65 ${Y3(0)} H1015`,'none',st(LN,4)+' stroke-dasharray="4 16"')+ph(d,'none',st(INK,9))+el(65+x,Y3(x),15,15,dn?BL:RD);
 r+=floor_;const h=t<m?sg(t,a+1.0,a+1.5)-sg(t,a+1.8,a+2.2):sg(t,m+.9,m+1.35)-sg(t,m+1.75,m+2.15),b=[790,1300];r+=rc(b[0]-170,b[1]-72,340,144,'#fff',32,`stroke="${INK}" stroke-width="6"`)+t7(b[0],b[1]+24,'팔기',68);
 r+=man('dad',300,FL,.92,{t,face:dn?'sad':'flat',lx:.7,ly:-.7,dark:0,aL:[-104,-150],aR:[lp(100,330,eio(h)),lp(-190,-110,eio(h))]});
 const k=t<m?sg(t,a+.5,a+.9):sg(t,m+.4,m+.8),s=dn?'본전은 와야지':'더 오를 텐데';return r+(k>0?up(rc(440,950,470,116,'#fff',58,`stroke="${LN}" stroke-width="4"`)+ph('M452 1040 l-34 26 l62 -8Z','#fff')+t7(675,1028,s,58),k,14):'')}
function s4(t){const a=Q(4)-.25,k=sg(t,QE(4,.5),QE(4,.5)+.5);return floor_+g(`translate(720 ${FL}) scale(1.6)`,block(0,0,'9,600원','9,800원',{tag:k}))+g('translate(0 0)',chagok(310,FL,1.75,{t,n:3,face:'smile',lx:.9,ly:-.1,rot:k>0&&k<1?Math.sin(k*3.14)*7:0}))}
// 값이 오르며 팔 값에 닿은 것만 나간다
const V5=v=>1210-(v-9560)/(10240-9560)*600;
function shelf(t,v,s1_,s2_){let r='';[[9800,'9,800'],[10000,'10,000'],[10200,'10,200']].forEach(p=>{r+=ph(`M70 ${V5(p[0])} H1010`,'none',st(LN,4)+' stroke-dasharray="4 16"')+t7(972,V5(p[0])-14,p[1],44,SUB)});
 const Y=V5(v);r+=ph(`M200 ${Y} H1010`,'none',st(INK,6))+rc(26,Y-38,186,76,INK,38)+t7(119,Y+17,n0(v),48,'#fff');
 r+=t7(972,V5(10200)-76,'팔 값',34,RD);const items=[[9600,9800,s1_,330],[9800,10000,s2_,555],[10000,10200,9e9,780]];for(const[b,s,x,X]of items){const u=t-x,k=cl(u/.7);if(k>=1){r+=up(t7(X,V5(s)-18,'팔았습니다',42,RD,'stroke="#f3efe6" stroke-width="16" paint-order="stroke" stroke-linejoin="round"'),sg(u,.6,1),10);continue}
  const y=V5(s);r+=fade(g(`translate(${X} ${y-eo(k)*46})`,rc(-106,8,212,134,k>0?'#f6d9cf':'#fff',20,`stroke="${k>0?RD:'#cfc6b4'}" stroke-width="5"`)+t7(0,56,'산 값',32,SUB)+t7(0,116,n0(b),54)),1-ei(k))}
 return r}
const n0=v=>Math.round(v).toLocaleString('en-US');
const X1=()=>QE(5,.36),X2=()=>QE(5,.9),pv=t=>{const P=[[Q(5)-.25,9600],[Q(5)+.2,9610],[X1(),9800],[X1()+.7,9760],[X2(),10000],[X2()+.8,10040],[Q(6)+.6,9930],[QE(6)+.3,9950]];if(t<=P[0][0])return P[0][1];let i=0;while(i<P.length-2&&t>P[i+1][0])i++;return lp(P[i][1],P[i+1][1],eio(sg(t,P[i][0],P[i+1][0])))};
function s56(t){const k=sg(t,Q(6)-.2,Q(6)+.4);return shelf(t,pv(t),X1(),X2())+floor_+chagok(lp(540,780,eio(k)),FL,.95,{t,n:3,face:'smile',ly:t<Q(6)?-.9:-.7,lx:t<X1()?-.8:t<X2()?.2:.8,sh:true})}
function s7(t){const a=Q(7)-.25,cur=Math.sin(t*6)>-.2;return floor_+man('dad',270,FL,1.22,{t,face:'flat',lx:.3,ly:0,aL:[-104,-230],aR:[120,-300]})+chagok(790,FL,1.3,{t,n:3,face:'smile',lx:-.6})+up(box(740,740,540,260,'#fff',32,`stroke="${RD}" stroke-width="6"`)+t7(740,700,'팔 값',50,RD)+ph('M560 818 H850','none',st('#cfc6b4',6))+t7(910,822,'원',66)+(cur?rc(574,750,7,58,'#b9b2a3'):''),sg(t,a+.2,a+.6))}
const SC=[s1,s2,s3,s4,s56,s56,s7],SV=document.getElementById('s');
window.render=t=>{const c=words(t),q=window.CUT[c],o=c===0||c===5?1:cl((t-q)/.28);SV.innerHTML=fade(SC[c](t),o)};
