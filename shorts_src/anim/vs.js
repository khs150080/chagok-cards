const {e1,e2,e3,e4,e5,e6,E:EV,PT,L}=T,PE=(PT.length-1)/60,TR=i=>`${i+1}차`,won=n=>Math.round(n).toLocaleString('en-US');
const X0=196,X1=1008,CH=276,px=t=>X0+(X1-X0)*cl(t/PE),py=(p,y)=>y+(10000-p)/(10000-9040)*CH,pr=t=>PT[Math.min(PT.length-1,Math.max(0,Math.round(t*60)))];
const FB=[0,1,2,3,4,5].map(i=>EV.find(e=>e[1]==='b'&&e[2]===i)[0]);
function line(t,y,c,w){const n=Math.min(PT.length-1,Math.floor(t*60));let d='';for(let i=0;i<=n;i+=3)d+=(i?'L':'M')+px(i/60).toFixed(1)+' '+py(PT[i],y).toFixed(1);d+=`L${px(t).toFixed(1)} ${py(pr(t),y).toFixed(1)}`;return ph(d,'none',st(c,w))}
const coin=(x,y,s=1,sx=1)=>g(`translate(${x} ${y}) scale(${s*sx} ${s})`,el(0,0,40,40,'#e79a00')+el(0,-3,40,40,'#ffd54a')+el(0,-3,30,30,'#ffbf1f')+tx(0,10,'원',34,'#7a4d00'));
const flat=(x,y,k=1)=>g(`translate(${x} ${y})`,el(0,7,46,13,'#c98500')+rc(-46,0,92,7,'#c98500')+el(0,0,46,13,'#ffd54a')+el(0,0,34,8,'#ffc02e'),k);
// 동전 자리: 4줄로 쌓기
const slot=i=>[340+(i%4)*98,0-Math.floor(i/4)*19];
function panel(y,c,b){return rc(40,y,1000,600,c,44)+rc(40,y,1000,600,'none',44,`stroke="${b}" stroke-width="5"`)}
function topP(t){const y=352,cy=y+136;let r=panel(y,'#e9edf5','#b9c3d8')+`<g>`+rc(72,y+24,330,64,'#6b7690',32)+tx(237,y+70,'평단가 매매',46)+'</g>';
 const n=FB.filter(a=>t>=a).length,cur=L.slice(0,n).reduce((a,b)=>a+b,0)/n,pv=n>1?L.slice(0,n-1).reduce((a,b)=>a+b,0)/(n-1):cur,av=lp(pv,cur,eo((t-FB[n-1])/.35)),ay=py(av,cy);
 r+=(()=>{let d='',q=0;FB.slice(0,n).forEach((f,i)=>{q+=L[i];const Y=i===n-1?ay:py(q/(i+1),cy);d+=(i?`H${px(f)} V${Y}`:`M${px(f)} ${Y}`)});return ph(d+`H${px(t)}`,'none',st('#ff7a1a',6))+ph(`M${px(t)} ${ay} H${X1}`,'none',`stroke="#ff7a1a" stroke-width="6" stroke-dasharray="18 14" opacity=".75"`)})()+line(t,cy,'#5c6f96',8);
 FB.forEach((a,i)=>{const k=spr((t-a)/.35);if(k>0)r+=g(`translate(${px(a)} ${py(L[i],cy)}) scale(${k})`,el(0,0,17,17,'#fff')+el(0,0,11,11,'#5c6f96'))});
 r+=g(`translate(118 ${ay})`,rc(-66,-42,132,84,'#ff7a1a',18)+tx(0,-7,'평단가',34)+tx(0,29,won(av),33));
 r+=el(px(t),py(pr(t),cy),13,13,'#24365f');
 const nr=T.e2+1.5,q=spr((t-nr+.5)/.3)*(1-sg(t,nr+.75,nr+.95)),z=t>e4,s=y+572,mad=t>nr+.2;
 // 아래 선반
 r+=rc(64,y+446,952,132,'#d5dbe8',26);
 r+=g(`translate(160 ${y+498}) rotate(${z?10+Math.sin(t*1.6)*4:0}) scale(.8)`,head('dad',{t:z?3.2:t,face:q>0?'talk':mad?'sad':'flat',lx:.6,ly:-.6}));
 if(z)for(let i=0;i<3;i++){const u=(t*.55+i/3)%1;r+=tx(250+u*70+i*4,y+478-u*70,'z',30+u*34,'#6b7690',`opacity="${Math.sin(u*Math.PI)}"`)}
 r+=bub(236,y+486,410,y+400,['조금만 더!'],q>0?q:0,{z:50});
 const wb=eo((t-e4)/6);if(wb>0){const w=(a,b)=>ph(`M${330+a} ${y+576} L${330+b} ${y+576-104*wb}`,'none',st('#aab3c6',3));let o='';for(let i=0;i<=6;i++)o+=ph(`M330 ${y+576} L${330+150*wb*Math.cos(i*Math.PI/12)} ${y+576-124*wb*Math.sin(i*Math.PI/12)}`,'none',st('#aab3c6',3));for(let j=1;j<5;j++){let d='';for(let i=0;i<=6;i++)d+=(i?'L':'M')+(330+150*wb*j/4*Math.cos(i*Math.PI/12))+' '+(y+576-124*wb*j/4*Math.sin(i*Math.PI/12));o+=ph(d,'none',st('#aab3c6',3))}r+=o}
 r+=tx(856,y+490,'번 돈',38,'#5a6580')+tx(856,y+556,'0원',74,'#5a6580');return r}
