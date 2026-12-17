import json,math,random
VO=[(0.3,'l0'),(10.5,'l1'),(18.0,'l2'),(26.1,'l3'),(35.9,'l4')]
END=51.4
tick=lambda p:10
rt=lambda p:round(p/10)*10
# 예시 가격 경로 (시간 → 값): 떨어질 때 칸 사고, 오를 때 칸 팔기 · 차곡 규칙(×0.98 · ×1.02 · 10원 단위)
K=[(10.4,10000),(10.9,10010),(11.3,9990),(11.7,9790),(12.3,9810),(12.8,9800),(13.3,9590),(13.9,9620),(14.4,9600),(14.9,9400),(15.5,9430),(16.0,9410),(16.5,9210),(17.1,9170),(17.9,9180),
   (18.5,9230),(19.2,9330),(19.7,9410),(20.3,9360),(20.8,9340),(21.4,9480),(21.9,9610),(22.4,9520),(22.9,9400),(23.4,9450),(24.0,9540),(24.5,9610),(25.0,9590),(25.6,9620)]
def price(t):
    for (a,pa),(b,pb) in zip(K,K[1:]):
        if a<=t<=b:
            u=(t-a)/(b-a); u=u*u*(3-2*u); return pa+(pb-pa)*u
    return K[-1][1] if t>K[-1][0] else K[0][1]
random.seed(7)
pts=[]; t=10.4
while t<=25.6+1e-9:
    p=price(t)+random.uniform(-8,8)*(0 if t in (10.4,) else 1); pts.append((round(t,2),round(p))); t+=0.05
# 칸
tiers=[{'t':1,'bp':10000,'bt':10.4}]
held=[tiers[0]]; ev=[]
for tt,p in pts:
    for L in sorted([x for x in held if x['t']>1],key=lambda x:-x['t']):
        if p>=rt(L['bp']*1.02): L['st']=tt; L['sp']=rt(L['bp']*1.02); held.remove(L)
    low=min(x['bp'] for x in held)
    if p<=rt(low*0.98) and len(held)<10:
        L={'t':max(x['t'] for x in held)+1,'bp':rt(low*0.98),'bt':tt}; tiers.append(L); held.append(L)
QTY=0
for L in tiers:
    L['q']=100000//L['bp']
    if 'st' in L: L['amt']=(L['sp']-L['bp'])*L['q']
json.dump({'vo':VO,'end':END,'pts':pts,'tiers':tiers,'qty':QTY},open('tl.json','w'))
print([(L['t'],L['bp'],round(L['bt'],2),L.get('sp'),L.get('st'),L.get('amt')) for L in tiers])
