import asyncio,json,os
V=os.environ.get('VOICE','ko-KR-SunHiNeural')
L=json.load(open('tts/lines.json')); os.makedirs('tts/out',exist_ok=True)
try:
    import edge_tts
    async def main():
        for x in L: await edge_tts.Communicate(x['t'],V,rate='+8%').save(f"tts/out/{x['id']}.mp3")
    asyncio.run(main()); print('edge ok')
except Exception as e:
    print('edge 실패 → gTTS', e)
    from gtts import gTTS
    for x in L: gTTS(x['t'],lang='ko').save(f"tts/out/{x['id']}.mp3")
