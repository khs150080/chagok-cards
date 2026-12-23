const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
(async()=>{const[pg,out,end]=process.argv.slice(2),N=Math.round(+end*30),tmp=out.replace('.mp4','.part.mp4');const ff=spawn('ffmpeg',['-nostdin','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-color_range','tv','-c:v','libx264','-preset','veryfast','-crf','19','-g','30',tmp].filter(x=>x!=='-nostdin'),{stdio:['pipe','inherit','inherit']});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+pg);await p.waitForTimeout(700);
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/30);const s=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();const c=await new Promise(r=>ff.on('close',r));await b.close();if(c)process.exit(1);fs.renameSync(tmp,out)})();
