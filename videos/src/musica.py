import numpy as np,wave
sr=44100;N=sr*45;L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(3)
def add(s,t,g=1,pan=0):
    i=int(t*sr);n=min(len(s),N-i)
    if n>0:L[i:i+n]+=s[:n]*g*(1-max(pan,0));R[i:i+n]+=s[:n]*g*(1+min(pan,0))
f=lambda m:440*2**((m-69)/12);tt=lambda d:np.arange(int(d*sr))/sr
def lp(x,w):return np.convolve(x,np.ones(w)/w,'same')
def kick():
    t=tt(.35);return np.sin(2*np.pi*(45*t+110/30*(1-np.exp(-30*t))))*np.exp(-9*t)
def hat(d=.05):
    x=rng.standard_normal(int(.12*sr));return (x-lp(x,6))*np.exp(-tt(.12)/d*2)
def clap():
    x=rng.standard_normal(int(.25*sr));return (lp(x,3)-lp(x,30))*np.exp(-tt(.25)*20)
def pluck(m,d=.5):
    t=tt(d);return sum(np.sin(2*np.pi*f(m)*k*t)/k**1.6*np.exp(-t*(5+3*k)) for k in range(1,6))*np.minimum(1,t/.003)
def bass(m,d):
    t=tt(d);return np.tanh(1.6*(np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)
def pad(ms,d):
    t=tt(d);x=sum(np.sin(2*np.pi*f(m)*(1+e)*t+e*900)+.3*np.sin(4*np.pi*f(m)*(1+e)*t) for m in ms for e in(-.0025,.0025));return x*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.25)
def whoosh(d=.5):
    t=tt(d);x=rng.standard_normal(len(t));return (lp(x,8)-lp(x,80))*np.sin(np.pi*t/d)**3
CH=[(45,[57,60,64,67]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]
K,CL=kick(),clap()
for b in range(22):
    t0=b*2;r,c=CH[b%4];full=b>=6 and b not in(18,19);end=b>=22
    add(pad(c,2.1),t0,.028 if full else .042)
    if b>=2:
        for k in range(8):
            if b>=3 or k%2==0:add(pluck(c[[0,2,1,3,2,1,3,2][k]]+12),t0+k*.25,.085,[-.35,.35][k%2])
    if b>=4 and b not in(18,19):
        for k in range(4):add(K,t0+k*.5,.5)
    if full:
        for k in(1,3):add(CL,t0+k*.5,.3)
        for k in range(8):add(hat(),t0+k*.25,.07 if k%2 else .035,.2)
        for k in(0,.75,1,1.5):add(bass(r-0,.24 if k!=1 else .45),t0+k,.17)
    elif b>=3:add(bass(r,1.9),t0,.12)
add(pad([57,60,64,69],1.1),44,.04);add(pluck(81,1),44,.12);add(K,44,.5)
for i in range(22):add(hat(.02),.5+i*2/22,.10)
for i in range(5):add(pluck([69,72,76,79,81][i]+0,.4),8.5+i*.5+.15,.16)
for t in(5,12,18,28,36,40):add(whoosh(),t-.35,.35)
S=np.stack([L,R],1)
e=np.ones(N);n=int(.9*sr);e[-n:]=np.linspace(1,0,n)**1.5;S=np.tanh(S*e[:,None]*1.1);S*=.85/abs(S).max()
w=wave.open('m.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((S*32767).astype('<i2').tobytes())
