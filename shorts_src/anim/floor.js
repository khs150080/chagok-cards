const {c1,c2,c3,c4,c5,c6,c7,c8,c9}=T,PR=['10,000원','9,800원','9,600원'],TR=['1차','2차','3차'];
const W=340,SX=i=>20+i*W,SY=i=>690+i*165;
const bx=i=>SX(i)+W/2,by=i=>SY(i)-62;
function own(t){const r=[0,0,0];for(const e of T.E)if(t>=e[0])r[e[2]]=e[1]==='b'?1:0;return r}
function lastEv(t,i){let r=null;for(const e of T.E)if(t>=e[0]&&e[2]===i)r=e;return r}
function stairs(t,hot){let r='';for(let i=0;i<3;i++){const x=SX(i),y=SY(i),h=hot===i,o=own(t)[i],e=lastEv(t,i),k=e?spr((t-e[0])/.4):0;r+=rc(x,y,i===2?1200:W+2,1200,'url(#stp)')+rc(x,y,i===2?1200:W,20,h?'#ffd54a':'#a9bdf0',6)+tx(x+W/2,y+82,PR[i],52,h?'#ffd54a':'#fff');
  if(e)r+=g(`translate(${x+W/2} ${y+136}) scale(${k})`,o?rc(-132,-36,264,72,'#e8423a',36)+tx(0,16,`${TR[i]} · 1주 삼`,46):rc(-112,-36,224,72,'#2f7de1',36)+tx(0,16,`${TR[i]} 팖 ✓`,46))}
 for(let i=1;i<3;i++)r+=g(`translate(${SX(i)} ${SY(i)-74})`,rc(-6,-30,112,60,'#16224a',20,'opacity=".85"')+tx(50,15,'−2%',42,'#8cc8ff'));return r}
function ball(x,y,lab){return g(`translate(${x} ${y})`,el(0,58,50,9,'#000','opacity=".25"')+el(0,0,62,62,'#ffc928')+el(-16,-20,18,13,'#ffe58a')+el(-18,-4,6,9,'#3a2700')+el(18,-4,6,9,'#3a2700')+ph('M-14 14 q14 14 28 0','none',st('#3a2700',5))+(lab?g('translate(0 -104)',rc(-86,-34,172,60,'#ffc928',30)+tx(0,11,'주식 값',42,'#3a2700')):''))}
function pos(t){const K=T.K,d=T.dj;let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i][1],n=K[i+1];if(n&&t>n[0]-d){const k=(t-n[0]+d)/d;return{x:lp(bx(a),bx(n[1]),k),y:lp(by(a),by(n[1]),k*k*(3-2*k))-Math.sin(k*Math.PI)*150,i:a,mv:1}}const q=t-K[i][0],b=q<.4&&i?Math.sin(q/.4*Math.PI)*22:0;return{x:bx(a),y:by(a)-b,i:a,mv:0}}
function hero(t){let r='';const o=own(t),n=o[0]+o[1]+o[2];let lb=-9,ls=-9;for(const e of T.E)if(t>=e[0]){if(e[1]==='b')lb=e[0];else ls=e[0]}
 const kb=(t-lb)/.32,sq=t-lb>.3&&t-lb<.8?Math.exp(-(t-lb-.3)*8)*Math.cos((t-lb-.3)*24):0,s=2.05,X=500,Y=1600;
 r+=el(X,Y+20,300,32,'#0b1a44','opacity=".3"')+chagok(X,Y,s,{t,n,pop:kb<1&&lb>ls?ei(kb):null,sx:1+sq*.12,sy:1-sq*.12,face:t-ls<1||t>=c9?'joy':'smile',ly:-.7,lx:t>c8&&t<c9?Math.sin(t*3):0});
 // 칸마다 이름표 (맨 아래 = 가장 싸게 산 칸)
 const list=[0,1,2].filter(i=>o[i]);list.forEach((i,j)=>{const y=Y-7-(n-1-j)*24*s,e=lastEv(t,i),k=spr((t-e[0]-.2)/.35);if(k>0&&!(t>c5-.05&&t<c6-.05))r+=ph(`M${X+165} ${y-12} H${X+205}`,'none',st('#ffd54a',5))+g(`translate(${X+335} ${y-12}) scale(${k})`,rc(-138,-22,276,44,'#fff',22)+tx(0,13,`${TR[i]} · ${PR[i]}`,33,'#1a2a58'))});
 for(const e of T.E)if(e[1]==='s'){const k=(t-e[0])/1.0;if(k>0&&k<1){const x=X+190+eo(k)*230,y=1560-Math.sin(cl(k*1.1)*Math.PI)*200;r+=g(`translate(${x} ${y})`,k<.35?el(0,0,120,28,'#c9302a')+el(0,-12,120,28,'#ff7a6e'):el(0,0,66,66,'#ffd54a')+el(0,0,52,52,'#ffb800')+tx(0,17,'+2%',44,'#5a3b00'),1-ei(k))}}
 const p=Math.max(lb,ls),kk=1+.18*Math.exp(-(t-p)*7);r+=g(`translate(150 1375) scale(${kk})`,rc(-130,-88,260,170,'#16224a',36)+tx(0,-30,'보유',44,'#b9c9f5')+tx(0,54,`${n}주`,86,'#ffd54a'));
 return r}
