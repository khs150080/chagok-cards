# 비교 화면 쇼츠 · [VER=rl 인스타 릴스판] python3 make.py <편 번호> [CHECK=초,초] → /home/claude/t5/s0N.mp4   (그림은 chagok-pixel-replay 의 비교 그림 그대로)
import json,os,re,subprocess,sys,wave,numpy as np
H='/home/claude/t5';S=os.path.dirname(os.path.abspath(__file__));PR='/home/claude/chagok-pixel-replay';FT=os.path.realpath(S+'/../../video/node_modules/pretendard/dist/web/static/woff2');SR=44100
EPS={'5':dict(comp='FindVs',v=['VF1','VF2','VF3','VF4'],start=.3,note='설명용 그림 · 실제 종목의 움직임이 아니에요 · 종목 추천 아님\n하단에 있어도 더 내릴 수 있고, 원금 손실이 날 수 있어요'),'4':dict(comp='SpreadVs',v=['VQ1','VQ2','VQ3','VQ4','VQ5'],start=.5,note='단순 계산 예시 · 나머지 종목의 값은 그대로라고 봤어요\n여러 종목이 함께 내리면 나눠 담아도 손실이 커져요'),'3':dict(comp='RuleVs',v=['VR1','VR2','VR3','VR4','VR7','VR6'],start=.4,note='설명용 예시 · 판 주식만 더한 값(수수료·세금 빼기 전)\n못 판 주식은 둘 다 들고 있고, 계속 내리면 차곡도 손실이 커져요'),'1':dict(comp='LeadVs',v=['VA1','VA2','VA6','VA8','VA7','VA9','VA3','VA5'],start=.75,note='원금 100만 원을 10만 원씩 나눠 들어가는 설명용 예시 · 리딩방 손익도 예시\n종목 추천 아님 · 원금 손실이 날 수 있어요'),'2':dict(comp='VsMotion',v=['VB1','VB7','VB8','VB5','VB6'],start=.3,note='설명용 예시 · 판 주식만 더한 값(수수료·세금 빼기 전)\n못 판 주식은 둘 다 아직 들고 있어요 · 원금 손실이 날 수 있어요')}
n=sys.argv[1];E=EPS[n];os.makedirs(H+'/w',exist_ok=True)
env=dict(os.environ,NODE_PATH=PR+'/node_modules');subprocess.check_call(['/home/claude/t3/node_modules/.bin/esbuild',S+'/entry.jsx','--bundle','--minify','--jsx=automatic','--alias:@c='+PR+'/src/components/chagok','--alias:@='+PR+'/src','--define:process.env.NODE_ENV="production"','--outfile='+H+'/b.js','--log-level=error'],env=env)
b=open(H+'/b.js').read().replace('"/v2/','"v2/');open(H+'/b.js','w').write(b)
src=''.join(open(f'{PR}/src/components/chagok/{f}.tsx').read() for f in('VsScenes','VsMotion','MoreVs','GuideVs','ReplayVs'))
m=re.search(r'const '+E['comp']+r' = \(\) => <VsStage[^>]*?loop=\{([\w.+ ]+)\} say=\{(\w+)\}',src);name=m[2]
f=next(open(f'{PR}/src/components/chagok/{f}.tsx').read() for f in('VsScenes','VsMotion','MoreVs','GuideVs','ReplayVs') if f'export const {E["comp"]} ' in open(f'{PR}/src/components/chagok/{f}.tsx').read())
loop=float(m[1]) if re.match(r'[\d.]+$',m[1]) else float(re.search(r'\b'+m[1]+r'\s*=\s*([\d.]+)',f)[1]);say=[float(x) for x in re.findall(r'^\s*\[([\d.]+), "',f[f.index(f'const {name}: Say[]'):].split('];')[0],re.M)]
D=[];T=[];MAP=[[0,E['start']]];t=.12
RL=os.environ.get('VER')=='rl';VO=E['v']+['VZ2' if RL else 'VZ1'];E['v']=VO;assert len(VO)==len(say)+1   # 자막마다 목소리 하나 · 마지막은 좋아요·구독
for i,s in enumerate(say+[loop]):
    k=E['v'][i];subprocess.check_call(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'{S}/../anim/voice/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.2','-ar',str(SR),'-ac','1',f'{H}/w/{k}.wav'])
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{H}/w/{k}.wav']));e=say[i+1] if i+1<len(say) else loop;a=max(s,E['start']) if i==0 else s
    seg=max(d+.35,(e-a)*.95) if i<len(say) else d+.35;T.append(t+(.12 if i else 0));D.append(d);t+=seg;MAP.append([round(t,3),e]) if i<len(say) else 0
