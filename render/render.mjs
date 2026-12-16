// 차곡 인스타 카드 그리기 — 블로그 프로그램(웹앱)의 인스타 원고를 읽어 1080x1350 JPEG로 저장한다.
// 저장 위치: ig/<sid>/<n>.jpg  (이미 있으면 건너뜀)
import { chromium } from 'playwright';
import fs from 'node:fs';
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

function cardHtml(c, i, n, kicker) {
  const pg = `<div class="pg">${i}/${n}</div>`;
  const top = (label, dark) => `<div class="top">${wm(40, RED)}<span>${esc(label)}</span></div>`;
  if (c.t === 'cover') return `<div class="c dark">${top(kicker)}<h1>${color(c.headline)}</h1>${c.big ? `<div class="big" style="color:${RED};font-size:${bigSize(c.big)}px">${esc(c.big)}</div>` : ''}${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ''}<div class="foot">${esc(c.foot ?? '실제 운영 계좌 기록 · 과거 결과이며 미래 수익을 보장하지 않습니다')}</div>${pg}</div>`;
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
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < spec.cards.length; i++) {
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style>${cardHtml(spec.cards[i], i + 1, spec.cards.length, spec.kicker || '')}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.c').screenshot({ path: `${dir}/${i + 1}.jpg`, type: 'jpeg', quality: 90 });
  }
  fs.writeFileSync(`${dir}/meta.json`, JSON.stringify({ id: it.id, title: it.title, n: spec.cards.length, at: new Date().toISOString() }));
  console.log('그림', spec.sid, it.title, spec.cards.length + '장');
  made++;
}
await browser.close();
console.log('chagok-cards render v1 · 새로 그린 원고', made, '건 / 대기', items.length, '건');
