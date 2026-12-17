const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/'+(process.env.PG||'index_yt.html'));await p.waitForTimeout(800);
const mode=process.argv[2]||'check';
if(mode==='check'){for(const t of (process.argv[3]||'5').split(',')){await p.evaluate(t=>render(+t),t);await p.screenshot({path:`k_${t}.jpg`,type:'jpeg',quality:80})}}
else{fs.writeFileSync(process.env.EVF||'ev.json',JSON.stringify(await p.evaluate(()=>EV())));fs.mkdirSync(process.env.FR||'fr',{recursive:true});const FPS=30,N=Math.round(+(process.env.DUR||41.3)*FPS);
 for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:(process.env.FR||'fr')+`/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:88})}}
await b.close();})();
