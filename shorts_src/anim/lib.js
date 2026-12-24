const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,k)=>a+(b-a)*k,sg=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-cl(x),3),ei=x=>{x=cl(x);return x*x*x},eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},spr=x=>{x=cl(x);return x<=0?0:1-Math.exp(-6*x)*Math.cos(9*x)};
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return '#'+p.map((v,i)=>Math.round(lp(v,q[i],cl(k))).toString(16).padStart(2,'0')).join('')};
const g=(tr,s,o=1)=>`<g transform="${tr}" opacity="${o}">${s}</g>`;
const el=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const rc=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const ph=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const st=(c,w)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const tx=(x,y,s,z,f='#fff',e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" font-weight="900" letter-spacing="${-z*.03}" ${e}>${s}</text>`;
const out=(c,w)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`;
// 말풍선: 꼬리 끝(x,y) · 가운데 bx,by
function bub(x,y,bx,by,lines,k,o={}){if(k<=0)return'';const z=o.z||66,h=lines.length*z*1.22+54,w=Math.max(...lines.map(l=>[...l].reduce((a,c)=>a+(/[가-힣]/.test(c)?.9:c===' '?.26:.42),0)))*z+84,f=o.f||'#fff';
 return g(`translate(${x} ${y}) scale(${spr(k)}) translate(${-x} ${-y})`,ph(`M${bx-30} ${by+(y>by?h/2-20:-h/2+20)} L${x} ${y} L${bx+34} ${by+(y>by?h/2-20:-h/2+20)}Z`,f)+rc(bx-w/2,by-h/2,w,h,f,44)+lines.map((l,i)=>tx(bx,by-h/2+27+z*(.93+i*1.22),l,z,o.c||'#16181d')).join(''))}
// 차곡이: (x,y)=바닥 가운데 · n=몸 칸 수
const LC=[['#e8423a','#a8241e'],['#ff5a4e','#b52b24']];
function chagok(x,y,s,o={}){const n=o.n??4,rot=o.rot||0,sx=o.sx||1,sy=o.sy||1,H=24;let b='';
 for(let i=0;i<n;i++){const pp=o.pop,k=1,rx=76-Math.min(i,4)*3.5,yy=pp!=null&&i>0?-(i-1+cl(pp))*H-Math.sin(cl(pp)*Math.PI)*46:-i*H,sl=pp!=null&&i===0?-(1-cl(pp))*430:0,wob=(o.wob||0)*Math.sin(i*.7+(o.t||0)*5)*i,c=LC[i%2];
  b+=g(`translate(${wob+sl} ${yy})`,el(0,0,rx,16,c[1])+rc(-rx,-13,rx*2,13,c[1])+el(0,-13,rx,16,c[0]),cl(k*4))}
 const hx=(o.wob||0)*Math.sin(n*.7+(o.t||0)*5)*n,nn=(o.pop!=null)?n-1+cl(o.pop):n,hy=-nn*H-30-(o.pop!=null?Math.sin(cl(o.pop)*Math.PI)*46:0),lx=(o.lx||0)*9,ly=(o.ly||0)*6,f=o.face||'smile',bl=((o.t||0)%2.9)>2.75&&f!=='joy';
 let e=f==='joy'?ph(`M${-29+lx} -2 q10 -13 20 0 M${9+lx} -2 q10 -13 20 0`,'none',st('#1a1a1a',5.5)):g(`translate(${lx} ${ly}) ${bl?'translate(0 -4) scale(1 .12) translate(0 4)':''}`,el(-18,-4,8,11,'#1a1a1a')+el(18,-4,8,11,'#1a1a1a')+el(-15,-8,3,3,'#fff')+el(21,-8,3,3,'#fff'));
 let m=f==='worry'?ph(`M${-9+lx} 20 q9 -8 18 0`,'none',st('#1a1a1a',4)):f==='joy'||f==='talk'?ph(`M${-12+lx} 12 q12 ${f==='talk'?6+10*Math.abs(Math.sin((o.t||0)*13)):18} 24 0z`,'#5a120d',st('#1a1a1a',3)):ph(`M${-10+lx} 14 q10 8 20 0`,'none',st('#1a1a1a',4));
 const sw=f==='worry'?ph(`M48 ${-24+((o.t||0)*50)%26} q-10 16 0 20 q10 -4 0 -20z`,'#7fd0ff'):'';
 b+=g(`translate(${hx} ${hy})`,ph('M0 -42 L0 -56','none',st('#fde047',5))+el(0,-60,7,7,'#fde047')+el(0,0,62,44,'#ff6b5f')+el(0,0,50,34,'#ff8276')+el(-36,12,10,6,'#ff9a8a')+el(36,12,10,6,'#ff9a8a')+e+m+sw);
 return g(`translate(${x} ${y}) rotate(${rot}) scale(${s*sx} ${s*sy})`,(o.sh===false?'':el(0,18,84,9,'#000','opacity=".25"'))+b)}
// 사람 머리
function head(who,o={}){const S='#f3c6a0',D='#e2a77d',t=o.t||0,lx=(o.lx||0)*8,ly=(o.ly||0)*6,f=o.face||'flat',bl=(t%3.3)>3.18;let r='';
 const eyes=(dx,y,z)=>f==='joy'?ph(`M${-dx-12} ${y} q12 -16 24 0 M${dx-12} ${y} q12 -16 24 0`,'none',st('#231a15',6.5)):bl?ph(`M${-dx-9} ${y} h18 M${dx-9} ${y} h18`,'none',st('#231a15',6)):el(-dx+lx,y+ly,z,z*1.2,'#231a15')+el(dx+lx,y+ly,z,z*1.2,'#231a15')+el(-dx+lx+3,y+ly-4,z*.35,z*.35,'#fff')+el(dx+lx+3,y+ly-4,z*.35,z*.35,'#fff');
 const mouth=(y,w)=>f==='joy'?ph(`M${-w} ${y} q${w} ${w*1.5} ${w*2} 0z`,'#7a2a20'):f==='talk'?el(lx*.5,y+6,w*.6,4+w*.5*Math.abs(Math.sin(t*14)),'#7a2a20'):f==='sad'?ph(`M${-w*.6} ${y+8} q${w*.6} ${-w*.7} ${w*1.2} 0`,'none',st('#7a3d2a',5)):ph(`M${-w*.6} ${y+4} h${w*1.2}`,'none',st('#7a3d2a',5));
 if(who==='dad'){r+=el(-80,8,15,21,D)+el(80,8,15,21,D)+rc(-78,-88,156,172,S,70)+ph('M-84 -18 C-92 -112 -30 -130 14 -118 C70 -122 98 -70 84 -14 C74 -34 66 -50 52 -60 C20 -48 -28 -46 -50 -62 C-64 -50 -74 -36 -84 -18Z','#2c2422')+ph(`M-52 ${-32+(f==='sad'?-4:0)} q16 -9 32 -1 M20 ${-33} q16 -8 32 1`,'none',st('#2c2422',7))+el(-20,60,2,2,'#b98b68')+el(14,64,2,2,'#b98b68');
  if(o.glass==='chart'){const u=t*70%120,ln=ph('M-60 -10 L-40 -16 L-22 2 L-4 -6 L14 12 L34 4 L52 20 L74 12 L92 26 L112 18 L132 34','none',st('#4aa3ff',5));
   r+=[-36,36].map((x,i)=>`<clipPath id="gl${i}${o.id||''}"><rect x="${x-29}" y="-24" width="58" height="46" rx="18"/></clipPath>`+rc(x-29,-24,58,46,'#0e2447',18)+`<g clip-path="url(#gl${i}${o.id||''})">`+g(`translate(${x-20-u*.45} ${-8+4*Math.sin(t*3)}) scale(.62)`,ln)+'</g>').join('')}
  else r+=eyes(36,0,8);
  if(o.dark)r+=[-36,36].map(x=>el(x,25,30,15,'#6a4b7d',`opacity="${.75*o.dark}"`)+el(x,17,24,8,'#4b3560',`opacity="${.6*o.dark}"`)+ph(`M${x-17} -8 l8 4 M${x+17} -8 l-8 4`,'none',st('#e0483f',2.5))).join('')+[-46,-30,-14,2,18,34].map((x,i)=>el(x,58+i%2*7,2.4,2.4,'#5a4636')).join('');r+=[-36,36].map(x=>rc(x-31,-26,62,50,'none',20,st('#15171c',7))).join('')+ph('M-5 -4 h10','none',st('#15171c',7))+ph('M-6 22 q6 9 12 0','none',st(D,6))+mouth(46,24)}
 else{r+=el(-70,10,13,17,D)+el(70,10,13,17,D)+el(0,0,72,70,S)+ph('M-75 4 C-86 -92 -30 -96 0 -94 C40 -98 86 -84 75 4 C68 -14 62 -26 56 -30 C30 -20 -30 -20 -56 -30 C-64 -22 -70 -12 -75 4Z','#3a2a22')+ph('M-6 -92 q4 -20 18 -20','none',st('#3a2a22',8))+el(-42,24,12,8,'#ff9d86','opacity=".7"')+el(42,24,12,8,'#ff9d86','opacity=".7"')+eyes(28,6,9)+mouth(32,17)}
 return r}
// 서 있는 사람: (x,y)=발 가운데
function man(who,x,y,s,o={}){const d=who==='dad',L=d?170:78,B=d?200:118,W=d?74:50,shirt=o.shirt||(d?'#4d6fa8':'#ffc83d'),pant=d?'#2b3447':'#3f7fd6',aw=d?40:28,sh=-(L+B)+34,w=o.walk||0,sit=o.sit;let r='';
 const leg=(k,sgn)=>{const a=Math.sin(w)*sgn*(w?26:0);return sit?ph(`M${k} ${-L-6} q${sit*50} -4 ${sit*70} 16 l${sit*6} ${L*.55}`,'none',st(pant,d?46:34))+el(k+sit*84,-L+L*.55+22,d?30:22,13,'#fff'):ph(`M${k} ${-L} L${k+a} -14`,'none',st(pant,d?50:34))+el(k+a+(o.dir||0)*8,-8,d?34:23,14,'#fff')};
 const arm=(p,k)=>{const q=p||[k*(W+16),sh+(d?150:88)];return ph(`M${k*(W-8)} ${sh+6} Q${lp(k*(W-8),q[0],.5)+k*14} ${lp(sh,q[1],.5)+12} ${q[0]} ${q[1]}`,'none',st(shirt,aw))+el(q[0],q[1],aw*.52,aw*.52,'#f3c6a0')};
 r+=leg(-W*.48,1)+leg(W*.48,-1);if(o.back)r+=arm(o.back,o.bk||1);
 r+=ph(`M${-W} ${-L+6} L${-W} ${sh+22} Q${-W} ${sh-24} ${-W+44} ${sh-24} L${W-44} ${sh-24} Q${W} ${sh-24} ${W} ${sh+22} L${W} ${-L+6} Q0 ${-L+26} ${-W} ${-L+6}Z`,shirt);
 if(!d)r+=ph('M0 '+(sh+34)+' l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z','#ff7a45');else r+=ph(`M-22 ${sh-22} L0 ${sh+10} L22 ${sh-22}`,'#dfe8f7');
 r+=o.aL!==null?arm(o.aL,-1):'';r+=o.aR!==null?arm(o.aR,1):'';
 r+=g(`translate(${o.hx||0} ${sh-(d?88:74)+(o.hy||0)}) rotate(${o.tilt||0})`,head(who,o));
 return g(`translate(${x} ${y}) rotate(${o.rot||0}) scale(${s*(o.flip?-1:1)} ${s})`,(o.sh===false?'':el(0,0,W*1.5,13,'#000','opacity=".22"'))+r)}
const top_=(c='#fff')=>tx(540,128,'<tspan fill="#ff5a4e">CHAGOK</tspan>  <tspan font-size="30" font-weight="700" letter-spacing="-1">홍보 · 원금 손실이 날 수 있어요</tspan>',42,c,'opacity=".9"');
const cam=(s,z,cx=540,cy=960,dx=0,dy=0)=>g(`translate(${540+dx} ${960+dy}) scale(${z}) translate(${-cx} ${-cy})`,s);
const S=document.getElementById('s');window.render=t=>{S.innerHTML=draw(t)};