// 평균 값 vs 칸마다 따로
function compare(t){const k=eo((t-c5)/.35)*(1-eo((t-c6+.3)/.3));if(k<=0)return'';const u=t-c5,h=D.c5*.5;let r=rc(40,560,1000,1130,'#0f1a3c',48,'opacity="1"');
 const pl=(x,y,c,w=1)=>el(x,y+14,110*w,24,'#a8241e')+rc(x-110*w,y,220*w,14,'#a8241e')+el(x,y,110*w,24,c);
 r+=tx(290,668,'보통은',52,'#aab6d8')+tx(290,742,'평균 값 하나로',62,'#fff')+ph('M540 620 V1620','none','stroke="#33457d" stroke-width="5" stroke-dasharray="14 16"')+tx(790,668,'차곡이는',52,'#ff8f86')+tx(790,742,'독립 차수',72,'#ffd54a');
 const m=eio((u-.5)/.6);for(let i=0;i<3;i++)r+=pl(290,lp(900+i*120,1010+i*22,m),['#ff5a4e','#e8423a','#ff5a4e'][i]);
 r+=g(`translate(290 1180) scale(${spr((u-1)/.4)})`,rc(-190,-48,380,96,'#3a4672',30)+tx(0,18,'평균 9,800원',56))+g(`translate(290 1330) scale(${spr((u-1.3)/.4)})`,tx(0,0,'다 같이 묶여서',50,'#aab6d8')+tx(0,64,'같이 기다림 😴',50,'#aab6d8'));
 for(let i=0;i<3;i++){const y=880+i*220,q=spr((u-h-i*.25)/.4),ok=i===2?cl((u-h-1.1)/.3):0;r+=pl(690-0,y+ok*0,['#ff5a4e','#e8423a','#ff5a4e'][i],.8)+tx(690,y+12,TR[i],36)+g(`translate(890 ${y}) scale(${q})`,tx(0,-12,PR[i],46)+tx(0,44,'오르면 따로 팖',38,'#ffd54a'))}
 r+=g(`translate(790 1545) scale(${spr((u-h-1)/.4)})`,rc(-215,-46,430,92,'#e8423a',46)+tx(0,18,'칸마다 따로 팖!',50));
 return g(`translate(0 ${(1-k)*60})`,r,k)}
function draw(t){const day=sg(t,c8,c9-.2);let r=rc(0,0,1080,1920,'url(#nite)')+el(lp(560,960,t<c8?0:day),lp(540,500,Math.sin(day*3.14)),70,70,'#fff3b0');
 const cd=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,90,42,'#fff')+el(-60,14,60,32,'#fff')+el(64,14,66,34,'#fff')+el(10,-28,54,44,'#fff'),.85);r+=cd((760+t*12)%1300-100,560,.9)+cd((300+t*8)%1300-100,480,.6);
 const p=pos(t);r+=stairs(t,p.mv?-1:p.i)+ball(p.x,p.y,t<c3);
 r+=rc(0,1262,1080,700,'#7fbf6a')+rc(0,1262,1080,18,'#96d480')+hero(t);
 if(t>=c8-.1&&t<c9+.1){const k=spr((t-c8+.1)/.4),mn=540+Math.round(day*390),hh=Math.floor(mn/60),mm=String(mn%60).padStart(2,'0');let b=0,s=0;for(const e of T.E)if(t>=e[0]&&e[0]>c8)e[1]==='b'?b++:s++;
  r+=g(`translate(540 ${1755}) scale(${k})`,rc(-440,-62,880,124,'#16224a',40)+tx(-265,24,`${hh>12?'오후 '+(hh-12):hh===12?'낮 12':'오전 '+hh}:${mm}`,64,'#fff')+rc(-90,-12,490,24,'#33457d',12)+rc(-90,-12,490*Math.max(.03,day),24,'#ffd54a',12))}
 r+=compare(t);
 const H=[[0,'주식이 떨어지면','차곡이는 뭘 할까?'],[c2,'먼저','1주 삽니다'],[c3,'2% 떨어지면','1주 더 → 2주'],[c4,'또 떨어지면','또 1주 → 3주'],[c5,'평균 값(평단가) 말고','칸마다 따로!'],[c6,'한 계단 오르면','3차만 팔고'],[c7,'또 오르면','2차만 팔고'],[c8,'아침 9시 ~ 장 끝까지','하루 종일 자동!'],[c9,'칸마다 따로 · 하루 종일 자동','이게 차곡이에요']];
 let h=H[0];for(const x of H)if(t>=x[0]-.05)h=x;const k=h[0]===0?1:eo((t-h[0]+.05)/.25);
 r+=g(`translate(540 ${318+(1-k)*24})`,tx(0,-52,h[1],h[1].length>14?66:78,'#fff',out('#14306e',16))+tx(0,64,h[2],108,'#ffe14a',out('#14306e',20)),k);
 if(t>c9+.3){const q=spr(sg(t,c9+.3,c9+.8));r+=g(`translate(540 1765) scale(${q})`,rc(-370,-58,740,116,'#e8423a',58)+tx(0,22,(VER==='rl'?"댓글에 '차곡' 남겨 주세요":'차곡 · 주식 자동매매'),60))}
 return r+top_()}
