# 담백한 시리즈 소리: 조용한 피아노 · 낮은 울림 · 작은 효과음만 (외치는 소리 · 동전 소리 없음)
import json,wave,numpy as np
H='/home/claude/t4';d=json.load(open(H+'/tm.json'));T,D,END,C=d['T'],d['D'],d['END'],d['cut'];SR=44100;N=int(END*SR);rng=np.random.default_rng(5);mus=np.zeros((N,2));sfx=np.zeros((N,2));voc=np.zeros(N)
def add(b,s,t,g=1,p=0):
    i=max(0,int(t*SR));j=min(N,i+len(s))
    if j>i: b[i:j,0]+=s[:j-i]*g*(1-max(0,p));b[i:j,1]+=s[:j-i]*g*(1+min(0,p))
X=lambda s:np.arange(int(s*SR))/SR;nt=lambda m:440*2**((m-69)/12);e=lambda k,f=1:T[k]+D[k]*f
def lpf(x,k): f=np.fft.rfft(x);w=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(f/(1+(w/k)**4),len(x))
def piano(m,l=3): x=X(l);f=nt(m);return sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0004*h*h)*x)*a*np.exp(-x*(.9+.7*h)) for h,a in((1,1),(2,.42),(3,.18),(4,.08)))*np.minimum(1,x/.006)
def pad(ms,l): x=X(l);s=sum(np.sin(2*np.pi*nt(m)*(1+q)*x+m) for m in ms for q in(-.002,.0025));return lpf(s,900)*np.minimum(1,np.minimum(x/1.4,(l-x)/1.4))/len(ms)/2
tick=lambda f=1700:np.sin(2*np.pi*f*X(.05))*np.exp(-X(.05)*110)
def knock(): x=X(.25);return np.sin(2*np.pi*(120*x+6*(1-np.exp(-x*40))/2))*np.exp(-x*22)
buzz=lambda:np.sign(np.sin(2*np.pi*150*X(.32)))*.25*np.sin(np.pi*X(.32)/.32)
b=60/76*4;ch=[(48,(64,67,71)),(45,(64,69,72)),(41,(65,69,72)),(43,(62,67,71))];t=0;i=0
while t<END:
    q=ch[i%4];l=min(b+1.6,END-t+.01);add(mus,pad((q[0],)+q[1],l),t,.5)
    for k,(o,v) in enumerate(((q[0]+12,.2),(q[1][0]+12,.13),(q[1][2]+12,.15),(q[1][1]+12,.12))):
        if t+k*b/4<END-.8: add(mus,piano(o),t+k*b/4,v,(-1)**k*.3)
    t+=b;i+=1
n2=int(1.6*SR);ir=rng.standard_normal((n2,2))*np.exp(-np.arange(n2)/SR*3.2)[:,None]
for c in(0,1): w=np.fft.irfft(np.fft.rfft(mus[:,c],N+n2)*np.fft.rfft(ir[:,c]/np.sqrt((ir[:,c]**2).sum()),N+n2),N+n2)[:N];mus[:,c]=mus[:,c]*.8+w*.4
for t_ in(0,.4): add(sfx,lpf(buzz(),700),t_,.8)
add(sfx,knock(),C[1]+.2,.8);add(sfx,knock(),e('YH2',.42)+.1,.8);add(sfx,tick(1200),e('YH4',.5)+.15,.6);add(sfx,knock(),e('YH4',.5)+.5,.8)
for t_,m in((e('YH5',.36),72),(e('YH5',.9),76)): add(sfx,piano(m+7,1.8),t_,.4);add(sfx,tick(),t_,.5)
for k in T:
    w=wave.open(f'{H}/w/{k}.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;j=int(T[k]*SR);voc[j:j+len(a)]+=a[:N-j]
v=np.convolve(np.abs(voc),np.ones(5292)/5292,'same');du=np.convolve(1-.4*np.clip(v/.03,0,1),np.ones(8820)/8820,'same');mus/=np.abs(mus).max()
m=(mus*du[:,None]*.42+sfx*.3+voc[:,None]*1.1)*np.minimum(1,(N-np.arange(N))/(SR*1.0))[:,None];m=np.tanh(m*1.1)*.9
w=wave.open(H+'/w/a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype(np.int16).tobytes());w.close();print('소리 ok')
