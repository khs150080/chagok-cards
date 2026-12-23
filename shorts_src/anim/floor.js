const {c1,c2,c3,c4,c5,c6,c7,c8,c9}=T,PR=['10,000원','9,800원','9,600원','9,410원','9,220원','9,030원','8,850원','8,670원'];
const SX=i=>40+i*300,SY=i=>700+i*170,W=300;
function stairs(n,o={}){let r='';for(let i=0;i<n;i++){const x=SX(i),y=SY(i),hot=o.hot===i;r+=rc(x,y,i===n-1?1600:W+2,2200,'url(#stp)')+rc(x,y,i===n-1?1600:W,20,hot?'#ffd54a':'#7f93bd',6)+tx(x+132,y+88,PR[i],47,hot?'#ffd54a':'#dbe4f7');if(i)r+=g(`translate(${x+8} ${y-86})`,rc(-52,-28,104,56,'#0d1530',18,'opacity=".75"')+tx(0,15,'−2%',42,'#6fb7ff'))}return r}
function ball(x,y,o={}){const rot=o.rot||0;return g(`translate(${x} ${y})`,el(0,58,50,9,'#000','opacity=".3"')+g(`rotate(${rot})`,el(0,0,62,62,'#ffc928')+el(-16,-20,18,13,'#ffe58a'))+(o.face==='sad'?el(-18,-4,6,9,'#3a2700')+el(18,-4,6,9,'#3a2700')+ph('M-12 24 q12 -12 24 0','none',st('#3a2700',5)):el(-18,-4,6,9,'#3a2700')+el(18,-4,6,9,'#3a2700')+ph('M-14 14 q14 14 28 0','none',st('#3a2700',5)))+(o.lab?g('translate(0 -104)',rc(-86,-34,172,60,'#ffc928',30)+tx(0,11,'주식 값',42,'#3a2700')+ph('M-14 22 L0 42 L14 22Z','#ffc928')):''))}
const bx=i=>SX(i)+W/2,by=i=>SY(i)-62;
// 공 위치: keys=[[시각,칸],…] 그 시각에 도착 (0.45초 통통)
function pos(t,K,d=.45){let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;let a=K[i][1],n=K[i+1];if(n&&t>n[0]-d){const k=(t-n[0]+d)/d;return{x:lp(bx(a),bx(n[1]),k),y:lp(by(a),by(n[1]),k*k*(3-2*k))-Math.sin(k*Math.PI)*150,i:a,mv:1}}const q=t-K[i][0],b=q<.4&&i?Math.sin(q/.4*Math.PI)*22:0;return{x:bx(a),y:by(a)-b,i:a,mv:0}}
function scene(t){const st_=T.K,ev=T.E;let p=pos(t,st_,T.dj),dn=t>=c8&&t<c9;
 let cx=0,cy=0;const N=dn||t>=c8-.1?8:3;if(dn){const k=cl((p.x-bx(2))/300,0,9);cx=-Math.max(0,p.x-bx(1)-120);cy=-Math.max(0,p.y-by(1)-60)}
 let R=g(`translate(${cx} ${cy})`,stairs(N,{hot:p.mv?-1:p.i})+ev.filter(e=>t>=e[0]&&t<(e[3]||1e9)&&e[1]==='b').map(e=>{const k=spr((t-e[0])/.4);return g(`translate(${bx(e[2])+92} ${SY(e[2])-6}) scale(${k})`,rc(-44,-62,88,58,'#e8423a',16)+tx(0,-18,'삼',44))}).join('')+ball(p.x,p.y,{lab:t<c3,face:dn?'sad':''}));
 return R}
