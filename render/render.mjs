// 차곡 인스타 카드 그리기 — 블로그 프로그램(웹앱)의 인스타 원고를 읽어 1080x1350 JPEG로 저장한다.
// 저장 위치: ig/<sid>/<n>.jpg  (이미 있으면 건너뜀)
import { chromium } from 'playwright';
import fs from 'node:fs';
import { journeyHist, journeyCardBody, journeyWide, journeyLower } from './journey.mjs';
const API = 'https://script.google.com/macros/s/AKfycbyoSxeXz2-XHMzk4YYkIwPLAM_nZSqPbUYqLuSytScEZGNHgh3JUYdxL_wczSq2qv1b/exec?ch=insta';
const D = fs.readFileSync(new URL('./wordmark.d', import.meta.url), 'utf8').trim();
const RED = '#e01b24', BLUE = '#3f7be0';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const color = s => esc(s).replace(/([+−-]\d[\d,.]*(?:%|만원|원)?)/g, m => `<span style="color:${m[0] === '+' ? RED : BLUE}">${m}</span>`).replace(/\n/g, '<br>');
const wm = (h, c) => `<svg viewBox="92 -1468 8894.4 1488" height="${h}" width="${h * 8894.4 / 1488}"><path d="${D}" fill="${c}"/></svg>`;
const CSS = `*{box-sizing:border-box;margin:0}body{font-family:'Noto Sans CJK KR','Noto Sans KR',sans-serif}
.c{width:1080px;height:1350px;position:relative;overflow:hidden;padding:90px 84px;display:flex;flex-direction:column}
.dark{background:#111;color:#fff}.light{background:#fff;color:#111}
.top{display:flex;justify-content:space-between;align-items:center;font-size:28px;color:#8a8f98;font-weight:700}
h1{font-size:72px;line-height:1.3;font-weight:900;letter-spacing:-2px;margin-top:90px;word-break:keep-all}
.big{font-size:150px;font-weight:900;letter-spacing:-4px;margin-top:40px;white-space:nowrap}
.sub{font-size:36px;color:#b8bcc4;margin-top:24px;font-weight:700;word-break:keep-all}
.row{display:flex;justify-content:space-between;gap:24px;font-size:42px;padding:28px 0;border-bottom:2px solid #e5e7eb;font-weight:700}
.row span:first-child{color:#555}.row.total span:first-child{color:#111}.row.total{border:0}
h2{font-size:60px;font-weight:900;margin:50px 0 36px;letter-spacing:-1px;word-break:keep-all}
.p{font-size:46px;line-height:1.75;font-weight:600;color:#333;word-break:keep-all}
.foot{margin-top:auto;font-size:24px;color:#8a8f98;line-height:1.6;word-break:keep-all;padding-right:90px}
.pg{position:absolute;right:84px;bottom:60px;font-size:26px;color:#8a8f98;font-weight:700}`;
// 큰 금액은 항상 한 줄 — 글자 수가 늘면 글씨를 줄인다 (150px 에서 '+16,513원' ≈ 680px · 카드 안쪽 폭 ≈ 900px)
const bigSize = t => Math.max(80, Math.min(150, Math.floor(900 / (String(t).length * 0.62))));

