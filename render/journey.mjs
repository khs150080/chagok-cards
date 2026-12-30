// 차곡의 여정 그래프 (홈페이지와 같은 값) — 그 매매일지 날짜의 종가까지만 그린다
const RED = '#ff5a52', GRN = '#34d399', KOS = '#94a3b8';
const API = 'https://chagok-6.lovable.app/chagok-journey';
export async function journeyHist(day) {
  const r = await fetch(`${API}?t=${Date.now()}`, { headers: { 'user-agent': 'Mozilla/5.0' } }), j = await r.json();
  if (!(Date.parse(j.at) >= Date.parse(`${day}T16:00:00+09:00`))) return null;   // 그날 16시 전에 만든 반쪽 자료는 쓰지 않는다
  const h = (j.hist || []).filter(x => x[0] <= day);
  return h.length > 1 && h[h.length - 1][0] === day ? h : null;
}
const won = v => `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v)).toLocaleString('ko-KR')}원`;
export function journeySvg(h, W, H, f = 1) {
  const L = 118 * f, R = 26 * f, T = 20 * f, B = 52 * f, n = h.length, X = i => L + (W - L - R) * i / (n - 1);
  // 눈금 · 코스피 크기는 홈페이지 여정 그래프(JourneyChart)와 같은 식
  const m = h.flatMap(x => [x[1], x[2]]), mx = Math.max(1, ...m), mn = Math.min(0, ...m), ks = h.map(x => x[3]).filter(v => v != null);
  const step = [1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8].find(q => (mx - mn) / q <= 6) || 2e8, hi = Math.ceil(mx * 1.03 / step) * step, lo = Math.floor(mn / step) * step;
  const per = Math.min(hi / Math.max(.1, ...ks), lo < 0 ? lo / Math.min(-.1, ...ks) : Infinity) * .92, Y = v => T + (hi - v) / (hi - lo) * (H - T - B), kY = v => Y((v ?? 0) * per);
  const P = (g) => h.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${g(x).toFixed(1)}`).join('');
  let s = '';
  for (let v = lo; v <= hi + 1; v += step) s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === 0 ? '#7f8ab0' : '#2b3659'}" stroke-width="${v === 0 ? 2 : 1.5}"/><text x="${L - 14}" y="${Y(v) + 9 * f}" font-size="${25 * f}" fill="#b6c0dc" text-anchor="end" font-weight="700">${v === 0 ? '0' : `${v < 0 ? '−' : ''}${(Math.abs(v) / 1e4).toLocaleString('ko-KR')}만`}</text>`;
  h.forEach((x, i) => { if (i && x[0].slice(0, 7) !== h[i - 1][0].slice(0, 7)) s += `<text x="${X(i)}" y="${H - 12 * f}" font-size="${25 * f}" fill="#b6c0dc" text-anchor="middle" font-weight="700">${+x[0].slice(5, 7)}월</text>`; });
  const e = h[n - 1];
  s += `<path d="${P(x => kY(x[3]))}" fill="none" stroke="${KOS}" stroke-width="${2.6 * f}" opacity=".85" stroke-linejoin="round"/><path d="${P(x => Y(x[2]))}" fill="none" stroke="${GRN}" stroke-width="${4 * f}" stroke-linejoin="round"/><path d="${P(x => Y(x[1]))}" fill="none" stroke="${RED}" stroke-width="${7 * f}" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(n - 1)}" cy="${Y(e[1])}" r="${11 * f}" fill="${RED}"/><circle cx="${X(n - 1)}" cy="${Y(e[2])}" r="${8 * f}" fill="${GRN}"/>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
const md = d => `${+d.slice(5, 7)}월 ${+d.slice(8, 10)}일`;
const leg = (h, z, dir) => { const e = h[h.length - 1]; const it = (c, k, v, vc) => `<div style="display:flex;align-items:center;gap:${z * .35}px;font-size:${z}px;font-weight:700;white-space:nowrap"><i style="width:${z * 1.1}px;height:${z * .24}px;border-radius:9px;background:${c}"></i><span style="color:#b6c0dc">${k}</span><b style="font-weight:900;color:${vc}${dir ? ';margin-left:auto' : ''}">${v}</b></div>`;
  return it(RED, '누적 실현손익', won(e[1]), RED) + it(GRN, '계좌 손익', won(e[2]), GRN) + it(KOS, '코스피', e[3] == null ? '—' : `${e[3] < 0 ? '−' : '+'}${Math.abs(e[3]).toFixed(1)}%`, '#e6ebf8'); };
const NOTE = '계좌 손익 = 아직 못 판 주식까지 더한 값 · 과거 결과이며 미래 수익을 보장하지 않습니다';
export const journeyCardBody = h => `<div style="font-size:54px;font-weight:900;letter-spacing:-1.5px;margin-top:44px">차곡의 여정</div><div style="font-size:30px;color:#b6c0dc;font-weight:700;margin-top:10px">7월 31일부터 ${md(h[h.length - 1][0])} 종가까지</div><div style="background:#101a3a;border-radius:28px;margin:30px -40px 0;padding:34px 30px 18px"><div style="display:flex;flex-direction:column;gap:16px;padding:0 14px 22px">${leg(h, 38, 1)}</div>${journeySvg(h, 932, 600)}</div><div style="margin-top:22px;font-size:24px;color:#8a8f98;line-height:1.5;padding-right:80px;word-break:keep-all">${NOTE.replace(' · ', '<br>')}</div>`;
export const journeyWide = h => `<div class="nv" style="width:1200px;background:#101a3a;color:#fff;padding:44px 40px 30px;font-family:'Noto Sans CJK KR','Noto Sans KR',sans-serif"><div style="display:flex;align-items:baseline;gap:20px;padding:0 14px"><b style="font-size:52px;font-weight:900;letter-spacing:-1.5px">차곡의 여정</b><span style="font-size:28px;color:#b6c0dc;font-weight:700">7월 31일부터 ${md(h[h.length - 1][0])} 종가까지</span></div><div style="display:flex;justify-content:space-between;padding:24px 14px 20px">${leg(h, 29)}</div>${journeySvg(h, 1120, 560)}<div style="font-size:23px;color:#94a3b8;font-weight:700;padding:14px 14px 0">${NOTE}</div></div>`;
// 12/30 형님: 첫 카드를 2단으로 — 위는 오늘 번 돈, 아래는 여정 그래프
export function journeyLower(h, days) {
  const e = h[h.length - 1], k = e[3];
  const it = (c, t, v, vc) => `<div style="white-space:nowrap"><div style="display:flex;align-items:center;gap:11px;font-size:28px;font-weight:700;color:#b6c0dc"><i style="width:30px;height:8px;border-radius:9px;background:${c}"></i>${t}</div><div style="font-size:42px;font-weight:900;letter-spacing:-1px;color:${vc};margin-top:4px">${v}</div></div>`;
  return `<div style="background:#101a3a;border-radius:28px;margin:34px -40px 0;padding:28px 30px 14px"><div style="display:flex;align-items:baseline;justify-content:space-between;padding:0 14px"><b style="font-size:40px;font-weight:900;letter-spacing:-1px">차곡의 여정</b><span style="font-size:26px;color:#b6c0dc;font-weight:700">7월 31일부터 ${md(e[0])}까지${days ? ` · ${days}일째` : ''}</span></div><div style="display:flex;justify-content:space-between;padding:18px 14px 14px">${it(RED, '누적 실현손익', won(e[1]), RED)}${it(GRN, '계좌 손익', won(e[2]), GRN)}${it(KOS, '코스피', k == null ? '—' : `${k < 0 ? '−' : '+'}${Math.abs(k).toFixed(1)}%`, '#e6ebf8')}</div>${journeySvg(h, 932, 440)}</div><div style="margin-top:16px;font-size:23px;color:#8a8f98;line-height:1.45;padding-right:80px">${NOTE.replace(' · ', '<br>')}</div>`;
}