function botP(t){const y=978,cy=y+136,s=y+572;let r=panel(y,'#17224a','#ff5a4e')+rc(72,y+24,440,64,'#e8423a',32)+tx(292,y+70,'차곡 · 칸마다 따로',46);
 const own=[0,0,0,0,0,0],last=[null,null,null,null,null,null];for(const e of EV)if(t>=e[0]){own[e[2]]=e[1]==='b'?1:0;last[e[2]]=e}
 L.forEach((p,i)=>{const yy=py(p,cy),e=last[i],k=e?t-e[0]:9,sold=e&&e[1]==='s',f=sold?Math.exp(-k*3):0;if(t<FB[i])return;const a=spr((t-FB[i])/.35);
  r+=ph(`M${X0-20} ${yy} H${X1}`,'none',`stroke="${own[i]?'#ff8a80':'#4a5a90'}" stroke-width="${own[i]?4:3}" stroke-dasharray="${own[i]?'0':'10 12'}" opacity=".75"`)+g(`translate(118 ${yy}) scale(${a*(1+f*.25)})`,rc(-58,-23,116,46,own[i]?'#e8423a':mix('#33457d','#ffd54a',f),23)+tx(0,13,TR(i),37,own[i]?'#fff':mix('#8d9cc8','#3a2700',f)))});
 r+=line(t,cy,'#ffffff',8);let tot=0,n=0,fly='';
 for(const e of EV)if(t>=e[0]){const x=px(e[0]),yy=py(PT[Math.round(e[0]*60)],cy);if(e[1]==='b')r+=g(`translate(${x} ${yy}) scale(${spr((t-e[0])/.3)})`,el(0,0,14,14,'#fff')+el(0,0,10,10,'#ff5a4e'));else{r+=g(`translate(${x} ${yy}) scale(${.42*spr((t-e[0])/.3)})`,el(0,0,40,40,'#ffd54a',st('#fff',8)));
   const [a,b]=slot(n),k=(t-e[0])/.62;if(k>=1){r+='';tot+=e[3]}else{const u=eio(k)*.6+k*.4,X=lp(x,a,u),Y=lp(yy,s-22+b,ei(k)*.55+k*.45)-Math.sin(k*Math.PI)*120;fly+=coin(X,Y,1.15-.25*k,Math.cos(k*14))+(k<.75?g(`translate(${cl(x,250,900)} ${yy-92-k*46})`,rc(-124,-34,248,62,'#ffd54a',31)+tx(0,13,`${TR(e[2])} +${won(e[3])}`,40,'#3a2700'),1-ei(k)):'')}n++}}
 r+=el(px(t),py(pr(t),cy),13,13,'#ffd54a');
 r+=rc(64,y+446,952,132,'#0e1734',26);let lt=-9,m=0;
 for(const e of EV)if(e[1]==='s'){const u=t-e[0]-.62;if(u>=0){const [a,b]=slot(m);r+=flat(a,s-20+b-Math.max(0,Math.exp(-u*9)*Math.sin(u*26))*14);lt=e[0]+.62}m++}
 const j=t-lt,h=j<.4?Math.sin(j/.4*Math.PI)*24:0;r+=chagok(166,s-10-h,.62,{t,n:3,face:tot?'joy':'smile',lx:.8,ly:-.4,rot:Math.sin(t*4)*2});
 const kk=1+.16*Math.exp(-j*7);r+=tx(856,y+490,'번 돈',38,'#aab6d8')+g(`translate(856 ${y+556}) scale(${j<2?kk:1})`,tx(0,0,`${tot?'+':''}${won(tot)}원`,60,'#ffd54a'));return r+fly}
function draw(t){let r=rc(0,0,1080,1920,'url(#nite)')+topP(t)+botP(t);
 const v=spr((t-.05)/.4)*(1+.05*Math.sin(t*5));r+=g(`translate(540 965) scale(${t<.05?1:v}) rotate(-7)`,rc(-84,-46,168,92,'#ffe14a',28,st('#14306e',8))+tx(0,24,'VS',72,'#14306e'));
 const H=[[0,'똑같은 주식, 똑같이 샀는데','번 돈이 다르다?'],[e2,'위는 평단가 올 때까지','기다림'],[e3,'아래 차곡이는','칸마다 따로 판다'],[e4,'떨어지면 또 사고','오르면 또 판다'],[e5,'위는 아직도 0원','아래는 차곡차곡'],[e6,'평단가를 기다리지 않는다','칸마다 따로 번다']];
 let h=H[0];for(const x of H)if(t>=x[0]-.05)h=x;const k=h[0]===0?1:eo((t-h[0]+.05)/.25);
 r+=g(`translate(540 ${(1-k)*20})`,tx(0,208,h[1],58,'#fff',out('#14306e',14))+tx(0,312,h[2],96,'#ffe14a',out('#14306e',18)),k);
 r+=tx(540,1622,'설명용 예시 · 칸마다 10주 · 번 돈은 판 칸만 더한 값(수수료 빼기 전) · 못 판 칸은 아직 들고 있어요',27,'#fff','opacity=".95" style="font-weight:700;letter-spacing:-.5px"');
 if(t>e6+.4){const q=spr((t-e6-.4)/.5);r+=g(`translate(540 1712) scale(${q})`,rc(-370,-56,740,112,'#e8423a',56)+tx(0,22,(VER==='rl'?"댓글에 '차곡' 남겨 주세요":'차곡 · 주식 자동매매'),60))}
 return r+top_()}