// ★ 12/17 산 자리(B) · 판 자리(S) 차트 카드 — 고객용 화면 차트와 같은 색 (캔들 빨강/파랑 · 이동평균 5 초록 · 20 빨강)
const UPC = '#e8423a', DNC = '#1f63d6';
const num = v => Math.round(v).toLocaleString('ko-KR');
const nice3 = v => { const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.abs(v) || 1)) - 2)); return Math.round(v / p) * p; };
function bsSvg(it, W, H) {
  const all = it.bars || [], ma = n => all.map((_, j) => j + 1 >= n ? all.slice(j + 1 - n, j + 1).reduce((t, b) => t + b[4], 0) / n : null);
  const m5 = ma(5), m20 = ma(20), off = Math.max(0, all.length - 30), bars = all.slice(off), n = bars.length;
  if (!n) return `<div style="height:${H}px;display:flex;align-items:center;justify-content:center;color:#888;font-size:24px">차트 자료 없음</div>`;
  const first = bars[0][0], fills = (it.fills || []).filter(f => f.d >= first);
  const axisW = 118, top = 14, bot = 30, padL = 6, right = W - axisW, step = (right - padL) / n, X = i => padL + (i + 0.5) * step;
  const ps = [...bars.flatMap(b => [b[2], b[3]]), ...fills.map(f => f.price)], hi = Math.max(...ps), lo = Math.min(...ps), pad = (hi - lo) * 0.12 || hi * 0.02;
  const pT = hi + pad, pB = lo - pad, Y = v => top + (pT - v) / (pT - pB) * (H - top - bot), bw = Math.max(2, step * 0.62);
  const idx = new Map(bars.map((b, i) => [b[0], i]));
  const line = arr => arr.slice(off).map((v, i) => v == null ? '' : `${arr[off + i - 1] == null || i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  let g = '';
  for (let k = 0; k < 4; k++) { const v = pB + (pT - pB) * (k + 0.5) / 4; g += `<line x1="${padL}" x2="${right}" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef0f3"/><text x="${right + 8}" y="${Y(v) + 7}" font-size="20" fill="#8a8f98">${num(nice3(v))}</text>`; }
  g += `<text x="${padL}" y="${H - 6}" font-size="19" fill="#8a8f98">${first.slice(4, 6)}.${first.slice(6, 8)}</text><text x="${right}" y="${H - 6}" font-size="19" fill="#8a8f98" text-anchor="end">${bars[n - 1][0].slice(4, 6)}.${bars[n - 1][0].slice(6, 8)}</text>`;
  g += `<path d="${line(m20)}" fill="none" stroke="#e8423a" stroke-width="2" opacity=".75"/><path d="${line(m5)}" fill="none" stroke="#3fae49" stroke-width="2" opacity=".85"/>`;
  bars.forEach((b, i) => { const c = b[4] >= b[1] ? UPC : DNC; g += `<line x1="${X(i)}" x2="${X(i)}" y1="${Y(b[2])}" y2="${Y(b[3])}" stroke="${c}" stroke-width="1.6"/><rect x="${X(i) - bw / 2}" y="${Math.min(Y(b[1]), Y(b[4]))}" width="${bw}" height="${Math.max(2, Math.abs(Y(b[1]) - Y(b[4])))}" fill="${c}"/>`; });
  const last = bars[n - 1][4], lc = last >= (bars[n - 2] || bars[n - 1])[4] ? UPC : DNC;
  g += `<line x1="${padL}" x2="${right}" y1="${Y(last)}" y2="${Y(last)}" stroke="${lc}" stroke-dasharray="3 4"/><rect x="${right + 2}" y="${Y(last) - 15}" width="${axisW - 4}" height="30" rx="5" fill="${lc}"/><text x="${right + axisW / 2}" y="${Y(last) + 7}" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">${num(last)}</text>`;
  const grp = new Map(); for (const f of fills) { const i = idx.get(f.d); if (i == null) continue; const k = i + f.side; grp.set(k, [...(grp.get(k) || []), { ...f, i }]); }
  for (const ms of grp.values()) {
    const m0 = ms[0], x = X(m0.i), buy = m0.side === 'B', c = buy ? UPC : DNC, edge = buy ? Math.min(...ms.map(m => m.price)) : Math.max(...ms.map(m => m.price));
    const y = Y(edge), lab = ms.length > 1 ? m0.side + ms.length : m0.side, bw2 = lab.length > 1 ? 34 : 24, by = buy ? y + 10 : y - 34;
    g += ms.map(m => `<circle cx="${x}" cy="${Y(m.price)}" r="4" fill="${c}" stroke="#fff" stroke-width="1.5"/>`).join('');
    g += `<line x1="${x}" x2="${x}" y1="${buy ? y + 4 : y - 4}" y2="${buy ? by : by + 24}" stroke="${c}" stroke-width="1.6"/><rect x="${x - bw2 / 2}" y="${by}" width="${bw2}" height="24" rx="5" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${x}" y="${by + 18}" font-size="16" font-weight="900" fill="${c}" text-anchor="middle">${lab}</text>`;
  }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
function bsCard(c, pg, top) {
  const items = (c.items || []).slice(0, 3), H = 232;
  const box = it => { const first = (it.bars || []).slice(-30)[0]?.[0] || '', fs = (it.fills || []).filter(f => f.d >= first), b = fs.filter(f => f.side === 'B').length, s = fs.filter(f => f.side === 'S').length;
    return `<div style="background:#fff;border-radius:22px;padding:14px 20px 4px;color:#111"><div style="display:flex;justify-content:space-between;align-items:baseline;font-size:30px;font-weight:900"><span>${esc(it.name)}</span><span style="font-size:22px;color:#555;font-weight:800"><b style="color:${DNC}">S</b> 30일간 판 ${s}번 · 이날 ${it.sells}번</span></div>${bsSvg(it, 872, H)}</div>`; };
  return `<div class="c dark" style="padding:70px 64px">${top(c.label || '')}<div style="font-size:48px;font-weight:900;margin:26px 0 6px;letter-spacing:-1px">실제로 <span style="color:${UPC}">산 자리</span> · <span style="color:#4b8bf5">판 자리</span></div><div style="font-size:24px;color:#9aa0a8;font-weight:700;margin-bottom:18px">${esc(c.h || '')}</div><div style="display:flex;flex-direction:column;gap:14px">${items.map(box).join('')}</div><div class="foot" style="margin-top:auto;padding-top:10px;font-size:20px">B 빨강 = 산 자리 · S 파랑 = 판 자리 · 최근 30일 일봉 · 종목은 조건 검색 결과 · 매수 권유 아님</div>${pg}</div>`;
}

function cardHtml(c, i, n, kicker) {
  const pg = `<div class="pg">${i}/${n}</div>`;
  const top = (label, dark) => `<div class="top">${wm(40, RED)}<span>${esc(label)}</span></div>`;
  // 12/30 형님: 첫 카드 2단 — 위 오늘 번 돈 · 아래 여정 그래프 (표지에 journey 날짜가 있을 때)
  if (c.t === 'cover' && c.hist) return `<div class="c dark" style="padding:64px 84px 50px">${top(kicker)}<h1 style="font-size:64px;line-height:1.25;margin-top:40px">${color(c.headline)}</h1><div class="big" style="color:${RED};font-size:${Math.min(138, bigSize(c.big))}px;margin-top:14px;line-height:1.2">${esc(c.big)}</div><div class="sub" style="font-size:32px;margin-top:6px">${esc(c.sub || '')}</div>${journeyLower(c.hist, c.days)}<div class="pg" style="bottom:52px">${i}/${n}</div></div>`;
  if (c.t === 'cover') return `<div class="c dark">${top(kicker)}<h1>${color(c.headline)}</h1>${c.big ? `<div class="big" style="color:${RED};font-size:${bigSize(c.big)}px">${esc(c.big)}</div>` : ''}${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ''}${c.cum != null ? `<div style="border-top:2px solid #333;margin-top:56px;padding-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:24px"><div><div style="font-size:30px;color:#9a9a9a;font-weight:700">누적 실현</div><div style="font-size:58px;font-weight:900;letter-spacing:-1px;margin-top:6px;white-space:nowrap">${esc((c.cum >= 0 ? '+' : '−') + Math.abs(c.cum).toLocaleString('ko-KR') + '원')}</div></div>${c.acct != null ? `<div><div style="font-size:30px;color:#9a9a9a;font-weight:700">누적 계좌손익</div><div style="font-size:58px;font-weight:900;letter-spacing:-1px;margin-top:6px;white-space:nowrap;color:${c.acct >= 0 ? RED : BLUE}">${esc((c.acct >= 0 ? '+' : '−') + Math.abs(c.acct).toLocaleString('ko-KR') + '원')}</div></div><div style="grid-column:1 / span 2"><div style="font-size:30px;color:#9a9a9a;font-weight:700">차곡 운영 <span style="font-size:26px">· ${esc(c.since || '7월 31일 시작')}</span> <span style="color:#fff;font-weight:900;font-size:40px;margin-left:10px">${esc(c.days)}일째</span></div></div>` : `<div><div style="font-size:30px;color:#9a9a9a;font-weight:700">차곡 운영 <span style="font-size:26px">· ${esc(c.since || '7월 31일 시작')}</span></div><div style="font-size:58px;font-weight:900;letter-spacing:-1px;margin-top:6px">${esc(c.days)}일째</div></div>`}</div>` : ''}<div class="foot">${esc(c.foot ?? '실제 운영 계좌 기록입니다')}</div>${pg}</div>`;
  if (c.t === 'table') {
    // 줄이 많으면 글씨를 줄이고 2~3단으로 — 목록은 빠짐없이 전부 보여 준다
    const all = [...(c.rows || []), ...(c.total ? [c.total] : [])];
    const n = all.length, cols = n <= 12 ? 1 : 2; // 40줄 넘는 목록은 블로그 프로그램이 카드를 나눠 보냄
    const per = Math.ceil(n / cols), avail = 1350 - 180 - 190 - (c.note ? 70 : 0);
    const rowH = Math.min(100, Math.floor(avail / per)), fs = Math.max(16, Math.min(42, Math.floor(rowH * (cols === 1 ? 0.42 : 0.5))));
    const cell = (r, isTotal) => `<div class="row${isTotal ? ' total' : ''}" style="font-size:${fs}px;height:${rowH}px;padding:0;align-items:center;white-space:nowrap"><span>${esc(r[0])}</span><span>${color(r[1])}</span></div>`;
    const colsHtml = Array.from({ length: cols }, (_, k) => `<div style="flex:1;min-width:0">${all.slice(k * per, (k + 1) * per).map((r, i) => cell(r, c.total && k * per + i === n - 1)).join('')}</div>`).join('');
    return `<div class="c light">${top(c.label || '')}<h2>${esc(c.h)}</h2><div style="display:flex;gap:${cols > 1 ? 40 : 0}px">${colsHtml}</div>${c.note ? `<div class="foot">${esc(c.note)}</div>` : ''}${pg}</div>`;
  }
  if (c.t === 'journey') return `<div class="c dark">${top(kicker)}${journeyCardBody(c.hist)}${pg}</div>`;   // 12/29 형님: 두 번째 카드 = 차곡의 여정
  if (c.t === 'bs') return bsCard(c, pg, top);
  if (c.t === 'text') return `<div class="c light">${top(c.label || '')}<h2>${esc(c.h)}</h2><div class="p">${color(c.p)}</div>${pg}</div>`;
  return `<div class="c dark" style="justify-content:center;align-items:center;text-align:center">${wm(120, RED)}<div style="font-size:48px;font-weight:800;margin-top:44px;line-height:1.5">차곡차곡 번 돈을,<br>차곡차곡 매일 쌓습니다</div><div style="display:inline-block;background:${RED};color:#fff;font-size:40px;font-weight:800;border-radius:999px;padding:22px 44px;margin-top:50px">프로필 링크에서 더 보기</div><div class="foot" style="position:absolute;bottom:120px;left:84px;right:84px;margin:0;padding:0">과거 결과이며 미래 수익을 보장하지 않습니다. 주식 투자는 원금 손실이 발생할 수 있습니다.</div>${pg}</div>`;
}
const data = process.env.CARDS_FILE ? JSON.parse(fs.readFileSync(process.env.CARDS_FILE, 'utf8')) : await (await fetch(API)).json();
const items = (data.items || []).filter(it => it.html && it.html.startsWith('{'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
let made = 0;
for (const it of items) {
  const spec = JSON.parse(it.html);
  const dir = `ig/${spec.sid}`;
  if (fs.existsSync(`${dir}/${spec.cards.length}.jpg`)) continue;
  const jc = spec.cards.find(c => c.t === 'journey' || c.journey);   // journey 카드(옛 모양) 또는 표지 2단
  if (jc) { jc.day = jc.day || jc.journey; jc.hist = await journeyHist(jc.day).catch(() => null); if (!jc.hist) { console.log('여정 자료 아직 없음 — 다음에 다시', it.title); continue; } }
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < spec.cards.length; i++) {
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style>${cardHtml(spec.cards[i], i + 1, spec.cards.length, spec.kicker || '')}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.c').screenshot({ path: `${dir}/${i + 1}.jpg`, type: 'jpeg', quality: 90 });
  }
  if (jc) {   // 네이버 원고 맨 위에 넣을 가로 그림
    const wide = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await wide.setContent(`<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}</style>${journeyWide(jc.hist)}`); await wide.evaluate(() => document.fonts.ready);
    await wide.locator('.nv').screenshot({ path: `promo/journey_${jc.day.replace(/-/g, '')}.jpg`, type: 'jpeg', quality: 92 }); await wide.close();
  }
  fs.writeFileSync(`${dir}/meta.json`, JSON.stringify({ id: it.id, title: it.title, n: spec.cards.length, at: new Date().toISOString() }));
  console.log('그림', spec.sid, it.title, spec.cards.length + '장');
  made++;
}
await browser.close();
console.log('chagok-cards render v2(bs) · 새로 그린 원고', made, '건 / 대기', items.length, '건');