function draw(t){const ev=T.E;let r=rc(0,0,1080,1920,'url(#nite)');for(let i=0;i<26;i++)r+=el((i*197)%1080,170+(i*131)%460,2.5+(i%3),2.5+(i%3),'#fff',`opacity="${.25+.3*Math.abs(Math.sin(t*1.3+i))}"`);
 r+=scene(t);
 // 아래 차곡이 무대
 r+=rc(0,1240,1080,680,'url(#stg)')+el(540,1602,330,34,'#000','opacity=".3"');
 let n=0,lastB=-9,lastS=-9;for(const e of ev)if(t>=e[0]){if(e[1]==='b'){n++;lastB=e[0]}else{n--;lastS=e[0]}}
 const kb=(t-lastB)/.32,dn=t>=c8&&t<c9,sq=t-lastB>.3&&t-lastB<.8?Math.exp(-(t-lastB-.3)*8)*Math.cos((t-lastB-.3)*24):0;
 const s=lp(1.95,1.5,cl((n-3)/4));
 r+=chagok(540,1590,s,{t,n:Math.max(n,0)+1,pop:kb<1&&lastB>lastS?ei(kb):null,sx:1+sq*.12,sy:1-sq*.12,face:dn?'worry':t-lastS<1?'joy':t>=c9?'joy':'smile',wob:dn?cl((n-3)/5)*1.5:0,ly:-.7,rot:dn?Math.sin(t*4)*cl((n-3)/5)*4:0});
 // 팔린 칸 → 동전
 for(const e of ev)if(e[1]==='s'&&e[0]<c9){const k=(t-e[0])/1.0;if(k>0&&k<1){const x=690+eo(k)*200,y=1500-Math.sin(cl(k*1.1)*Math.PI)*240;r+=g(`translate(${x} ${y}) scale(${1-.1*k})`,k<.35?el(0,0,120,28,'#ff5a4e')+el(0,-12,120,28,'#ff7a6e'):el(0,0,58,58,'#ffd54a')+el(0,0,45,45,'#ffb800')+tx(0,16,'+2%',38,'#5a3b00'),1-ei(k))}}
 const cnt=(T.fast&&t>=c7&&t<c8);
 r+=g('translate(170 1330)',rc(-120,-50,240,100,'#000',30,'opacity=".4"')+tx(0,17,`가진 칸 ${n}`,48,'#ffd54a'));
 if(cnt){const h=(t-c7)*5;r+=g('translate(900 1340)',el(0,0,74,74,'#fff')+ph(`M0 0 L${34*Math.sin(h/6)} ${-34*Math.cos(h/6)}`,'none',st('#1d2330',10))+ph(`M0 0 L${52*Math.sin(h*2)} ${-52*Math.cos(h*2)}`,'none',st('#ff5a4e',7)))}
 const H=[[0,'주식이 떨어지면','차곡이는 뭘 할까?'],[c2,'먼저','하나 삽니다'],[c3,'2% 떨어지면','하나 더 사고'],[c4,'또 떨어지면','또 하나'],[c5,'한 계단 오르면','방금 산 것만 팔고'],[c6,'또 오르면','또 하나 팔고'],[c7,'이걸 하루 종일','알아서 해요'],[c8,'계속 떨어지기만 하면','손해가 커져요 😥'],[c9,'떨어지면 하나, 오르면 하나','이게 차곡이에요']];
 let h=H[0];for(const x of H)if(t>=x[0]-.05)h=x;const k=h[0]===0?1:eo((t-h[0]+.05)/.25);
 r+=g(`translate(540 ${330+(1-k)*24})`,tx(0,-52,h[1],h[1].length>13?66:76,'#fff',out('#0b1226',14))+tx(0,58,h[2],96,h[0]===c8?'#6fb7ff':'#ffd54a',out('#0b1226',16)),h[0]===0?1:k);
 if(t>c9+D.c9-.3){const q=spr(sg(t,c9+D.c9-.3,c9+D.c9+.3));r+=g(`translate(540 1700) scale(${q})`,rc(-300,-52,600,104,'#e8423a',52)+tx(0,20,'차곡 · 주식 자동매매',54))}
 return r+top_()}
