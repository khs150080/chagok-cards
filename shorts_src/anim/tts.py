# 애니메이션 쇼츠 목소리 만들기 (GitHub Actions 에서만 됨)
import json, asyncio, os, edge_tts
H=os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/voice',exist_ok=True)
V={'n':('ko-KR-SunHiNeural','+6%','+0Hz'),'k':('ko-KR-SunHiNeural','+8%','+65Hz'),'d':('ko-KR-InJoonNeural','+0%','-6Hz'),'c':('ko-KR-HyunsuMultilingualNeural','+8%','+30Hz')}
async def go():
    for i,(w,t) in json.load(open(H+'/voice.json')).items():
        if os.path.exists(f'{H}/voice/{i}.mp3') and i not in os.environ.get('REDO','').split(','): continue   # 이미 있는 목소리는 그대로
        v,r,p=V[w]
        for k in range(6):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'{H}/voice/{i}.mp3'); break
            except Exception as e:
                print(i,str(e)[:80]); await asyncio.sleep(3+2*k)
                if k==5: raise
asyncio.run(go())
