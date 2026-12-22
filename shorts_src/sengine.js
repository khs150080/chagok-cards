const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),3),spr=x=>{x=cl(x);return 1-Math.exp(-6*x)*Math.cos(9*x)};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const scenes=$$('.scene'),words=$$('.w'),subs=$$('.sub'),bubs=$$('.bub');
function sceneStyle(e,t){const a=+e.dataset.a,b=+e.dataset.b;let o=0,s=1,y=0,bl=0;if(t>=a&&t<=b){const k=a===0?1:(t-a)/0.45;o=cl(k*1.6);s=0.9+0.1*spr(k);y=60*(1-eo(k));const q=(b-t)/0.3;if(q<1){o*=cl(q);s*=1+0.04*(1-q);bl=8*(1-q)}}
 e.style.opacity=o;e.style.transform=`translateY(${y}px) scale(${s})`;e.style.filter=bl?`blur(${bl}px)`:'none'}
window.render=function(t){
 scenes.forEach(e=>sceneStyle(e,t));
 words.forEach(w=>{const k=+w.closest('.scene').dataset.a===0?1:(t-+w.dataset.t)/0.35;w.style.opacity=cl(k*2);w.style.transform=`translateY(${36*(1-eo(k))}px) scale(${0.85+0.15*spr(k)})`;w.style.setProperty('--k',eo((t-+w.dataset.t-0.15)/0.35))});
 subs.forEach(e=>{const k=(t-+e.dataset.t)/0.4;e.style.opacity=cl(k);e.style.transform=`translateY(${20*(1-eo(k))}px)`});
 $$('.ism,.srow,.vrow').forEach(e=>{const k=(t-+e.dataset.t)/0.4;e.style.opacity=cl(k*2);e.style.transform=`translateX(${-40*(1-eo(k))}px) scale(${0.9+0.1*spr(k)})`});
 $$('.qbar i').forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b;e.style.width=(100*(1-cl((t-a)/(b-a))))+'%'});
 $$('.qn').forEach(e=>{const a=+e.closest('.scene').dataset.a;const k=(t-a)/0.5;e.style.transform=`scale(${0.5+0.5*spr(k)}) rotate(${(1-eo(k))*-12}deg)`});
 bubs.forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b;let o=0,s=0;if(t>=a&&t<=b){const k=(t-a)/0.35;o=cl(k*3);s=spr(k);const q=(b-t)/0.2;if(q<1){o*=cl(q);s*=cl(q)}}
  e.style.opacity=o;e.style.transform=`scale(${s}) rotate(${Math.sin(t*5)*1.5}deg)`});
 let cur=PROG[0];for(const p of PROG)if(t>=p[0])cur=p;$('#chip').textContent=cur[2];$('#pnum').textContent=cur[1];$('#pfill').style.width=(cl(t/END)*100)+'%';
 let y=Math.sin(t*3.6)*12,r=Math.sin(t*2.2)*3,s=1;
 for(const j of JUMPS){const k=(t-j-0.85)/0.55;if(k>=0&&k<1){y-=Math.sin(k*Math.PI)*60;s=1+0.08*Math.sin(k*Math.PI);r+=Math.sin(k*Math.PI*2)*8}}
 $('#ch').style.transform=`translateY(${y}px) rotate(${r}deg) scale(${s})`;
 const bl=$('#ch .blink');if(bl){const ph=t%3.1;bl.style.transform=ph>2.9&&ph<3.05?'scaleY(.1)':'none'}
 const ty=$('#typed');if(ty)ty.textContent='차곡'.slice(0,Math.floor(cl((t-+ty.dataset.t)/0.6)*2+0.0001));
 const btn=$('#btn');if(btn)btn.style.transform=`scale(${1+0.04*Math.max(0,Math.sin(t*4))})`;
};
render(0);
