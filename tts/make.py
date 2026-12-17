import asyncio,json,edge_tts,os
V=os.environ.get('VOICE','ko-KR-SunHiNeural')
async def main():
    os.makedirs('tts/out',exist_ok=True)
    for x in json.load(open('tts/lines.json')):
        await edge_tts.Communicate(x['t'],V,rate='+8%').save(f"tts/out/{x['id']}.mp3")
asyncio.run(main())
