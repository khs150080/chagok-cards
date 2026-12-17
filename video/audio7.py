import os,sys
import numpy as np,json,wave
VER=sys.argv[1]
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cheer import cheer
SR=44100; DUR=51.4; N=int(SR*DUR); out=np.zeros(N); rng=np.random.default_rng(1)
def add(sig,t,g=1.0,buf=None):
    b=out if buf is None else buf; i=max(0,int(t*SR)); j=min(N,i+len(sig))
    if i<N: b[i:j]+=sig[:j-i]*g
def env(n,a=0.005,d=0.2): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def tone(f,dur,d=0.3,tri=False):
    n=int(dur*SR); t=np.arange(n)/SR; s=np.sin(2*np.pi*f*t)
    if tri: s=2/np.pi*np.arcsin(s)
    return s*env(n,0.01,d)
def sweep(f0,f1,dur,d): n=int(dur*SR); f=np.linspace(f0,f1,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.002,d)
# BGM: 100bpm · 떨어질 때(10.4~17.9) 단조 · 오를 때 밝게
bpm=100; beat=60/bpm; t=0; bar=0
prog_minor=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9]]
prog_major=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]]
while t<DUR:
    ch=(prog_minor if 10.4<=t<17.95 else prog_major)[bar%4]
    for f in ch: add(tone(f,beat*4,1.8,True),t,0.045); add(tone(f*2,beat*4,1.2),t,0.012)
    for k in range(4):
        tb=t+k*beat; n=int(.25*SR); tt=np.arange(n)/SR
        add(np.sin(2*np.pi*(48+95*np.exp(-tt*32))*tt)*np.exp(-tt*9),tb,0.32)
        add(tone(ch[0]/2,beat*.9,.3),tb,0.14)
        for h in (0,.5):
            hn=int(.035*SR); hat=np.diff(np.concatenate([[0],rng.standard_normal(hn)*np.exp(-np.arange(hn)/SR*130)])); add(hat,tb+h*beat,0.045)
        if k in(1,3): sn=int(.16*SR); add(rng.standard_normal(sn)*np.exp(-np.arange(sn)/SR*22),tb,0.05)
    t+=beat*4; bar+=1
fi=int(.6*SR); out[:fi]*=np.linspace(0,1,fi); fo=int(1.5*SR); out[-fo:]*=np.linspace(1,0,fo)
music=out.copy(); out[:]=0
sfx=np.zeros(N)
for tm,k in json.load(open(os.environ.get('EVF',f'ev_{VER}.json'))):
    if k=='B': add(sweep(700,420,0.16,0.07),tm,0.35,sfx)
    elif k=='S': add(sweep(880,1400,0.14,0.06),tm,0.4,sfx); add(tone(1760,.25,.1),tm+.06,.15,sfx); add(cheer(1.9,seed=int(tm*10)),tm+.05,0.33,sfx); [add(tone(f,.12,.05),tm+.15+i*.05,.08,sfx) for i,f in enumerate((2093,2637,3136,2637,3136))]
    elif k=='tick': add(tone(2400,0.03,0.008),tm,0.16,sfx)
    elif k=='hl': add(sweep(500,750,0.07,0.03),tm,0.10,sfx)
    elif k=='coin': add(sweep(1300,1900,0.08,0.03),tm,0.14,sfx); add(tone(2637,.12,.05),tm+.05,.06,sfx)
    elif k=='tile': add(sweep(900,1200,0.06,0.025),tm,0.13,sfx)
    elif k=='drop': add(sweep(300,90,0.5,0.25),tm,0.45,sfx)
    elif k=='whoosh':
        n=int(.4*SR); w=np.convolve(rng.standard_normal(n),np.ones(24)/24,'same')*np.sin(np.linspace(0,np.pi,n))**2; add(w,tm-.15,0.55,sfx)
    elif k=='chime': [add(tone(f,.9,.4),tm+i*.09,.16,sfx) for i,f in enumerate((784,988,1175,1568))]
def rd(p): w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32767
voice=np.zeros(N)
for i,t0 in enumerate([0.1,10.6,18.0,26.1,35.9,44.5]):
    nm=['l0','l1','l2','l3','lA',{'rl':'l4r','pr':'l4p','nv':'l4n'}.get(VER,'l4')][i]; v=rd(os.environ['L0'] if (i==0 and os.environ.get('L0')) else os.path.join(os.environ.get('VO','../vo7'),nm+'.wav')); a=int(t0*SR); b=min(N,a+len(v)); voice[a:b]+=v[:b-a]
duck=np.convolve((np.abs(voice)>0.02).astype(float),np.ones(int(.35*SR))/(.35*SR),'same')
music=music/np.max(np.abs(music))*0.42*(1-0.5*np.clip(duck*3,0,1))
mix=music+sfx/np.max(np.abs(sfx))*0.5+voice*1.2
mix=np.tanh(mix*1.1)/np.tanh(1.1); mix=mix/np.max(np.abs(mix))*0.95
w=wave.open(os.environ.get('AOUT',f'audio_{VER}.wav'),'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close(); print('ok')
