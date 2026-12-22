const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),3),spr=x=>{x=cl(x);return 1-Math.exp(-6*x)*Math.cos(9*x)};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W=960,H=600,T0=10.4,T1=25.6,PMIN=9050,PMAX=10150;
const X=t=>40+(t-T0)/(T1-T0)*(W-170),Y=p=>30+(PMAX-p)/(PMAX-PMIN)*(H-60);
const TC=['#ff6b5f','#fb923c','#e879f9','#2dd4bf','#a3e635'];
const svg=$('#chart'),NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent=svg){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent.appendChild(e);return e}
// 눈금
for(const p of [9200,9400,9600,9800,10000]){el('line',{x1:30,x2:W-120,y1:Y(p),y2:Y(p),stroke:'#22252b','stroke-width':2});const tx=el('text',{x:W-110,y:Y(p)+8,fill:'#6b7078','font-size':30,'font-weight':700});tx.textContent=p.toLocaleString('ko-KR')}
const defs=el('defs',{});defs.innerHTML='<linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0524a" stop-opacity=".35"/><stop offset="1" stop-color="#f0524a" stop-opacity="0"/></linearGradient><linearGradient id="gb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b82f6" stop-opacity=".35"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></linearGradient><filter id="gl"><feGaussianBlur stdDeviation="6"/></filter>';
const gT=el('g',{}),area=el('path',{fill:'url(#gb)'}),lineG=el('path',{fill:'none',stroke:'#3b82f6','stroke-width':12,opacity:.35,filter:'url(#gl)'}),line=el('path',{fill:'none',stroke:'#3b82f6','stroke-width':6,'stroke-linejoin':'round','stroke-linecap':'round'});
const gM=el('g',{}),dotG=el('circle',{r:22,fill:'#fff',opacity:.18}),dot=el('circle',{r:10,fill:'#fff'}),gP=el('g',{});
// 칸 선 · 표시
const tiers=TL.tiers.map((L,i)=>{const c=TC[i%5];const ln=el('line',{y1:Y(L.bp),y2:Y(L.bp),stroke:c,'stroke-width':5,'stroke-dasharray':'12 8',opacity:0},gT);
 const lab=el('g',{opacity:0},gM);lab.innerHTML=`<rect x="-72" y="12" width="144" height="50" rx="10" fill="#0f1114" stroke="#f0524a" stroke-width="3"/><text x="0" y="46" text-anchor="middle" font-size="31" font-weight="900" fill="#ff8a80">B ${L.t}차</text><circle r="10" fill="#f0524a"/>`;
 const s=el('g',{opacity:0},gM);if(L.st)s.innerHTML=`<rect x="-92" y="-68" width="184" height="50" rx="10" fill="#0f1114" stroke="#3b82f6" stroke-width="3"/><text x="0" y="-33" text-anchor="middle" font-size="31" font-weight="900" fill="#93c5fd">S ${L.t}차 +2%</text><circle r="10" fill="#3b82f6"/>`;
 const pr=el('text',{opacity:0,'font-size':30,'font-weight':900,fill:c},gT);pr.textContent=L.t===1?`1차 · 처음 산 값 ${L.bp.toLocaleString('ko-KR')}`:`${L.t}차 ${L.bp.toLocaleString('ko-KR')}`;
 const money=el('g',{opacity:0},gP);if(L.st)money.innerHTML=`<path d="M18 6h20l-5 9h-10z" fill="#c8901a"/><path d="M28 15c-15 0-25 13-25 27 0 13 10 22 25 22s25-9 25-22c0-14-10-27-25-27z" fill="#f6c443" stroke="#b07a10" stroke-width="2"/><text x="28" y="50" text-anchor="middle" font-size="24" font-weight="900" fill="#7a4f00">+</text><rect x="60" y="8" width="210" height="56" rx="28" fill="#f6c443"/><text x="165" y="47" text-anchor="middle" font-size="34" font-weight="900" fill="#3a2600">+${(L.amt||0).toLocaleString('ko-KR')}원</text>`;
 const conf=[];if(L.st)for(let k=0;k<18;k++){const a=k/18*Math.PI*2+i,sp=140+((k*37)%60);conf.push({e:el('rect',{width:12,height:6,rx:2,fill:['#f6c443','#f0524a','#93c5fd','#fff'][k%4],opacity:0},gP),a,sp})}
 return {L,c,ln,lab,s,pr,money,conf}});
