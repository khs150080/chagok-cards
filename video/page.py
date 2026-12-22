import json
import sys
VER=sys.argv[1] if len(sys.argv)>1 else 'yt'
import os,datetime
DAY=os.environ.get('DAY','2026-12-16');KOSPI=os.environ.get('KOSPI','+0.59');NSELL=os.environ.get('NSELL','63');AMT=int(os.environ.get('AMT','257883'))
_d=datetime.date.fromisoformat(DAY);WKD='월화수목금토일'[_d.weekday()]
OUT=os.environ.get('OUT',f'index_{VER}.html')
TL=json.load(open('tl.json'))
ENDCHIP={'yt':'구독 · 좋아요','rl':'댓글에 차곡','pr':'아래 버튼 누르기','nv':'글 아래 링크'}[VER]
FONT=os.environ.get('FONT',os.path.abspath('node_modules/pretendard/dist/web/static/woff2'))
C=open('charC.svg').read().replace('width="240" height="240"','width="320" height="320"')
D='과거 기록 · 미래 수익 보장 아님 · 종목은 조건 검색 결과 · 매수 권유 아님'
def cap(lines):  # [(t,[words])] ; *word = 강조
    out=[]
    for t,ws in lines:
        o=[]
        for k,w in enumerate(ws):
            hl=w.startswith('*'); o.append(f'<span class="w{" hl" if hl else ""}" data-t="{t+k*0.16:.2f}">{w.strip("*")}</span>')
        out.append(''.join(o))
    return '<br>'.join(out)
S=[]
def scene(a,b,html): S.append(f'<div class="scene" data-a="{a}" data-b="{b}">{html}</div>')
win=lambda title,tag,body,extra='':f'<div class="winwrap"><div class="win back"></div><div class="win front"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>{title}</span><b>{tag}</b></div>{body}</div>{extra}</div>'
# 0 결과
scene(0,10.45,win('CHAGOK · 매매 결산','실제 기록',f'''<div class="res"><div class="dt">{_d.year}년 {_d.month}월 {_d.day}일 ({WKD})</div>
<div class="kospi">코스피 <b class="{"up" if KOSPI[0]=="+" else "dn"}">{KOSPI}%</b></div><div class="lbl">차곡은 <b style="color:#f6c443">{NSELL}칸</b>을 팔아서</div><div class="big" id="num">+0원</div>
<div class="note">벌었어요 · 수수료·세금 뺀 값 · {_d.month}/{_d.day} 실제 기록</div><svg class="spark" viewBox="0 0 800 120"><path id="spk" d="" fill="none" stroke="#f0524a" stroke-width="6" stroke-linecap="round"/></svg></div>''')
 +f'<div class="cap">{cap([(0.7,["이날","번","돈,","원리는","*4가지"]),(7.3,["꼭","*저장해","두세요"])])}</div><div class="sub" data-t="7.9">차곡이 어떻게 버는지 1분이면 끝</div>')
