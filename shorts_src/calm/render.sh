# bash render.sh 2d|3d → /home/claude/t4/s01_2d.mp4 · s01_3d.mp4
V=$1; S=$(dirname $(realpath $0)); cd /home/claude/t4; python3 $S/build.py $V; cp $S/lead3d.js .; [ $V = 3d ] && npx esbuild lead3d.js --bundle --minify --outfile=b3d.js >/dev/null 2>&1; [ -f w/a.wav ] || python3 $S/snd.py
N=$(python3 -c "import json;print(round(json.load(open('tm.json'))['END']*30))"); P=4; L=""; : > w/l_$V.txt
for i in $(seq 0 $((P-1))); do node $S/film.cjs $((N*i/P)) $((N*(i+1)/P)) w/${V}_p$i.mp4 $V & echo "file ${V}_p$i.mp4" >> w/l_$V.txt; done; wait
ffmpeg -nostdin -y -loglevel error -f concat -i w/l_$V.txt -i w/a.wav -c:v copy -af loudnorm=I=-15:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart s01_$V.mp4 && echo DONE $V
