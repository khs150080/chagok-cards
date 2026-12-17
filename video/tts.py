# 홍보 영상 목소리: 첫 문장은 그날 숫자 · 나머지는 고정 문장 (edge-tts · ko-KR-SunHiNeural)
import asyncio,json,os,subprocess,edge_tts
DAY=os.environ['DAY'];K=os.environ['KOSPI'];AMT=int(os.environ['AMT']);N=os.environ['NSELL']
mo,dd=int(DAY[5:7]),int(DAY[8:10])
def won(a):
    m,r=divmod(a,10000); return f"{m}만 {r:,}원" if r else f"{m}만 원"
updown='오른' if K.strip()[0]=='+' else '내린'
kk=K.strip().lstrip('+−-')
L={x['id']:x['t'] for x in json.load(open('../tts/lines.json'))}
L['l0']=f"{mo}월 {dd}일, 코스피가 {kk}% {updown} 날, 차곡은 {N}칸을 팔아서 {won(AMT)}을 벌었어요. 원리는 딱 네 가지, 꼭 저장해 두세요."
L['l4n']='돈 넣기 전에, 글 아래 링크에서 모의계좌로 먼저 해 보세요.'
L['l4p']='돈 넣기 전에, 영상 바로 아래 모의계좌 신청하기를 눌러서 먼저 해 보세요.'
FIT={'l0':10.1,'l1':7.2,'l2':7.9,'l3':9.6,'lA':8.2,'l4p':7.0,'l4n':7.0}
os.makedirs('vo',exist_ok=True)
async def main():
    for k in FIT: await edge_tts.Communicate(L[k],'ko-KR-SunHiNeural',rate='+8%').save(f'vo/{k}.mp3')
asyncio.run(main())
for k,lim in FIT.items():
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{k}.mp3']))
    a=max(1.1,round(d/lim,3))
    subprocess.check_call(['ffmpeg','-loglevel','error','-y','-i',f'vo/{k}.mp3','-filter:a',f'atempo={a}','-ar','44100','-ac','1',f'vo/{k}.wav'])
    print(k,round(d,2),a)
