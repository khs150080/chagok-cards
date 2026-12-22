const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const [pg,fr,end,check]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+pg);await p.waitForTimeout(800);fs.mkdirSync(fr,{recursive:true});
if(check){for(const t of check.split(',')){await p.evaluate(t=>render(+t),t);await p.screenshot({path:`${fr}/k_${t}.jpg`,type:'jpeg',quality:80})}}
else{const N=Math.round(+end*30);for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${fr}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:88})}}
await b.close();})();
