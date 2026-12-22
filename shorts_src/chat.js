const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),3),spr=x=>{x=cl(x);return 1-Math.exp(-6*x)*Math.cos(9*x)};
const $=s=>document.querySelector(s),ms=[...document.querySelectorAll('.m')],H=$('#ms').clientHeight;
window.render=function(t){
 let y=0;ms.forEach(e=>{const a=+e.dataset.t,k=a===0?1:(t-a)/0.28;e.style.opacity=cl(k*3);e.style.transform=`scale(${k<=0?0:0.7+0.3*spr(k)})`;
  const need=Math.max(0,e.offsetTop+e.offsetHeight+14-H);if(k>0)y=y+(need-y)*eo(k*1.2)});
 $('#in').style.transform=`translateY(${-y}px)`;
 const s=$('.say'),k=(t-LAST)/0.3;if(s){s.style.opacity=cl(k*3);s.style.transform=`scale(${k<=0?0:spr(k)}) rotate(${Math.sin(t*6)*1.2}deg)`}
 let cy=Math.sin(t*4)*10,r=Math.sin(t*2.4)*3,sc=1;for(const a of TL){const q=(t-a)/0.4;if(a>0&&q>=0&&q<1){cy-=Math.sin(q*Math.PI)*26;r+=Math.sin(q*Math.PI*2)*5}}
 if(k>0&&k<3){cy-=Math.abs(Math.sin(k*Math.PI/1.5))*60;sc=1.08}
 $('#ch2').style.transform=`translateY(${cy}px) rotate(${r}deg) scale(${sc})`;
 $('#cta2').style.opacity=cl((t-(END-1.6))/0.3);
 const bl=$('#ch2 .blink');if(bl){const ph=t%2.9;bl.style.transform=ph>2.7&&ph<2.85?'scaleY(.1)':'none'}
};render(0);
