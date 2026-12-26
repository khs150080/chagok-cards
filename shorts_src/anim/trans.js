// 주식 언어 번역기 · 말(위) → 기계 → 뜻(아래 도장)
const ER=T.R13+D.R13,Q=[['R2','R3',['나','장기투자야'],['물렸음'],1,'#4d6fa8','flat'],['R4','R5',['배당 보고','산 거야'],['많이 물렸음'],2,'#3f8f6b','talk'],['R6','R7',['안 팔면','손해 아니야'],['아주 많이','물렸음'],3,'#8a5a3c','sad'],['R8','R9',['나 요즘','주식 안 해'],['앱 지웠음'],0,'#6a4b8d','flat'],['R10','R11',['오른 칸만 팔아서','챙겼어요'],['번역할 게','없습니다'],-1,'',''],['R12','R13',['나도 그거','하려고 했는데'],['안 했음'],0,'#4d6fa8','joy']];
const BG=['#ffd43b','#ffb84d','#ff8a5c','#b9a5ff','#ffe27a','#ffd43b'];
function gauge(x,y,v,t){return g(`translate(${x} ${y})`,rc(-46,-240,92,480,'#fff',46,'stroke="#1c2b57" stroke-width="10"')+rc(-28,222-440*v,56,440*v,v>.9?'#e8423a':v>.5?'#ff8a1f':'#3f7fd6',28)+tx(0,300,'물림',46,'#1c2b57'))}
function draw(t){let i=0;for(let j=0;j<Q.length;j++)if(t>=T[Q[j][0]]-.12)i=j;const[a,b,L1,L2,lv,shirt,fc]=Q[i],ta=T[a],tb=T[b],nx=i<5?T[Q[i+1][0]]-.12:1e9,intro=false,me=i===4,k=i?eo(sg(t,ta-.12,ta+.14)):1,ex=ei(sg(t,nx-.12,nx)),X=lp(-700,0,k)+1100*ex,boom=lv===3&&t>tb+D[b]*.45;
 const sh=boom&&t<tb+D[b]*.45+.7?Math.sin(t*90)*12:0;let r=rc(0,0,1080,1920,BG[i])+g(`translate(${sh} 0)`,ray(540,1010,1500,20,'#fff',t*10,.22));
 let w='';const p0=[.12,.35,.62,.12,0,.12][i],p1=[.35,.62,1,.12,0,.12][i];
 // 말하는 사람
 const tkk=talk(t,a),X2=intro?0:X;
 w+=g(`translate(${X2} 0)`,(me?chagok(300,1010,1.75,{t,n:4,face:tkk?'talk':'joy'}):man('dad',280,1400,1.38,{t,face:intro?'flat':tkk?'talk':t>tb+.1?(i===5?'sad':'flat'):fc,shirt:shirt||'#4d6fa8',lx:t>tb?-.9:.3,ly:t>tb?-.4:0,aR:tkk?[120,-330+Math.sin(t*10)*16]:null,hy:t>tb+.05&&!me?6:0}))
  +(intro?'':bub(me?400:410,me?860:820,650,610,L1,i?sg(t,ta-.02,ta+.2):1,{z:me?74:90})));
 // 기계
 w=`<clipPath id="up"><rect x="-400" y="380" width="1900" height="690"/></clipPath><g clip-path="url(#up)">`+w+'</g>';
 const wob=t>tb-.35&&t<tb?Math.sin(t*80)*6:0;
 w+=g(`translate(${wob} 0)`,rc(60,1040,960,400,'#1c2b57',50)+rc(60,1040,960,400,'none',50,'stroke="#0f1838" stroke-width="10"')+rc(100,1120,880,280,me&&t>tb?'#0b3b2c':'#f7f9ff',30)+tx(540,1098,'주식 언어 번역기',44,'#ffe14a')+[150,930].map(x=>el(x,1082,14,14,Math.sin(t*12+x)>0?'#ff5a4e':'#5a2a2a')).join(''));
 if(intro)w+=tx(540,1290,'듣는 중…',96,'#1c2b57');
 else if(t<tb-.02)w+=tx(540,1290,'번역 중'+'.'.repeat(1+Math.floor(t*6)%3),84,'#8d99b8');
 else{const q=spr((t-tb+.02)/.28),s=lp(2.2,1,cl(q)),c=me?'#7ff0c4':'#e8423a',one=L2.length<2;w+=g(`translate(540 ${1260}) rotate(${me?0:-4}) scale(${s})`,(me?'':rc(-400,-118,800,236,'none',30,`stroke="${c}" stroke-width="12"`))+(one?tx(0,52,L2[0],L2[0].length>5?138:168,c):tx(0,-14,L2[0],100,c)+tx(0,92,L2[1],100,c)),cl(q*2))}
 if(lv>=0&&i<3&&!intro)w+=g(`translate(${X*.0} 0)`,gauge(960,790,lp(p0,p1,eo(sg(t,tb,tb+.5))),t));
 if(boom){const u=(t-tb-D[b]*.45)/.8;w+=[...Array(10)].map((_,j)=>{const an=j*.63;return tx(960+Math.cos(an)*u*420,640+Math.sin(an)*u*420+u*u*300,j%2?'💥':'💦',90,'#fff',`opacity="${1-cl(u)}"`)}).join('')}
 if(me&&t>ta+.2){const v=eo(sg(t,ta+D[a]*.25,ta+D[a]*.9));w+=g('translate(700 880)',rc(-310,-92,620,176,'#e8423a',36)+tx(0,-28,'7/31~12/24 번 돈',46,'#ffe3df')+tx(0,54,'+'+won(12277941*v),80))}
 r+=g(`translate(${sh} 0)`,w)+hdr('주식 하는 사람 말','진짜 뜻은?','#1c2b57');
 const S1=[[0,'"나','장기투자야"'],[T.R3,'물렸다는','뜻입니다'],[T.R4,'"배당 보고','산 거야"'],[T.R5,'많이 물렸다는','뜻입니다'],[T.R6,'"안 팔면','손해 아니야"'],[T.R7,'아주 많이','물렸다는 뜻입니다'],[T.R8,'"나 요즘','주식 안 해"'],[T.R9,'앱을 지웠다는','뜻입니다'],[T.R10,'"오른 칸만 팔아서','챙겼어요"'],[T.R11,'이건','번역할 게 없습니다'],[T.R12,'"아, 나도 그거','하려고 했는데"'],[T.R13,'안 했다는','뜻입니다']];
 r+=subs(t,S1,[[0,['웃자고 만든 이야기 · 특정 종목 이야기가 아니에요','']],[T.R10-.1,['실제 기록 · 7/31~12/24 계좌 7개 합계(미국 포함 · 12/26 환율) · 판 주식만 더한 값','원금은 계속 늘렸고 못 판 주식도 있어요 · 과거 결과이며 미래 수익 보장 아님']],[T.R12,['웃자고 만든 이야기 · 차곡이 = 규칙대로 사고파는 자동매매','차곡이도 못 판 주식은 들고 있어요 · 원금 손실이 날 수 있어요']]],'#1c2b57');
 return r+endc(t,ER+.5,'#1c2b57')}
