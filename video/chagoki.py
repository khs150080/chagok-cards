# 차곡이 원본 그림 (12/29 형님 결정: B안 다람쥐 · 귀는 둥글게). 이 파일 하나를 고치고 실행하면 그림 3개가 같이 바뀐다
#   python3 video/chagoki.py <chagok-pixel-replay 폴더>   · 애니(shorts_src/anim/lib.js 의 chagok)는 같은 좌표를 쓴다
import sys, os
K = '#1a1a1a'
ST = f'stroke="{K}" stroke-linecap="round" stroke-linejoin="round"'
def body(face='smile'):
    eyes = (f'<path d="M85 144 q10 -13 20 0 M119 144 q10 -13 20 0" fill="none" {ST} stroke-width="5.5"/>' if face == 'joy' else
            '<g class="blink">' + ''.join(f'<ellipse cx="{x}" cy="140" rx="8" ry="11" fill="{K}"/><circle cx="{x+3}" cy="136" r="3" fill="#fff"/>' for x in (95, 129)) + '</g>')
    mouth = f'<path d="M102 161 q10 15 20 0z" fill="#5a120d" {ST} stroke-width="3"/>' if face == 'joy' else ''
    # 귀: 원래 자리 그대로, 끝만 둥글게 (완전한 동그라미는 곰처럼 보인다)
    e1 = '<path d="M67 122 C54 96 58 76 71 76 C84 76 97 86 102 110Z" fill="#e8423a"/><path d="M69 109 C64 96 67 87 73 87 C80 87 86 94 88 103Z" fill="#ffb3a9"/>'
    ear = e1 + f'<g transform="translate(224 0) scale(-1 1)">{e1}</g>'
    return ('<path d="M168 200 C230 190 236 110 196 82 C176 68 158 86 172 104 C190 128 176 160 150 170 Z" fill="#c62f28"/>'
      '<path d="M178 96 C192 108 194 130 182 148" stroke="#ff8a7d" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>' + ear +
      '<ellipse cx="112" cy="158" rx="64" ry="62" fill="#e8423a"/><ellipse cx="112" cy="176" rx="38" ry="34" fill="#ffd9d3"/>' + eyes +
      '<ellipse cx="77" cy="158" rx="10" ry="6" fill="#ff9a8a" opacity=".8"/><ellipse cx="147" cy="158" rx="10" ry="6" fill="#ff9a8a" opacity=".8"/>'
      f'<ellipse cx="112" cy="154" rx="6" ry="4" fill="{K}"/>' + mouth +
      '<circle cx="112" cy="196" r="20" fill="#f5b700" stroke="#c98f00" stroke-width="4"/><path d="M103 196H121M112 187V205" stroke="#8a5a00" stroke-width="5" stroke-linecap="round"/>'
      '<ellipse cx="90" cy="200" rx="12" ry="9" fill="#e8423a"/><ellipse cx="134" cy="200" rx="12" ry="9" fill="#e8423a"/>')
SH = '<ellipse cx="130" cy="222" rx="80" ry="9" fill="#000" opacity=".25"/>'
if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    # 영상용: 240×240 안에 꽉 차게 (가운데 맞춤)
    open(os.path.join(here, 'chagoki.svg'), 'w').write(f'<svg viewBox="0 0 240 240" width="240" height="240"><g transform="translate(120 232) scale(1.27) translate(-134 -222)">{SH}{body()}</g></svg>')
    for d in sys.argv[1:]:
        for n, f in (('vs_chagok', 'smile'), ('vs_chagok_joy', 'joy')):
            open(os.path.join(d, 'public/v2', n + '.svg'), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-90 -175 180 200"><g transform="translate(-134 -205)">{SH}{body(f)}</g></svg>')
