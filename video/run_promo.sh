set -e
cd "$(dirname "$0")"
mkdir -p ../promo
python tts.py
python tl.py >/dev/null
OUT=index_pr.html python page.py pr
rm -rf fr; PG=index_pr.html FR=fr EVF=ev.json DUR=51.6 node shot.cjs full
EVF=ev.json AOUT=a.wav VO=vo python audio7.py pr
ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i a.wav -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest -movflags +faststart ../promo/latest.mp4
OUT=index_nv.html python page.py nv
rm -rf fr; PG=index_nv.html FR=fr EVF=ev_nv.json DUR=51.6 node shot.cjs full
EVF=ev_nv.json AOUT=a_nv.wav VO=vo python audio7.py nv
ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i a_nv.wav -c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest -movflags +faststart ../promo/naver_${DAY//-/}.mp4
ffmpeg -y -loglevel error -ss 6 -i ../promo/latest.mp4 -frames:v 1 -q:v 4 ../promo/latest.jpg
python - <<PY
import json,os
json.dump({'day':os.environ['DAY'],'kospi':os.environ['KOSPI'],'amt':int(os.environ['AMT']),'sells':int(os.environ['NSELL'])},open('../promo/latest.json','w'),ensure_ascii=False)
PY
ls -la ../promo
