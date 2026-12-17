import numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100
def cheer(dur=1.9,seed=3):
    r=np.random.default_rng(seed); n=int(dur*SR); t=np.arange(n)/SR; s=np.zeros(n)
    for k in range(36):
        f0=r.uniform(170,420); st=r.uniform(0,0.18); glide=1+0.12*np.clip((t-st)/0.4,0,1)
        vib=1+0.02*np.sin(2*np.pi*r.uniform(4,7)*t+r.uniform(0,6))
        ph=2*np.pi*np.cumsum(f0*glide*vib)/SR; saw=2*((ph/(2*np.pi))%1)-1
        e=np.clip((t-st)/0.12,0,1)*np.exp(-np.clip(t-st-0.5,0,None)*r.uniform(1.6,2.6))
        s+=saw*e*r.uniform(.5,1)
    v=sosfilt(butter(2,[600,1000],'bandpass',fs=SR,output='sos'),s)*1.0+sosfilt(butter(2,[1000,1500],'bandpass',fs=SR,output='sos'),s)*0.6+sosfilt(butter(2,[2300,3000],'bandpass',fs=SR,output='sos'),s)*0.25
    nz=sosfilt(butter(2,[400,4000],'bandpass',fs=SR,output='sos'),r.standard_normal(n))*np.clip(t/0.2,0,1)*np.exp(-np.clip(t-0.6,0,None)*2)*0.6
    out=v/np.max(np.abs(v))+nz/np.max(np.abs(nz))*0.35
    for _ in range(40):  # 박수
        c=r.uniform(0.1,dur-0.2); m=int(0.03*SR); i=int(c*SR)
        out[i:i+m]+=r.standard_normal(m)*np.exp(-np.arange(m)/SR*150)*r.uniform(.2,.5)
    return out/np.max(np.abs(out))
if __name__=='__main__':
    x=cheer(); w=wave.open('cheer.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*0.9*32767).astype('<i2').tobytes()); w.close()
