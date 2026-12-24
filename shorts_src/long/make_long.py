# 긴 영상(가로 1920x1080) · CHECK=1,2 → 그림만 · AUDIO=1 → 소리만
import os, json, re, subprocess, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); AN = H + '/../anim'; VID = H + '/../../video'; W = H + '/work_long'; os.makedirs(W, exist_ok=True); SR = 44100
SC = [['g01','g02','g03'],['g04','g05','g36'],['g09','g10','g37','g38','g11','g39','g40','g41'],['g13','g14','g15','g16'],['g17','g18','g19','g20'],['g21','g22','g23','g24'],['g25','bb','g26','bd'],['g33','g34','g35'],['g27','k1','k2','k3','k4'],['g29','g30'],['g31','g32']]
GAP = {'k1':.6,'k2':.7,'k3':.6,'k4':.9,'g05':.8,'g01':.35,'g03':.5,'g37':.5,'g38':.3,'g39':.25,'g40':.4,'g41':1.3,'g10':.2,'g11':.5,'g16':.7,'g17':.35,'g18':.4,'g19':.9,'g20':1.5,'g24':.9,'g25':.7,'bd':.8,'g30':1.8,'g32':3.2}
VM = {'g11':'h11','g40':'h40','g41':'h41','g13':'h13','bb':'hbb','bd':'hbd','g32':'h32'}   # 12/24 형님: 여자 내레이션만
D = {}; T = {}; S = []; t = .25
for sc in SC:
    S.append(round(t - (.25 if not S else .35), 3))
    for k in sc:
        o = f'{W}/{k}.wav'
        if not os.path.exists(o): subprocess.check_call(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'{AN}/voice/{VM.get(k,k)}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar',str(SR),'-ac','1',o])
        w = wave.open(o); D[k] = round(w.getnframes() / SR, 3); T[k] = round(t, 3); t += D[k] + GAP.get(k, .42)
    t += .35