OUT=T[-1]-.1;END=t+.9;print(n,'길이',round(END,2),MAP)
EP=dict(comp=E['comp'],MAP=MAP,END=END,OUT=OUT,NOTE=E['note'],RL=RL)
open(H+'/p.html','w').write(f'''<!doctype html><meta charset=utf-8><style>@font-face{{font-family:P;src:url(file://{FT}/Pretendard-Bold.woff2);font-weight:700}}@font-face{{font-family:P;src:url(file://{FT}/Pretendard-ExtraBold.woff2);font-weight:800}}@font-face{{font-family:P;src:url(file://{FT}/Pretendard-SemiBold.woff2);font-weight:600}}*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;overflow:hidden;background:#fff;font-family:P;position:relative}}svg text{{font-family:P;letter-spacing:-.02em}}
#cap{{position:absolute;top:62px;left:0;right:0;text-align:center;font-weight:800;font-size:62px;line-height:1.2;letter-spacing:-.04em;color:#15181f}}#cap .r{{color:#e11d2e;font-size:72px}}#top,#bot{{position:absolute;left:165px;width:750px}}#top{{top:240px}}#bot{{top:949px}}#top svg,#bot svg{{display:block;width:100%}}
#vs{{position:absolute;left:785px;top:900px;width:132px;height:84px;transform:rotate(-6deg);border:7px solid #14306e;border-radius:22px;background:#ffe14a;color:#14306e;font-weight:800;font-size:46px;display:flex;align-items:center;justify-content:center}}#out{{position:absolute;inset:0;background:rgba(255,255,255,.9);display:flex;flex-direction:column;align-items:center;justify-content:center}}#out img{{width:430px}}#out p{{font-weight:800;font-size:92px;line-height:1.22;letter-spacing:-.04em;color:#15181f;text-align:center;margin-top:36px}}#out div{{display:flex;gap:26px;margin-top:56px}}#out b{{display:flex;align-items:center;gap:16px;height:124px;padding:0 46px;border-radius:62px;font-size:54px;font-weight:800;color:#fff}}#out svg{{width:58px;height:58px}}#note{{position:absolute;top:1664px;left:0;right:0;text-align:center;font-size:27px;line-height:1.4;font-weight:600;color:#767d8a;white-space:pre-line}}</style><div id=st></div><script>window.EP={json.dumps(EP,ensure_ascii=False)}</script><script>Promise.all([600,700,800].map(w=>document.fonts.load(w+' 40px P','가A1'))).then(()=>{{const s=document.createElement('script');s.src='b.js';document.body.append(s)}})</script>''')
CK=os.environ.get('CHECK')
if CK: subprocess.check_call(['node',S+'/film.cjs','shot',CK]);raise SystemExit
sys.path.insert(0,S+'/../music');from bed import bed
N=int(END*SR);voc=np.zeros(N);sfx=np.zeros(N)
for i in range(len(VO)):
    w=wave.open(f'{H}/w/{VO[i]}.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32767;j=int(T[i]*SR);x=x/np.sqrt(np.mean(x**2))*.13;voc[j:j+len(x)]+=x[:N-j]
    if i: q=np.arange(int(.09*SR))/SR;k=np.sin(2*np.pi*900*q)*np.exp(-q*55);j=int((T[i]-.12)*SR);sfx[j:j+len(k)]+=k*.1
mus=bed('happy',END,[(0,END,1.0,'페이드')]).mean(0)[:N];en=np.convolve(np.abs(voc),np.ones(6000)/6000,'same');du=1-.45*np.minimum(1,en/.04);fade=np.minimum(1,(END-np.arange(N)/SR)/.8)
m=np.tanh((mus*.42*du+sfx)*fade+voc*1.5);m=m/np.abs(m).max()*.95;w=wave.open(H+'/w/a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
subprocess.check_call(['node',S+'/film.cjs','film',str(round(END*30)),H+'/w/v.mp4']);O=f'{H}/s{int(n):02d}{"_rl" if RL else ""}.mp4'
subprocess.check_call(['ffmpeg','-nostdin','-y','-loglevel','error','-i',H+'/w/v.mp4','-i',H+'/w/a.wav','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',O]);print('완성',O)