# 1-2 차트 (같은 창, 자막만 바뀜)
scene(10.4,25.95,win('CHAGOK · 칸별 매매','예시 움직임',f'''<div class="chead"><div><div class="tk">예시 종목</div><div class="ph" id="phase">떨어지는 중</div></div><div class="earn"><span>번 돈</span><b id="tot">0원</b></div></div>
<svg id="chart" viewBox="0 0 960 600"></svg><div class="cfoot">칸당 10만 원어치(10주) · 수수료·세금 전 · 차곡 규칙(×0.98 사기 · ×1.02 팔기)으로 계산한 예시</div>'''))
S.append(f'<div class="scene capsc" data-a="10.4" data-b="17.95"><div class="cap">{cap([(10.8,["*2%","떨어지면"]),(11.6,["*자동으로","한","칸","산다"])])}</div><div class="sub" data-t="12.4">차곡이 알아서 · 한 칸 = 10만 원어치<br>10,000 → 9,800 → 9,600 → 9,410 → 9,220</div></div>')
S.append(f'<div class="scene capsc" data-a="17.95" data-b="25.95"><div class="cap">{cap([(18.2,["*2%","오르면"]),(18.9,["*자동으로","판다"])])}</div><div class="sub" data-t="19.6">처음 산 값(10,000)까지 안 와도<br>아래 칸에서 번 돈이 계속 쌓여요</div></div>')
# 3 분산
tiles=''.join(f"<div class='tile' data-t='{26.9+i*0.11:.2f}' data-sad='{1 if i in (2,5,9) else 0}'><svg class=face viewBox='0 0 40 40'><circle cx=20 cy=20 r=19 fill='hsl({(i*47)%360} 55% 55%)'/><circle cx=13 cy=16 r=3 fill='#111'/><circle cx=27 cy=16 r=3 fill='#111'/><path class=m d='M12 25 Q20 31 28 25' stroke='#111' stroke-width=3 fill=none stroke-linecap=round /><path class=sm d='M12 29 Q20 22 28 29' stroke='#111' stroke-width=3 fill=none stroke-linecap=round /><path class=tear d='M29 19 q3 5 0 7 q-3 -2 0 -7' fill='#7dd3fc'/></svg><span>{chr(65+i)}</span><em>1칸</em><b class='tp'></b></div>" for i in range(12))
scene(25.9,35.65,win('CHAGOK · 나눠 사기','예시',f'''<div class="split"><div class="one"><div class="hd">한 종목에 집중</div><div class="bigtile" id="bigt"><svg class="face big" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="hsl(5 60% 58%)"/><circle cx="13" cy="16" r="3" fill="#111"/><circle cx="27" cy="16" r="3" fill="#111"/><path class="m" d="M12 25 Q20 31 28 25" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/><path class="sm" d="M12 29 Q20 22 28 29" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/><path class="tear" d="M29 19 q3 5 0 7 q-3 -2 0 -7" fill="#7dd3fc"/></svg><span>종목 A</span><b id="bigp">전부</b></div><div class="ft" id="onef">한 번 떨어지면 전부 물림</div></div>
<div class="many"><div class="hd red">차곡 · 여러 종목에 조금씩</div><div class="grid">{tiles}</div><div class="ft" id="manyf">몇 개 떨어져도 나머지가 계속 쌓아요</div></div></div>''')
 +f'<div class="cap">{cap([(26.3,["한","종목","*집중","말고"]),(27.3,["여러","종목에","*조금씩"])])}</div><div class="sub" data-t="30.9">한 종목이 떨어져도<br>다른 종목들이 계속 차곡차곡 쌓아요</div>')
# 4 CTA
scene(35.6,44.25,win('CHAGOK · 자동 매매','예시',f'''<div class="auto"><div class="clock" id="clk">09:00</div><div class="mine">내가 할 일</div>
<div class="todo" data-t="36.6"><i>✓</i>종목 고르기</div><div class="todo" data-t="37.4"><i>✓</i>1차 사기</div>
<div class="rest" data-t="38.2">나머지는 <b>차곡이 알아서</b></div><div class="feed"><div class='nt b' data-t='38.90'><i>B</i><span>2차 샀어요</span><b>9,800원</b><em>09:12</em></div><div class='nt b' data-t='39.85'><i>B</i><span>3차 샀어요</span><b>9,600원</b><em>10:47</em></div><div class='nt s' data-t='40.80'><i>S</i><span>3차 팔았어요</span><b>+1,900원</b><em>13:05</em></div><div class='nt s' data-t='41.75'><i>S</i><span>2차 팔았어요</span><b>+2,000원</b><em>14:21</em></div><div class='nt b' data-t='42.70'><i>B</i><span>2차 샀어요</span><b>9,800원</b><em>15:18</em></div></div></div>''')
 +f'<div class="cap">{cap([(36.2,["종목","고르고","*1차만"]),(37.2,["나머지는","*자동"])])}</div><div class="sub" data-t="38.6">사고파는 건 차곡이 알아서<br>하루 종일 화면 볼 필요 없어요</div>')