END = round(t, 2)
R = json.load(open(H + '/record.json')); SUB = json.load(open(H + '/sub.json'))
vs = open(AN + '/vs.js').read(); page = open(AN + '/work_vs/page.html').read(); TV = re.search(r'const T=(\{.*?\}),D=', page, re.S).group(1)
dad = open(AN + '/dad.js').read().split('\n'); dj = '\n'.join(dad[1:]); dj = dj[:dj.index('const PX=')] + re.search(r'^const chair=.*$', dj, re.M).group(0)
F = VID + '/node_modules/pretendard/dist/web/static/woff2'
G = lambda i, *c: f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1">' + ''.join(f'<stop offset="{o}" stop-color="{x}"/>' for o, x in c) + '</linearGradient>'
defs = G('day',(0,'#4db4f2'),(.7,'#c6ecff')) + G('nite',(0,'#2b6fd8'),(1,'#9ad4ff')) + G('stp',(0,'#4a62a6'),(.35,'#2c3c78')) + '<radialGradient id="gb"><stop offset="0" stop-color="#7cc0ff" stop-opacity=".38"/><stop offset="1" stop-color="#7cc0ff" stop-opacity="0"/></radialGradient>'
lib = open(AN + '/lib.js').read()
# 바탕 큰 번짐은 그라데이션으로 (필터는 느림)
lj = open(H + '/long.js').read().replace('''`<ellipse cx="960" cy="420" rx="1250" ry="760" fill="${a}" filter="url(#bl)"/>`''', '''`<radialGradient id="bgr"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient><ellipse cx="960" cy="440" rx="1300" ry="800" fill="url(#bgr)"/>`''')
html = f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:P;src:url(file://{F}/Pretendard-Black.woff2);font-weight:900}}@font-face{{font-family:P;src:url(file://{F}/Pretendard-Bold.woff2);font-weight:700}}body{{margin:0;overflow:hidden}}svg{{display:block}}text{{font-family:P,"Noto Color Emoji",sans-serif;white-space:pre}}</style><body><div style="font-family:P;font-weight:900;position:absolute;opacity:0">가<b style="font-weight:700">나</b></div><svg width="1920" height="1080" viewBox="0 0 1920 1080"><defs>{defs}</defs><g id="s"></g></svg><script>const T={json.dumps(T)},D={json.dumps(D)},SS={json.dumps(S)},END={END},CRASH={json.dumps(R['crash'])},REC={json.dumps(R['rec'])},SUB={json.dumps(SUB, ensure_ascii=False)},VER='yt';</script><script>{lib}
const VS=(T=>{{{vs};const loss=t=>{{const n=FB.filter(a=>t>=a).length||1,av=L.slice(0,n).reduce((a,b)=>a+b,0)/n;return (pr(t)/av-1)*100}};return {{topP,botP,PE,EV,loss}}}})({TV});const D7=(()=>{{{dj};return {{room,desk,laptop,dadSit,chair,swing,play,lunch}}}})();
{lj}
render(0)</script>'''
PG = W + '/page.html'; open(PG, 'w').write(html); print('길이', END, 'S', S)
env = dict(os.environ, NODE_PATH=VID + '/node_modules')
if os.environ.get('CHECK'): subprocess.check_call(['rm','-rf',W+'/s']); subprocess.check_call(['node', H+'/film2.cjs', PG, W+'/s', '0','0', os.environ['CHECK']], env=env); raise SystemExit
json.dump({'T':T,'D':D,'S':S,'END':END,'VSEV':json.loads(TV)['E'],'PE':(len(json.loads(TV)['PT'])-1)/60}, open(W+'/tl.json','w'))

if os.environ.get('NOAUDIO'): raise SystemExit
A = T; B = lambda k: T[k] + D[k]; N = int(SR * END); mus = np.zeros(N); sfx = np.zeros(N); voc = np.zeros(N); rng = np.random.default_rng(5)
def add(b, s, t, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(s))
    if i < N and j > i: b[i:j] += s[:j - i] * g
def tone(f, d, dec, h=.0): x = np.arange(int(d * SR)) / SR; return (np.sin(2*np.pi*f*x) + h*np.sin(4*np.pi*f*x)) * np.minimum(1, x/.006) * np.exp(-x/dec)
def sweep(a, b, d, dec): n = int(d*SR); x = np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(np.linspace(a, b, n))/SR) * np.exp(-x/dec)
def whoosh(d): n = int(d*SR); x = np.convolve(rng.standard_normal(n), np.ones(24)/24, 'same'); return x * np.sin(np.linspace(0, np.pi, n))**2
nt = lambda m: 440 * 2**((m-69)/12)
def song(a, b, bpm, ch, arp, g, dec, h, bass=True):
    beat = 60/bpm; t = a; k = 0
    while t < b - .05:
        c = ch[(k//8) % len(ch)]; f = min(1, (b - t)/1.2); add(mus, tone(nt(c[arp[k%8] % len(c)] + 12*(arp[k%8]//len(c))), 1.2, dec, h), t, g*f)
        if k % 8 == 0: [add(mus, tone(nt(m-12), 2.6, 1.1), t, g*.5*f) for m in c]
        if bass and k % 2 == 0: add(mus, sweep(120, 48, .22, .07), t, g*.8*f)
        if bass and k % 2 == 1: n = int(.04*SR); add(mus, rng.standard_normal(n)*np.exp(-np.arange(n)/300), t, g*.1*f)
        t += beat/2; k += 1
def coin(t, n=0, g=.3): f = nt(83 + [0,2,4,5,7,9,11,12][n%8]); add(sfx, tone(f,.4,.12,.3), t, g); add(sfx, tone(f*1.335,.5,.16,.3), t+.07, g)
def boom(t, g=1): add(sfx, sweep(150, 40, .7, .22), t, 1.3*g)
UP = [[60,64,67,71],[57,60,64,67],[65,69,72,76],[67,71,74,77]]; SAD = [[57,60,64],[53,57,60],[60,64,67],[55,59,62]]; TEN = [[45,52,57],[45,51,57],[43,50,55],[44,51,56]]
song(0, B('g01')+.1, 132, TEN, [0,1,2,1,0,1,2,1], .42, .18, .3); song(T['g02'], S[1], 118, UP, [0,2,1,3,4,3,1,2], .3, .2, .2)
song(S[1], S[2], 118, UP, [0,2,1,3,4,3,1,2], .3, .2, .2)
song(S[2], T['g39']-.2, 78, SAD, [0,1,2,1,0,1,2,1], .34, .5, .1, False); song(T['g39']-.2, T['g40']+D['g40']*.42, 150, TEN, [0,1,2,1,0,1,2,1], .36, .16, .3); song(T['g41']+.2, S[3], 78, SAD, [0,1,2,1,0,1,2,1], .34, .5, .1, False); song(S[3], S[5]-.2, 120, UP, [0,2,1,3,4,3,1,2], .3, .18, .2)
song(S[5], T['g23']+D['g23']*.52, 126, TEN, [0,1,2,1,0,1,2,1], .36, .2, .3); song(T['g23']+D['g23']*.52, S[6], 120, UP, [0,2,1,3,4,3,1,2], .32, .18, .2)
song(S[6], T['bb']-.1, 84, SAD, [0,1,2,1,0,1,2,1], .3, .5, .1, False); song(T['bb'], S[8]-.1, 116, UP, [0,2,1,3,4,3,1,2], .32, .2, .2)
song(S[8], T['k1']-.1, 84, SAD, [0,1,2,1,0,1,2,1], .32, .5, .1, False); song(T['k1'], S[9], 112, UP, [0,2,1,3,4,3,1,2], .3, .2, .2); song(S[9], END, 122, UP, [0,2,1,3,4,3,1,2], .32, .2, .2)
for s in S[1:]: add(sfx, whoosh(.55), s-.25, 2.2)
boom(B('g01')-.4, 1.2); add(sfx, sweep(900, 180, 2.6, 1.6), .5, .12)
for i in range(24): coin(T['g02']+D['g02']*.5+i*.13+.42, i, .16)
boom(T['g03'], .7)
for i in range(10): add(sfx, sweep(260, 120, .2, .08), T['g04']+1.5+i*.34, .5); coin(T['g05']+.2+i*.2, i, .22)
boom(T['g36']+D['g36']*.72, .9)
for x in (0,.88,1.75,2.6,3.42): add(sfx, tone(nt(64-x*2), .2, .07, .4), T['g09']+x, .35)
[boom(T['g37']+D['g37']*q, .6) for q in (.42,.66,.95)]
[add(sfx, tone(2300, .04, .008), T['g38']+i*.5, .3) for i in range(int((T['g39']-T['g38'])/.5))]
add(sfx, sweep(200, 900, D['g39'], 3), T['g39'], .3); boom(T['g40']+D['g40']*.42, 1.4); [add(sfx, tone(f, .5, .16, .4), T['g40']+D['g40']*.42+i*.05, .4) for i, f in enumerate((1760,2093,2637))]
add(sfx, sweep(330, 140, .9, .4), T['g41']+D['g41']*.72, .6); boom(T['g41']+D['g41']*.72, .6)
a, b, c = T['g14'], T['g15'], T['g16']
for x in (a+1.3, a+D['g14']*.42, a+D['g14']*.52, a+D['g14']*.62, b+D['g15']*.36, c+D['g16']*.3): add(sfx, tone(nt(67), .2, .07, .4), x, .35)
for x in (b+D['g15']*.74, c+D['g16']*.62): coin(x, 4, .4); coin(x+1.2, 7, .3)
va, vb = T['g17']+D['g17']*.45, T['g20']-.9; ns = 0; PE = (len(json.loads(TV)['PT'])-1)/60
for e in json.loads(TV)['E']:
    x = va + (vb-va)*e[0]/PE
    if e[1] == 'b': add(sfx, tone(nt(64-e[2]), .2, .07, .4), x, .25)
    else: coin(x, ns, .3); ns += 1
[add(sfx, tone(f, .8, .28, .2), T['g20']+.9+i*.08, .35) for i, f in enumerate((523,659,784,1047,1319))]
boom(T['g21']+.1, .8)
for i, q in enumerate((.17,.33,.5,.64,.81,1)):
    x = T['g22']+.2+(T['g24']+.1-T['g22'])*q; coin(x, i, .3) if x > T['g23']+D['g23']*.5 else add(sfx, sweep(300, 600, .18, .1), x, .35)
boom(T['g25']+D['g25']*.7, .8)
for i in range(1, int((S[7]-T['bb'])*2.2)): add(sfx, tone(1047 if i % 3 else 520, .2, .06, .3), T['bb']+i/2.2, .1)
add(sfx, sweep(200, 1500, 1.6, 1.2), T['g33']+D['g33']*.45, .16)
for q in (.36, .5): add(sfx, sweep(300, 90, .35, .14), T['g34']+D['g34']*q, .8)
for i in range(3): add(sfx, tone(1319, .4, .12, .3), T['g34']+D['g34']*.68+i*.12, .3)
for i in range(6): coin(T['g35']+(i*36.96+9.3)/220*D['g35']*.85, i, .22)
for i in range(1, 10): add(sfx, sweep(220-i*10, 100, .2, .08), T['g27']+D['g27']*i/10, .5)
boom(T['k1']+D['k1']*.72, .5)
for i in range(10): add(sfx, tone(nt(76-i), .2, .07, .4), T['k2']+D['k2']*(.34+.04*(i+1)), .3)
coin(T['k2']+D['k2']*.76, 7, .35)
for i in range(10): coin(T['k3']+(i+2)*D['k3']/18, i, .18)
for q in (.65, .85): add(sfx, tone(1319, .3, .1, .3), T['k4']+D['k4']*q, .3)
boom(T['g30'], .5); [add(sfx, tone(f, .7, .25, .2), T['g30']+D['g30']*.5+i*.08, .35) for i, f in enumerate((523,659,784,1047))]
for i in range(6): coin(T['g31']+D['g31']*.6+i*.22, i, .2)
[add(sfx, tone(f, .9, .3, .2), B('g32')+.2+i*.1, .32) for i, f in enumerate((523,659,784,1047,1319))]
for k in T:
    w = wave.open(f'{W}/{k}.wav'); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float)/32767; add(voc, x/max(.05, np.sqrt(np.mean(x**2)))*.13, T[k])
e_ = np.convolve(np.abs(voc), np.ones(8820)/8820, 'same'); duck = 1 - .55*np.minimum(1, e_/.03); fade = np.minimum(1, (END - np.arange(N)/SR)/1.2)
m = (mus*.36*duck + sfx*.4)*fade + voc*1.5; m = np.tanh(m); m = m/np.max(np.abs(m))*.95
w = wave.open(W+'/a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close(); print('소리 완성')
