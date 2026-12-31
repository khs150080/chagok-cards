import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const TT=window.TM,DD=window.DR,END=window.END;
const W=1080,H=1920,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sg=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3),lp=(a,b,k)=>a+(b-a)*k;
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;document.getElementById('gl').appendChild(R.domElement);
const S=new T.Scene();S.background=new T.Color('#05070c');S.fog=new T.Fog('#05070c',18,46);
const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;
const cam=new T.PerspectiveCamera(38,W/H,.1,80);
const rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4});const C=new EffectComposer(R,rt);C.addPass(new RenderPass(S,cam));const bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.32,.6,.96);C.addPass(bloom);C.addPass(new OutputPass());
const key=new T.SpotLight('#ffe9d2',260,40,.62,.7,1.7);key.position.set(5,11,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.radius=5;S.add(key,key.target);
const rim=new T.SpotLight('#5b8cff',190,40,.8,.8,1.7);rim.position.set(-7,6,-7);S.add(rim,rim.target);
// 바닥: 은은한 반사
const refl=new Reflector(new T.PlaneGeometry(80,80),{textureWidth:540,textureHeight:960,color:0x8a8a8a});refl.rotation.x=-Math.PI/2;refl.position.y=-.012;S.add(refl);
const floor=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:'#0b0f18',roughness:.55,metalness:.3,transparent:true,opacity:.86}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const std=(c,r=.35,m=.1,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};

const G={};for(const k of['phone','cards','hill','cg'])S.add(G[k]=new T.Group());
const RED='#e0483d',BLU='#5b8fd6';
const label=(w,h,draw,pw,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(pw,pw*h/w),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,fog:false,depthWrite:false}));m.cv=x;m.tex=t;return m};
const F=(s,w=700)=>`${w} ${s}px P`;
S.background=new T.Color('#0a0c11');S.fog=new T.Fog('#0a0c11',12,32);
// 전화기
const pc=document.createElement('canvas');pc.width=720;pc.height=1500;const px=pc.getContext('2d'),ptx=new T.CanvasTexture(pc);ptx.colorSpace=T.SRGBColorSpace;ptx.anisotropy=8;
const ph=new T.Group();G.phone.add(ph);mesh(new RoundedBoxGeometry(1.62,3.3,.17,6,.08),std('#0d0f14',.22,.85,{clearcoat:1}),0,0,0,ph);const scr=new T.Mesh(new T.PlaneGeometry(1.5,3.125),new T.MeshBasicMaterial({map:ptx,toneMapped:false}));scr.position.z=.0865;ph.add(scr);
const scrL=new T.PointLight('#cfd8ea',0,9,1.6);scrL.position.set(0,1.6,.7);G.phone.add(scrL);
mesh(new RoundedBoxGeometry(9,.3,7,4,.06),std('#3a2a1f',.5,.05,{clearcoat:.4,clearcoatRoughness:.4}),0,.15,0,G.phone);
{const pts=[[0,0],[.42,0],[.47,.05],[.5,.5],[.5,1],[.46,1],[.45,.5],[.42,.1],[0,.1]].map(p=>new T.Vector2(...p));mesh(new T.LatheGeometry(pts,64),std('#e9e4da',.3,0,{clearcoat:.6}),1.5,.3,-1.9,G.phone);mesh(new T.TorusGeometry(.26,.055,16,40),std('#e9e4da',.3,0,{clearcoat:.6}),2.03,.82,-1.9,G.phone)}
function tex(mode,k,cur){const g=px.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#1b2130');g.addColorStop(1,'#0c0f17');px.fillStyle=g;px.fillRect(0,0,720,1500);px.textAlign='center';px.textBaseline='alphabetic';px.fillStyle='#fff';
 if(mode==='sms'){px.font=F(150,600);px.fillText('9:01',360,380);px.globalAlpha=k;const y=560+(1-k)*40;px.fillStyle='#eef0f4';px.beginPath();px.roundRect(44,y,632,300,48);px.fill();px.textAlign='left';px.fillStyle='#7b8494';px.font=F(46,600);px.fillText('새 문자',92,y+92);px.fillStyle='#1c2029';px.font=F(84,700);px.fillText('이 종목 사세요',88,y+206);px.globalAlpha=1}
 else{px.fillStyle='#aab2c2';px.font=F(60,600);px.fillText('팔 값',360,470);px.strokeStyle='#5a6478';px.lineWidth=6;px.beginPath();px.moveTo(120,690);px.lineTo(520,690);px.stroke();px.fillStyle='#fff';px.font=F(92,700);px.fillText('원',592,690);if(cur){px.fillStyle='#ff8a80';px.fillRect(140,582,8,86)}}ptx.needsUpdate=true}