const ban=el('g',{opacity:0});ban.innerHTML='<rect x="390" y="462" width="580" height="98" rx="20" fill="#f6c443"/><text x="680" y="504" text-anchor="middle" font-size="31" font-weight="800" fill="#3a2600">처음 산 값까지 안 왔는데</text><text x="680" y="544" text-anchor="middle" font-size="36" font-weight="900" fill="#3a2600">번 돈 +'+TL.tiers.reduce((a,L)=>a+(L.amt||0),0).toLocaleString('ko-KR')+'원</text>';
const pts=TL.pts,words=$$('.w'),subs=$$('.sub'),scenes=$$('.scene');
function sceneStyle(e,t){const a=+e.dataset.a,b=+e.dataset.b;let o=0,s=1,y=0,bl=0;if(t>=a&&t<=b){const k=a===0?1:(t-a)/0.55;o=cl(k*1.6);s=0.9+0.1*spr(k);y=60*(1-eo(k));const q=(b-t)/0.35;if(q<1){o*=cl(q);s*=1+0.04*(1-q);bl=8*(1-q)}}
 e.style.opacity=o;e.style.transform=`translateY(${y}px) scale(${s})`;e.style.filter=bl?`blur(${bl}px)`:'none'}
window.render=function(t){
 scenes.forEach(e=>sceneStyle(e,t));
 words.forEach(w=>{const k=(+w.dataset.t<2)?1:(t-+w.dataset.t)/0.35;w.style.opacity=cl(k*2);w.style.transform=`translateY(${36*(1-eo(k))}px) scale(${0.85+0.15*spr(k)})`;w.style.setProperty('--k',eo((t-+w.dataset.t-0.15)/0.35))});
 subs.forEach(e=>{const k=(t-+e.dataset.t)/0.4;e.style.opacity=cl(k);e.style.transform=`translateY(${20*(1-eo(k))}px)`});
 // 결과 숫자
 const n=$('#num');if(n){n.textContent='+'+AMT.toLocaleString('ko-KR')+'원';n.style.transform=`scale(${1+0.10*Math.max(0,1-Math.abs(t-4.2)/0.35)})`}   // 12/17 형님: 멈춘 화면에서도 0원이 아니라 실제 금액
 const sp=$('#spk');if(sp){let d='';const m=cl((t-0.5)/2.5)*60;for(let i=0;i<=m;i++){const x=i/60*800,y=95-i*1.2-Math.sin(i*.55)*14-(i%7)*1.5;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}sp.setAttribute('d',d)}
 // 차트
 const vis=pts.filter(p=>p[0]<=t);if(vis.length){let d='';vis.forEach((p,i)=>d+=(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1));line.setAttribute('d',d);lineG.setAttribute('d',d);
  const lp=vis[vis.length-1];area.setAttribute('d',d+`L${X(lp[0]).toFixed(1)} ${H} L${X(vis[0][0])} ${H}Z`);
  const rising=t>=17.95;line.setAttribute('stroke',rising?'#f0524a':'#3b82f6');lineG.setAttribute('stroke',rising?'#f0524a':'#3b82f6');area.setAttribute('fill',rising?'url(#ga)':'url(#gb)');
  dot.setAttribute('cx',X(lp[0]));dot.setAttribute('cy',Y(lp[1]));dotG.setAttribute('cx',X(lp[0]));dotG.setAttribute('cy',Y(lp[1]));dotG.setAttribute('r',22+8*Math.sin(t*6));
  const ph=$('#phase');if(ph){ph.textContent=rising?'오르는 중 ↑':'떨어지는 중 ↓';ph.className='ph'+(rising?' upph':'')}}
 let tot=0,lastS=-9;
 tiers.forEach(({L,ln,lab,s,pr,money,conf})=>{const bx=X(L.bt),by=Y(L.bp);const kb=(t-L.bt)/0.4;
  if(L.t===1){ln.setAttribute('x1',X(T0));}else ln.setAttribute('x1',bx);
  const xe=L.st?Math.min(X(Math.min(t,L.st)),X(L.st)):X(Math.min(t,T1));ln.setAttribute('x2',Math.max(+ln.getAttribute('x1'),xe));ln.setAttribute('opacity',t>=L.bt?(L.st&&t>L.st+0.6?0.35:1):0);
  pr.setAttribute('x',(L.t===1?X(T0):bx)+8);pr.setAttribute('y',by-12);pr.setAttribute('opacity',cl(kb));
  lab.setAttribute('transform',`translate(${bx},${by}) scale(${L.t===1?0:spr(kb)})`);lab.setAttribute('opacity',L.t===1?0:cl(kb*3));
  if(L.st){const ks=(t-L.st)/0.4,sx=X(L.st),sy=Y(L.sp);s.setAttribute('transform',`translate(${sx},${sy}) scale(${spr(ks)})`);s.setAttribute('opacity',cl(ks*3));
   if(t>=L.st){tot+=L.amt;lastS=Math.max(lastS,L.st)}
   const km=(t-L.st)/2.2;money.setAttribute('opacity',km<0?0:km<0.15?km/0.15:km>0.8?cl((1-km)/0.2):1);const pop=km<0.12?0.4+0.9*eo(km/0.12):1.3-0.3*eo((km-0.12)/0.2);
   const my=(sy-170<60)?(sy+60+60*eo(km)):(sy-170-110*eo(km));money.setAttribute('transform',`translate(${Math.min(W-290,Math.max(0,sx-130))},${my}) scale(${Math.max(0,pop)})`);
   conf.forEach(({e,a,sp})=>{const k=(t-L.st)/0.9;if(k<0||k>1){e.setAttribute('opacity',0);return}e.setAttribute('opacity',1-k);e.setAttribute('x',sx+Math.cos(a)*sp*eo(k));e.setAttribute('y',sy+Math.sin(a)*sp*eo(k)+120*k*k);e.setAttribute('transform',`rotate(${k*500} ${sx+Math.cos(a)*sp*eo(k)} ${sy+Math.sin(a)*sp*eo(k)+120*k*k})`)})}
 });
 {const k=(t-24.9)/0.5;ban.setAttribute('opacity',cl(k*2));ban.setAttribute('transform',`translate(680 511) scale(${0.6+0.4*spr(k)}) translate(-680 -511)`)}
 const ty=$('#typed');if(ty){const k=Math.floor(cl((t-45.5)/0.5)*2+0.0001);ty.textContent='차곡'.slice(0,k);}
 const tb=$('#tot');if(tb){tb.textContent=tot.toLocaleString('ko-KR')+'원';const kk=(t-lastS)/0.5;tb.style.transform=`scale(${kk>=0&&kk<1?1+0.35*Math.sin(kk*Math.PI):1})`}
 // 분산
 $$('.tile').forEach(e=>{const k=(t-+e.dataset.t)/0.4;e.style.opacity=cl(k*2);e.style.transform=`scale(${0.6+0.4*spr(k)})`});
 const DROP=29.9,kd=(t-DROP)/0.5;const bt=$('#bigt');
 if(bt){const down=t>=DROP;const sh=down&&kd<1?Math.sin(kd*40)*14*(1-kd):0;bt.style.transform=`translateX(${sh}px)`;bt.classList.toggle('down',down);$('#bigp').textContent=down?'−10%':'전부';
  $$('.tile').forEach((e,i)=>{const sad=e.dataset.sad==='1';e.classList.toggle('down',sad&&down);const em=e.querySelector('em');
   if(sad){em.textContent=down?'−':'1칸';if(down&&kd<1)e.style.transform+=` translateX(${Math.sin(kd*40)*6*(1-kd)}px)`}
   const pop=e.querySelector('.tp');if(!sad&&pop){const st=DROP+0.3+(i%4)*0.42;let k=-1;if(t>=st){k=((t-st)%2.2)/2.2}
    if(k<0||t>35.6){pop.style.opacity=0}else{pop.style.opacity=k<0.1?k/0.1:k>0.7?cl((1-k)/0.3):1;pop.style.transform=`translate(-50%,${-46-70*eo(k)}px) scale(${k<0.1?0.5+0.7*k/0.1:1.2-0.2*cl((k-0.1)/0.2)})`;const n=Math.floor((t-st)/2.2);pop.textContent='+'+((1700+((i*7+n*13)%5)*100)).toLocaleString('ko-KR')}}});
  $('#onef').style.opacity=cl((t-DROP-0.4)/0.4);$('#manyf').style.opacity=cl((t-DROP-0.9)/0.4)}
 $$('.todo,.rest').forEach(x=>{const k=(t-+x.dataset.t)/0.4;x.style.opacity=cl(k*2);x.style.transform=`translateX(${-40*(1-eo(k))}px)`});
 $$('.nt').forEach(x=>{const k=(t-+x.dataset.t)/0.45;x.style.opacity=cl(k*2);x.style.transform=`translateY(${40*(1-eo(k))}px) scale(${0.9+0.1*spr(k)})`});
 {const c=$('#clk');if(c){const m=Math.round(cl((t-36.2)/7.2)*390);c.textContent=String(9+Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}}
 {const z=$('#zz');const on=t>37.0&&t<44.2;z.style.opacity=on?cl(Math.min(t-37,44.2-t)*2):0;z.style.transform=`translateY(${-10*Math.sin(t*2)}px)`}
 {const ar=$('#arw');if(ar)ar.style.transform=`translateY(${Math.abs(Math.sin(t*3.2))*24}px)`}
 const btn=$('#btn');if(btn)btn.style.transform=`scale(${1+0.04*Math.max(0,Math.sin((t-45.2)*4))})`;
 // 진행
 let cur=PROG[0];for(const p of PROG)if(t>=p[0])cur=p;$('#chip').textContent=cur[2];$('#pnum').textContent=cur[1];$('#pfill').style.width=(cl(t/TL.end)*100)+'%';
 // 캐릭터: 둥실 + 떨어질 때 떨림 + 팔 때 점프 + 끝에서 점프
 let y=Math.sin(t*3.6)*12,r=0,s=1;if(t>11&&t<17.9){r=Math.sin(t*22)*2.5}
 for(const {L} of tiers)if(L.st){const k=(t-L.st)/0.6;if(k>=0&&k<1){y-=Math.sin(k*Math.PI)*70;s=1+0.08*Math.sin(k*Math.PI)}}
 if(t>=DROP&&t<DROP+0.8){r=Math.sin((t-DROP)*40)*5}
 if(t>44.6){const k=((t-44.6)%1.4)/0.6;if(k<1)y-=Math.sin(k*Math.PI)*50}
 $$('.face').forEach(f=>{const d=!!f.closest('.down');f.querySelectorAll('.m').forEach(x=>x.style.opacity=d?0:1);f.querySelectorAll('.sm,.tear').forEach(x=>x.style.opacity=d?1:0)});
 $('#ch').style.transform=`translateY(${y}px) rotate(${r}deg) scale(${s})`;
 const bl=$('#ch .blink');if(bl){const ph=t%3.3;bl.style.transform=ph>3.1&&ph<3.25?'scaleY(.1)':'none'}
};
window.EV=()=>{const ev=[];TL.tiers.forEach(L=>{if(L.t>1)ev.push([L.bt,'B']);if(L.st)ev.push([L.st,'S'])});ev.push([4.0,'chime']);
 words.forEach(w=>{if(w.classList.contains('hl'))ev.push([+w.dataset.t,'hl'])});scenes.forEach(e=>{if(!e.classList.contains('capsc'))ev.push([+e.dataset.a,'whoosh'])});ev.push([17.95,'whoosh']);
 $$('.tile').forEach(e=>ev.push([+e.dataset.t,'tile']));$$('.todo').forEach(x=>ev.push([+x.dataset.t,'tile']));$$('.nt').forEach(x=>ev.push([+x.dataset.t,x.classList.contains('s')?'coin':'B']));ev.push([35.6,'whoosh']);ev.push([29.9,'drop']);$$('.tile').forEach((e,i)=>{if(e.dataset.sad==='1')return;const st=29.9+0.3+(i%4)*0.42;for(let t=st;t<35.6;t+=2.2)ev.push([t,'coin'])});ev.push([44.8,'chime']);return ev};
render(0);
