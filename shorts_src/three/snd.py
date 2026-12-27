import json,wave,subprocess,numpy as np
H='/home/claude/t3';d=json.load(open(H+'/tm.json'));T,D,END,C=d['T'],d['D'],d['END'],d['cut'];SR=44100;N=int(END*SR);rng=np.random.default_rng(5)
mus=np.zeros((N,2));sfx=np.zeros((N,2));voc=np.zeros(N)
def add(b,s,t,g=1,pan=0):
    i=int(t*SR)
    if i<0: s=s[-i:];i=0
    j=min(N,i+len(s))
    if j>i: b[i:j,0]+=s[:j-i]*g*(1-max(0,pan));b[i:j,1]+=s[:j-i]*g*(1+min(0,pan))
X=lambda s:np.arange(int(s*SR))/SR
nt=lambda m:440*2**((m-69)/12)
def lpf(x,k):
    f=np.fft.rfft(x);w=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(f/(1+(w/k)**4),len(x))
def piano(m,l=2.6,v=1):
    x=X(l);f=nt(m);s=sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0004*h*h)*x)*a*np.exp(-x*(1.1+.75*h)) for h,a in((1,1),(2,.5),(3,.24),(4,.12),(5,.06)));return s*np.minimum(1,x/.004)*v
def pad(ms,l):
    x=X(l);s=sum(np.sin(2*np.pi*nt(m)*(1+dt)*x+m)*.5+.2*np.sin(4*np.pi*nt(m)*(1+dt)*x) for m in ms for dt in(-.0025,0,.003));return lpf(s,1500)*np.minimum(1,np.minimum(x/1.1,(l-x)/1.1))/len(ms)/2
def kick(v=1): x=X(.5);return np.sin(2*np.pi*(46*x+18*(1-np.exp(-x*28))/2.2))*np.exp(-x*8)*v
def boom(): x=X(2.2);return (np.sin(2*np.pi*(34*x+3.4*(1-np.exp(-x*9))))*np.exp(-x*2)+lpf(rng.standard_normal(len(x)),220)*np.exp(-x*5)*1.6)
def whoosh(l=.6): n=int(l*SR);e=np.sin(np.linspace(0,np.pi,n))**2;w=rng.standard_normal(n);return (lpf(w,2600)-lpf(w,300))*e
def tick(f=2600): x=X(.05);return np.sin(2*np.pi*f*x)*np.exp(-x*130)
def clink(k=0): x=X(.7);return sum(np.sin(2*np.pi*f*(1+k*.018)*x)*np.exp(-x*q)*a for f,q,a in((2350,9,.5),(3920,13,.35),(5480,17,.2),(7100,24,.1)))
beat=60/84;ch=[(45,(57,60,64,67)),(41,(57,60,65,69)),(38,(57,62,65,69)),(40,(56,59,64,68))];wm=[(41,(57,60,65,72)),(36,(55,60,64,72)),(43,(55,59,62,71)),(45,(57,60,64,72))]
sw=C[6]
bar=beat*4;t=0;i=0
while t<END:
    warm=t+.2>=sw;q=(wm if warm else ch)[i%4];l=min(bar+1.2,END-t+.01)
    add(mus,pad(q[1],l),t,.5);x=X(min(bar,END-t));add(mus,np.sin(2*np.pi*nt(q[0])*x)*np.minimum(1,x/.05)*np.exp(-x*.5),t,.34)
    for k in range(8):
        tt=t+k*beat/2
        if tt<END-.4: add(mus,piano((q[1][[0,2,1,3,2,1,3,2][k]])+(12 if k in(3,6) or warm else 0),2.4),tt,.11 if k%2 else .16,(-1)**k*.35)
    if t>C[1]-.3:
        for k in range(4):
            if t+k*beat<END-1.2: add(mus,kick(),t+k*beat,.42 if k%2==0 else .2)
    t+=bar;i+=1
# 울림
n2=int(1.7*SR);ir=rng.standard_normal((n2,2))*np.exp(-np.arange(n2)/SR*3.1)[:,None];L=N+n2
for c in(0,1): w=np.fft.irfft(np.fft.rfft(mus[:,c],L)*np.fft.rfft(ir[:,c]/np.sqrt((ir[:,c]**2).sum()),L),L)[:N];mus[:,c]=mus[:,c]*.8+w*.42
e=lambda k,f:T[k]+D[k]*f
for c in C[1:]: add(sfx,whoosh(),c-.32,.5)
add(sfx,boom(),C[1]-.02,.55)
u1=(C[2]-C[1])
for k in range(4): add(sfx,tick(1900),C[1]+u1*(k+.12)/4.4,.5);add(sfx,kick(),C[1]+u1*(k+.12)/4.4,.5)
c3=C[3]-C[2]
for k in range(40): add(sfx,tick(900+k*14),C[2]+c3*.62*k/40,.14,rng.uniform(-.6,.6))
for k in range(26): add(sfx,tick(3000),C[2]+c3*(.56+.26*k/26),.16)
add(sfx,boom(),e('Z4',.55)+.1,1.0)
c5=C[5]-C[4]
for k in range(24): add(sfx,tick(2400-k*50),C[4]+c5*(.12+.5*k/24),.18)
add(sfx,boom(),C[4]+c5*.6,.6)
for a,n,p in((.16,5,-.4),(.105,17,.4)):
    for k in range(n): add(sfx,clink(k%7),C[5]+.35+k*a+.3,.2,p)
c7=C[8]-C[7]
for k in range(6): add(sfx,kick(),C[7]+c7*(.02+.84*(k+.62)/5.999),.7)
for j,g in enumerate((3,5,6)):
    tt=C[7]+c7*((g-.4)/5.999*.84+.02)
    for z,m in enumerate((79,84,88)): add(sfx,piano(m+j*2,1.4),tt+z*.06,.24)
    add(sfx,clink(j*2),tt,.3)
add(sfx,tick(1500),C[8]+.42,.6);add(sfx,clink(3),END-1.5,.22)
for k in T:
    w=wave.open(f'{H}/w/{k}.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;i=int(T[k]*SR);voc[i:i+len(a)]+=a[:N-i]
env=np.convolve(np.abs(voc),np.ones(int(.12*SR))/(.12*SR),'same');duck=1-.5*np.clip(env/.03,0,1);duck=np.convolve(duck,np.ones(int(.2*SR))/(.2*SR),'same')
mus/=np.abs(mus).max();mix=mus*duck[:,None]*.5+sfx*.42+voc[:,None]*1.05
fo=np.minimum(1,(N-np.arange(N))/(SR*.7));mix*=fo[:,None];mix=np.tanh(mix*1.15)*.9
w=wave.open(H+'/w/a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());w.close();print('ok')
