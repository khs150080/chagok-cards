const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
(async()=>{const[pg,out,a,b,check]=process.argv.slice(2);const B=await chromium.launch(),p=await B.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+pg);await p.waitForTimeout(800);
if(check){fs.mkdirSync(out,{recursive:true});for(const t of check.split(',')){await p.evaluate(t=>render(+t),t);await p.screenshot({path:`${out}/${String(Math.round(t*100)).padStart(6,'0')}.jpg`,type:'jpeg',quality:80})}await B.close();return}
const tmp=out.replace('.mp4','.part.mp4'),ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-color_range','tv','-c:v','libx264','-preset','veryfast','-crf','20','-g','60',tmp],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++){await p.evaluate(t=>render(t),i/30);const s=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();const c=await new Promise(r=>ff.on('close',r));await B.close();if(c)process.exit(1);fs.renameSync(tmp,out)})();