if VER=='yt':
 scene(44.2,51.6,win('CHAGOK','모의계좌',f'''<div class="cta" style="padding:44px 54px"><div class="t1" style="font-size:68px">돈 넣기 전에<br><b>모의계좌로</b> 먼저</div><div class="btn" id="btn" style="margin-top:40px;padding:34px">프로필 링크 → 모의계좌</div><div class="url" style="margin-top:20px">chagoktrade.com</div>
<div style="display:flex;gap:28px;justify-content:center;margin-top:34px"><div style="background:#fff;color:#111;border-radius:999px;padding:26px 52px;font-size:50px;font-weight:900">🔔 구독</div><div style="background:#26292e;color:#fff;border:3px solid #ff5a50;border-radius:999px;padding:26px 52px;font-size:50px;font-weight:900">👍 좋아요</div></div></div>''')
  +f'<div class="cap">{cap([(44.7,["*프로필","*링크에서"]),(45.4,["*모의계좌","먼저"])])}</div><div class="sub" data-t="46.2">구독 · 좋아요 눌러 주세요</div>')
elif VER=='nv':
 scene(44.2,51.6,win('CHAGOK','모의계좌',f'''<div class="cta"><div class="t1">돈 넣기 전에<br><b>모의계좌로</b> 먼저</div>
<div class="btn" id="btn">글 아래 링크 → 모의계좌</div><div class="url">chagoktrade.com</div></div>''')
  +f'<div class="cap">{cap([(44.7,["글","아래","*링크에서"]),(45.4,["*모의계좌","먼저"])])}</div><div class="sub" data-t="46.2">돈 없이 차곡이 어떻게 사고파는지 먼저 보세요</div>')
elif VER=='pr':
 scene(44.2,51.6,win('CHAGOK','모의계좌',f'''<div class="cta"><div class="t1">돈 넣기 전에<br><b>모의계좌로</b> 먼저</div>
<div class="btn" id="btn">모의계좌 신청하기</div><div class="arrow" id="arw">▼</div><div class="url">영상 바로 아래 버튼을 눌러 보세요</div></div>''')
  +f'<div class="cap">{cap([(44.7,["아래","*모의계좌","*신청하기"]),(45.4,["눌러","보세요"])])}</div><div class="sub" data-t="46.2">돈 없이 차곡이 어떻게 사고파는지 먼저 보세요</div>')
else:
 scene(44.2,51.6,win('CHAGOK','댓글 이벤트',f'''<div class="cta"><div class="t1">모의계좌로<br>먼저 <b>해 보세요</b></div>
 <div class="cmt"><div class="cav"></div><div class="cin"><span id="typed"></span><i class="caret"></i></div><div class="csend">게시</div></div>
 <div class="url">댓글에 <b style="color:#ff5a50">차곡</b> 남기면 방법을 보내 드려요</div></div>''')
  +f'<div class="cap">{cap([(44.7,["댓글에","*차곡"]),(45.4,["남겨","주세요"])])}</div><div class="sub" data-t="46.2">모의계좌 하는 방법을 알려 드릴게요</div>')
prog=[(0,'00','차곡 원리 4가지'),(10.4,'01','떨어지면 칸 사기'),(17.95,'02','오르면 칸 팔기'),(25.9,'03','여러 종목 나눠 사기'),(35.6,'04','사고팔기는 자동'),(44.2,'04',ENDCHIP)]
css=open('style.css').read().replace('FONT',FONT)
html=f'''<html><head><meta charset="utf-8"><style>{css}</style></head><body><div id="v">
<div class="bgglow"></div><div class="brand"><b>CHAGOK</b><span>차곡 · 매일 결산</span></div>
{''.join(S)}
<div class="pg"><div class="chip" id="chip">차곡 원리 4가지</div><div class="num"><em id="pnum">00</em> / 04</div><div class="pbar"><i id="pfill"></i></div></div>
<div id="zz">Z<small>z</small><small>z</small></div><div id="ch">{C}</div><div id="nm">차곡이</div><div class="disc">{D}</div><div class="grain"></div></div>
<script>const TL={json.dumps(TL)};const VER='{VER}';const AMT={AMT};const PROG={json.dumps(prog)};</script><script>{open('engine.js').read()}</script></body></html>'''
open(OUT,'w').write(html)
