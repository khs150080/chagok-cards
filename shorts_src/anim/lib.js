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
// 차곡이: (x,y)=바닥 가운데 · 12/29 형님 결정으로 동전탑 → 다람쥐 (원본 video/chagoki.py 와 같은 좌표) · n 은 예전 몸 칸 수 자리라 크기만 조금 키운다
const CGE='<path d="M67 122 C54 96 58 76 71 76 C84 76 97 86 102 110Z" fill="#e8423a"/><path d="M69 109 C64 96 67 87 73 87 C80 87 86 94 88 103Z" fill="#ffb3a9"/>';
function chagok(x,y,s,o={}){const t=o.t||0,k=1.12+(Math.min(o.n??3,8)-3)*.09,rot=o.rot||0,sx=o.sx||1,sy=o.sy||1,lx=(o.lx||0)*7,ly=(o.ly||0)*5,f=o.face||'smile',bl=(t%2.9)>2.75&&f!=='joy',pp=o.pop!=null?cl(o.pop):null,hop=pp!=null?Math.sin(pp*Math.PI)*40:0,wb=(o.wob||0)*Math.sin(t*5)*.8;
 const e=f==='joy'?ph('M85 144 q10 -13 20 0 M119 144 q10 -13 20 0','none',st('#1a1a1a',5.5)):g(`translate(${lx} ${ly}) ${bl?'translate(0 140) scale(1 .12) translate(0 -140)':''}`,[95,129].map(v=>el(v,140,8,11,'#1a1a1a')+el(v+3,136,3,3,'#fff')).join(''));
 const m=f==='worry'?ph('M103 168 q9 -8 18 0','none',st('#1a1a1a',4)):f==='joy'?ph('M102 161 q10 15 20 0z','#5a120d',st('#1a1a1a',3)):f==='talk'?ph(`M102 161 q10 ${5+13*Math.abs(Math.sin(t*13))} 20 0z`,'#5a120d',st('#1a1a1a',3)):'';
 const sw=f==='worry'?ph(`M164 ${108+(t*50)%26} q-10 16 0 20 q10 -4 0 -20z`,'#7fd0ff'):'',tl=Math.sin(t*3.2)*4,et=Math.sin(t*2.3)>.93?Math.sin(t*40)*5:0;
 const b=g(`rotate(${tl} 160 190)`,ph('M168 200 C230 190 236 110 196 82 C176 68 158 86 172 104 C190 128 176 160 150 170 Z','#c62f28')+ph('M178 96 C192 108 194 130 182 148','none',st('#ff8a7d',6)+' opacity=".7"'))
  +g(`rotate(${et} 84 112)`,CGE)+g(`translate(224 0) scale(-1 1) rotate(${et} 84 112)`,CGE)+el(112,158,64,62,'#e8423a')+el(112,176,38,34,'#ffd9d3')+e+el(77,158,10,6,'#ff9a8a','opacity=".8"')+el(147,158,10,6,'#ff9a8a','opacity=".8"')+el(112+lx*.5,154+ly*.5,6,4,'#1a1a1a')+m
  +'<circle cx="112" cy="196" r="20" fill="#f5b700" stroke="#c98f00" stroke-width="4"/>'+ph('M103 196H121M112 187V205','none',st('#8a5a00',5))+el(90,200,12,9,'#e8423a')+el(134,200,12,9,'#e8423a')+sw;
 return g(`translate(${x} ${y}) rotate(${rot+wb}) scale(${s*sx*k} ${s*sy*k})`,(o.sh===false?'':el(8,16,78,9,'#000','opacity=".25"'))+g(`translate(-122 ${-206-hop})`,b))}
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