// 두 장의 판
const slabM=std('#1a202c',.32,.25,{clearcoat:.8,clearcoatRoughness:.2});const slab=[['언제 살까','지금'],['언제 팔까','']].map((a,i)=>{const g=new T.Group();mesh(new RoundedBoxGeometry(4.3,1.16,.2,5,.08),slabM,0,0,0,g);const l=label(1200,320,(x,w,h)=>{x.fillStyle='#9aa4b8';x.font=F(112,600);x.fillText(a[0],340,166);x.fillStyle='#fff';x.font=F(150,700);x.fillText(a[1],880,166)},4.2);l.position.z=.106;g.add(l);G.cards.add(g);g.position.y=i?1.0:2.36;return g});
const cur=new T.Mesh(new T.PlaneGeometry(.022,.4),new T.MeshBasicMaterial({color:'#8d97ab'}));cur.position.set(.98,0,.11);slab[1].add(cur);
// 언덕 길과 공
const HP=[[-3.6,.7],[-2.6,.82],[-1.7,1.25],[-.95,2.05],[-.2,2.72],[.35,2.8],[.95,2.35],[1.6,1.45],[2.3,.72],[3.0,.42],[3.8,.36]].map(p=>new T.Vector3(p[0],p[1],0)),HC=new T.CatmullRomCurve3(HP,false,'catmullrom',.5);
{const sh=new T.Shape();const P=HC.getPoints(200);sh.moveTo(-3.6,0);P.forEach(p=>sh.lineTo(p.x,p.y));sh.lineTo(3.8,0);const g=new T.ExtrudeGeometry(sh,{depth:1.5,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:4});g.translate(0,0,-.75);mesh(g,std('#262e3d',.42,.2,{clearcoat:.6,clearcoatRoughness:.3}),0,0,0,G.hill)}
const edgeT=new T.Mesh(new T.TubeGeometry(HC,300,.014,8,false),new T.MeshBasicMaterial({color:'#8b95aa'}));edgeT.position.z=.77;G.hill.add(edgeT);
const ballM=std('#e9e6df',.2,.05,{clearcoat:1}),hb=mesh(new T.SphereGeometry(.3,64,48),ballM,0,0,0,G.hill);
const say=['더 오를 텐데','본전은 와야지'].map(s=>{const l=label(640,150,(x,w,h)=>{x.fillStyle='#f2f0ea';x.beginPath();x.roundRect(6,10,w-12,h-20,65);x.fill();x.fillStyle='#22262e';x.font=F(74,700);x.fillText(s,w/2,h/2+4)},2.5);G.hill.add(l);return l});
// 다람쥐와 상자
const lac=std('#c4160f',.18,.25,{clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2.2}),gd=std('#e3aa45',.22,1,{envMapIntensity:3});const bot=new T.Group();G.cg.add(bot);const crm=std('#ffd9d0',.45,0,{clearcoat:.4}),blk=std('#0b0c0e',.12,.1,{clearcoat:1}),wht=new T.MeshBasicMaterial({color:'#ffffff'}),pnk=std('#ff9d92',.5,0),dred=std('#a3120d',.22,.2,{clearcoat:1,envMapIntensity:2});const ball=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=mesh(new T.SphereGeometry(r,48,36),m,x,y,z,bot);o.scale.set(sx,sy,sz);return o};
ball(.54,lac,0,.54,0,1,.97,.94);ball(.4,crm,0,.4,.235,.96,.98,.82);
[-1,1].forEach(k=>{const e=ball(.17,lac,k*.33,1.02,0,.86,1.28,.6);e.rotation.z=-k*.28;const n=ball(.1,pnk,k*.33,1.03,.07,.8,1.3,.5);n.rotation.z=-k*.28;ball(.07,pnk,k*.31,.55,.4,1.1,.65,.5);ball(.11,lac,k*.17,.2,.49,1.1,.8,.8)});
{const c=new T.CatmullRomCurve3([[.2,.2,-.32],[.6,.22,-.42],[.86,.55,-.42],[.84,.95,-.38],[.62,1.2,-.36],[.46,1.12,-.36]].map(a=>new T.Vector3(...a)));const NT=220,V=[],I=[],R=36,fr=c.computeFrenetFrames(NT,false),v=new T.Vector3();for(let a=0;a<=NT;a++){const u=a/NT,q=c.getPointAt(u),r=.27*Math.pow(Math.sin(Math.PI*Math.min(.999,.1+u*.9)),.55);for(let b=0;b<=R;b++){const w=b/R*Math.PI*2;v.copy(q).addScaledVector(fr.normals[a],r*Math.cos(w)).addScaledVector(fr.binormals[a],r*Math.sin(w));V.push(v.x,v.y,v.z);if(a<NT&&b<R){const k=a*(R+1)+b;I.push(k,k+1,k+R+1,k+1,k+R+2,k+R+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();dred.side=T.DoubleSide;mesh(g,dred,0,0,0,bot)}
const eyes=[-1,1].map(k=>{const e=ball(.07,blk,k*.16,.72,.455,.9,1.25,.6);const w=new T.Mesh(new T.SphereGeometry(.022,16,12),wht);w.position.set(.02,.03,.065);e.add(w);return e});ball(.045,blk,0,.63,.55,1.25,.8,.7);
{const c=mesh(new T.CylinderGeometry(.17,.17,.05,48),std('#ffb921',.35,.35,{emissive:'#b06a00',emissiveIntensity:.45}),0,.24,.58,bot);c.rotation.x=Math.PI/2;const b=std('#8a5a00',.4,.6);mesh(new T.BoxGeometry(.17,.035,.02),b,0,.24,.61,bot);mesh(new T.BoxGeometry(.035,.17,.02),b,0,.24,.61,bot)}

const bM=()=>std('#c9ad8e',.5,0,{clearcoat:.35,clearcoatRoughness:.5,transparent:true});
const mkBox=(buy,sell)=>{const g=new T.Group();const b=mesh(new RoundedBoxGeometry(1.06,.9,.9,5,.06),bM(),0,.45,0,g);const l=label(440,320,(x,w,h)=>{x.fillStyle='#6a4a30';x.font=F(66,600);x.fillText('산 값',w/2,94);x.fillStyle='#2f1d10';x.font=F(106,700);x.fillText(buy,w/2,206)},1.0);l.position.set(0,.45,.456);g.add(l);const tg=new T.Group();const c=mesh(new RoundedBoxGeometry(1.06,.62,.06,4,.03),std('#f4f1ea',.5,0,{transparent:true}),0,.55,0,tg);mesh(new T.CylinderGeometry(.014,.014,.26,10),std('#9aa3b5',.4,.6),0,.12,0,tg);const m=label(440,260,(x,w,h)=>{x.fillStyle='#d0382e';x.font=F(62,600);x.fillText('팔 값',w/2,70);x.font=F(108,700);x.fillText(sell,w/2,176)},1.02);m.position.set(0,.55,.036);tg.add(m);tg.position.y=.9;g.add(tg);g.tag=tg;g.parts=[b,c];g.lab=[l,m];G.cg.add(g);return g};
const B1=mkBox('9,600','9,800'),B2=mkBox('9,800','10,000'),B3=mkBox('10,000','10,200');
const VY=v=>.95+(v-9600)/200*.92,BX=[-1.28,0,1.28];
// 지금 값: 얇은 빛 띠
const bar=new T.Mesh(new T.BoxGeometry(5.4,.03,.03),new T.MeshBasicMaterial({color:'#ffe3a8'}));bar.position.z=-.62;G.cg.add(bar);const bl=label(460,130,(x)=>{},1.12);bl.position.set(-1.92,0,.5);G.cg.add(bl);let lastV=0;
function setBar(v){const n=Math.round(v);if(n===lastV)return;lastV=n;const x=bl.cv;x.clearRect(0,0,460,130);x.fillStyle='#ffe3a8';x.beginPath();x.roundRect(4,8,452,114,57);x.fill();x.fillStyle='#231a08';x.font=F(74,700);x.fillText(n.toLocaleString('en-US'),230,68);bl.tex.needsUpdate=true}
const at=(p,q,f)=>{cam.position.set(...p);cam.lookAt(...q);cam.fov=f||38;cam.updateProjectionMatrix()};const mix=(a,b,k)=>a.map((x,i)=>lp(x,b[i],k));const show=n=>{for(const k in G)G[k].visible=n===k};
const fd=document.getElementById('fade'),B=window.CUT,Q=i=>TT['YH'+i],QE=(i,f=1)=>Q(i)+DD['YH'+i]*f;
const X1=QE(5,.36),X2=QE(5,.9),PV=[[Q(5)-.25,9600],[Q(5)+.2,9610],[X1,9800],[X1+.7,9760],[X2,10000],[X2+.8,10040],[Q(6)+.6,9930],[QE(6)+.3,9950]],pv=t=>{if(t<=PV[0][0])return 9600;let i=0;while(i<PV.length-2&&t>PV[i+1][0])i++;return lp(PV[i][1],PV[i+1][1],io(sg(t,PV[i][0],PV[i+1][0])))};
const alpha=(g,a)=>{g.parts.forEach(m=>m.material.opacity=a);g.lab.forEach(l=>l.material.opacity=a);g.visible=a>.01};
window.render=t=>{const c=window.words(t),t0=B[c],t1=B[c+1]??END,u=(t-t0)/(t1-t0);key.intensity=230;key.color.set('#fff1e0');rim.intensity=90;rim.color.set('#9db8e8');S.environmentIntensity=.3;bloom.strength=.12;key.position.set(4,10,8);key.target.position.set(0,0,0);refl.visible=floor.visible=true;
 if(c===0||c===6){show('phone');refl.visible=floor.visible=false;const L=c===6,k=L?1:eo(cl((t+.5)/.6));tex(L?'ask':'sms',k,Math.sin(t*6)>-.2);scrL.intensity=6;ph.position.set(0,1.93,.1);ph.rotation.set(-.2,L?.14-.16*u:.24-.2*u,!L&&t<.7?Math.sin(t*60)*.008*(1-t/.7):0);at(L?mix([.9,2.9,9.8],[.2,2.75,9.0],io(u)):mix([1.4,3.0,9.3],[.1,2.75,8.7],io(u)),[0,2.2,0])}
 else if(c===1){show('cards');slab.forEach((g,i)=>{const s=i?QE(2,.42):t0+.05,k=eo(sg(t,s,s+.7));g.visible=k>0;g.position.z=(1-k)*-1.6;g.rotation.x=(1-k)*-.5;g.position.y=(i?1.0:2.36)});cur.visible=Math.sin(t*6)>-.2;at(mix([-1.3,2.6,13.6],[.7,2.4,12.8],io(u)),[0,2.1,0])}
 else if(c===2){show('hill');const m=QE(3,.5),z=QE(3)+.3,s=t<m?lp(.04,.5,io(sg(t,t0+.1,m-.35)))+(t>m-.9?Math.sin((t-m)*7)*.003:0):lp(.5,.84,Math.pow(sg(t,m,z-.5),1.7)),p=HC.getPointAt(cl(s)),q=HC.getTangentAt(cl(s)),n=new T.Vector3(-q.y,q.x,0);hb.position.copy(p).addScaledVector(n,.31);hb.rotation.z=-s*22;const w=sg(t,t0+1.2,t0+1.6)*(1-sg(t,m-.1,m+.15)),w2=sg(t,m+1.0,m+1.4);say[0].material.opacity=w;say[1].material.opacity=w2;say.forEach(l=>l.position.set(cl(hb.position.x,-1.5,1.6),hb.position.y+.8,.9));at(mix([-2.0,3.2,16.2],[1.5,3.2,15.6],io(u)),[0,2.35,0])}
 else{show('cg');bot.visible=true;const blk_=(t%3.1)<.09?.12:1;eyes.forEach(e=>e.scale.y=1.25*blk_);
  if(c===3){B2.visible=B3.visible=bar.visible=bl.visible=false;alpha(B1,1);B1.position.set(.72,0,.1);B1.scale.setScalar(1.18);const k=eo(sg(t,QE(4,.5),QE(4,.5)+.6));B1.tag.visible=k>0;B1.tag.position.y=.9-(1-k)*.5;B1.tag.scale.setScalar(Math.max(.001,k));bot.position.set(-.78,0,.1);bot.rotation.y=.42-.1*Math.sin(t*1.3);bot.scale.setScalar(1.18);at(mix([-1.5,2.4,10.4],[.6,2.2,9.6],io(u)),[.05,1.45,0])}
  else{const v=pv(t);bar.visible=bl.visible=true;bar.position.y=bl.position.y=VY(v);setBar(v);[[B1,X1,9800],[B2,X2,10000],[B3,9e9,10200]].forEach(([g,x,s],i)=>{const k=io(sg(t,x,x+.9));g.scale.setScalar(.92);g.tag.visible=true;g.tag.position.y=.9;g.tag.scale.setScalar(1);g.position.set(BX[i]+.36,VY(s)-1.45+k*.55,0);alpha(g,1-k)});const k=io(sg(t,Q(6)-.2,Q(6)+.5));bot.scale.setScalar(.66);bot.position.set(lp(.35,1.35,k),0,.9);bot.rotation.y=.45-.15*Math.sin(t*1.2);const all=io(sg(t,B[4],B[6]));at(mix([-1.2,3.0,12.9],[.9,2.8,12.4],all),[0,2.15,0])}}
 const cut=Math.min(...B.slice(1).filter((x,i)=>i!==4).map(x=>Math.abs(t-x)));fd.style.opacity=cl(1-cut/.16);C.render()};
window.ready=1;
