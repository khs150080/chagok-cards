// 코스피 절벽 vs 차곡이가 번 돈 · 자료: 차곡의 여정 hist (9/23 코스피 가장 높은 날 ~ 12/24)
const H0=T.H,n=H0.length,XA=84,XB=1000,xi=i=>XA+(XB-XA)*i/(n-1),yk=v=>600+(-v)/34*640,yr=v=>1330-v/12277941*660,LOW=T.LOW;
const at=(f,c)=>{const i=Math.min(n-2,Math.floor(f)),u=f-i;return lp(H0[i][c],H0[i+1][c],u)};
const path=(f,y,c)=>{let d=`M${xi(0)} ${y(H0[0][c])}`;for(let i=1;i<=f;i++)d+=`L${xi(i).toFixed(1)} ${y(H0[i][c]).toFixed(1)}`;return d+`L${xi(f).toFixed(1)} ${y(at(f,c)).toFixed(1)}`};
const SM=[];for(let i=0;i<n;i++){let a=0,m=0;for(let j=-3;j<=3;j++){const q=cl(i+j,0,n-1);a+=yk(H0[q][1]);m++}SM.push(a/m)}
const ys=f=>{const i=Math.min(n-2,Math.floor(cl(f,0,n-1.01))),u=f-i;return lp(SM[i],SM[i+1],cl(u))-6};
function draw(t){const f1=LOW*(.3+.7*eio(sg(t,-.7,T.G2+.3))),fr=(n-1)*sg(t,T.G3+.2,T.G6+D.G6*.55),done=t>T.G3;let r=rc(0,0,1080,1920,'#13204a')+rc(0,0,1080,1920,'url(#bg6)');
 let w='';for(let i=0;i<6;i++)w+=ph(`M0 ${560+i*150} H1080`,'none','stroke="#fff" stroke-opacity=".07" stroke-width="3"');
 const dim=sg(t,T.G3,T.G3+.5);
 w+=ph(path(n-1,yk,1)+`L${XB} 1500 L${XA} 1500Z`,mix('#6f7fa8','#33416e',dim*.75))+ph(path(n-1,yk,1),'none',st(mix('#cdd8f5','#7c8bb5',dim*.7),9));
 [[0,'9/23'],[LOW,'11/25'],[n-1,'12/24']].forEach(([i,s])=>w+=tx(cl(xi(i),110,970),1428,s,36,'#aebbe0',bold));
 // 굴러떨어지는 개미들
 for(let i=0;i<6;i++){const d=i*4.2,f=cl(f1-d+Math.min(0,(f1-LOW)*0),0,LOW),end=f1>=LOW-.2,px=end?xi(LOW)-150+i*62:xi(f)+0,py=end?1330-(i%2)*44-(i===2?70:0):ys(f);
  if(f1-d<0&&!end){w+=ant(xi(0)+i*22-18,yk(0)-4,.62,{t:t+i,face:'shock',aL:[-74,-170],aR:[74,-170]});continue}
  const air=end?0:Math.abs(Math.sin(t*9+i*1.7))*46,seat=sg(t,T.G2+.2,T.G2+.45);
  w+=ant(end?lp(xi(LOW),px,seat):px,(end?lp(ys(LOW),py,seat):py)-air,.72,{t:t+i,face:end?(i%3?'dead':'cry'):'shock',rot:end?[-95,20,170,-30,95,185][i]*seat+Math.sin(t*4+i)*2:t*430+i*70,aL:[-74,-170],aR:[74,-170]})}
 // 빨간 선
 if(done){w+=ph(path(fr,yr,2),'none',st('#ff5a4e',34)+' opacity=".25"')+ph(path(fr,yr,2),'none',st('#ff5a4e',15));
  const tx0=xi(fr),ty=yr(at(fr,2)),k=spr((t-T.G4+.1)/.45);
  if(t<T.G4-.1)w+=g(`translate(${tx0} ${ty}) scale(${1+.25*Math.sin(t*14)})`,el(0,0,26,26,'#fff')+el(0,0,17,17,'#ff5a4e'))+tx(tx0+6,ty-70,'?',120,'#ffe14a',out('#13204a',14));
  else w+=chagok(Math.min(tx0,962),ty-12,.86*k,{t,n:3,face:fr<n-1?'joy':t>T.G8?'smile':'joy',rot:fr<n-1?Math.sin(t*9)*5:0});
  for(let i=4;i<n;i+=5)if(fr>i){const a=T.G3+.2+(T.G6+D.G6*.55-T.G3-.2)*i/(n-1),u=(t-a)/.9;if(u<1)w+=g('',coin(xi(i),yr(H0[i][2])-40-eo(u)*120,.62,Math.cos(u*12)||.1),1-sg(u,.7,1))}}
 const z=1+.62*(1-eio(sg(t,T.G1+D.G1*.7,T.G2+.5)))+.0*t,lead=cl(f1,0,LOW),cx=lp(540,cl(xi(lead)+40,340,740),z>1.01?1:0),cy=lp(960,ys(lead)+20,cl((z-1)*1.7));
 r+=cam(w,z,lp(540,cx,cl((z-1)*1.7)),cy,0,0);
 // 실시간 숫자
 const kv=at(cl(f1,0,n-1),1),end2=t>T.G3;
 r+=g(`translate(${end2?760:540} ${end2?520:1350}) scale(${end2?.62:1})`,rc(-330,-74,660,140,'#0b1533',34,'opacity=".9"')+tx(-160,22,end2?'코스피 최저':'코스피',end2?56:64,'#cdd8f5')+tx(end2?170:140,30,`−${Math.abs(end2?H0[LOW][1]:kv).toFixed(1)}%`,96,'#5fb0ff'));
 if(t>T.G4-.05){const k=spr((t-T.G4+.05)/.35);r+=g(`translate(392 ${lp(700,640,k)}) scale(${k})`,rc(-330,-92,660,176,'#e8423a',34)+tx(0,-28,'차곡이가 번 돈',50,'#ffe3df')+tx(0,56,'+'+won(at(fr,2)),84))}
 if(t>T.G7-.05&&t<T.G8){const k=spr((t-T.G7+.05)/.35);r+=g(`translate(392 830) scale(${k})`,rc(-330,-62,660,116,'#0b1533',30,'stroke="#34d399" stroke-width="6"')+tx(0,17,`못 판 것까지 +${won(5397974)}`,50,'#7ff0c4'))}
 if(t<T.G2+D.G2)r+=bub(600,1000,760,830,['으아아아!!'],sg(t,.25,.5)*(1-sg(t,T.G1+D.G1-.1,T.G1+D.G1+.1)),{z:62});
 r+=bub(470,1180,420,1010,['거기…','자리 있어요?'],sg(t,T.G8+D.G8*.45,T.G8+D.G8*.45+.3),{z:62});
 r+=hdr('남들 다 꼬꾸라질 때',done?'혼자 올라간 선':'이렇게 됩니다');
 r+=subs(t,[[T.G1,'코스피가','33% 꼬꾸라졌습니다'],[T.G2,'개미들은','이렇게 됐고요'],[T.G3,'그런데 혼자 올라가는','이 빨간 선은?'],[T.G4,'차곡이가','번 돈입니다',90],[T.G5,'시장이 출렁일 때마다','오른 칸만 팔아서'],[T.G6,'그렇게 쌓인 돈이','+12,277,941원',98],[T.G7,'못 판 주식까지 합쳐도','플러스입니다'],[T.G8,'개미가 묻습니다','거기 자리 있어요?']],
  [[0,['코스피 9월 23일(가장 높던 날) → 11월 25일 종가','12월 24일에는 9월 23일보다 25.9% 낮아요']],[T.G4,['실제 기록 · 7/31~12/24 실제 계좌 합계(미국 포함 · 12/26 환율) · 번 돈 = 판 주식만','원금은 계속 늘렸고 계좌가 마이너스인 날도 있었어요 · 미래 수익 보장 아님']]]);
 return r+endc(t,T.G8+D.G8+.35)}
