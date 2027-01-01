// 홍보 페이지의 비교 그림(왼쪽·오른쪽 칸)을 그대로 가져와 쇼츠에서 위/아래로 보여 준다
import React from "react"; import { createRoot } from "react-dom/client"; import { flushSync } from "react-dom";
import * as A from "@c/VsScenes"; import * as B from "@c/VsMotion"; import * as M from "@c/MoreVs"; import * as G from "@c/GuideVs"; import * as R from "@c/ReplayVs";
const p = { ...A, ...B, ...M, ...G, ...R }[window.EP.comp]({}).props; window.SAY = p.say; window.LOOP = p.loop;
const root = createRoot(document.getElementById("st")); const { MAP, END, OUT, NOTE } = window.EP;
const ez = (v) => 1 - (1 - Math.min(1, Math.max(0, v))) ** 3, press = (k, a) => (k < a ? 1 : 1 - 0.14 * Math.sin(Math.min(1, (k - a) / 0.3) * Math.PI));
// 끝 화면: 차곡이 + 좋아요 · 구독 (차례로 눌린다)
const Outro = ({ k }) => <div id="out" style={{ opacity: ez(k / 0.25) }}><img src="v2/vs_chagok_joy.svg?v=2" style={{ transform: `translateY(${-Math.abs(Math.sin(k * 5)) * 26}px)` }} /><p>차곡이가<br />궁금하다면</p>
  {window.EP.RL ? <div><b style={{ background: "#e11d2e", transform: `scale(${press(k, 1.3)})` }}>댓글에 “차곡”</b></div> : <div><b style={{ background: k > 1.1 ? "#2563eb" : "#8a93a6", transform: `scale(${press(k, 1.1)})` }}><svg viewBox="0 0 24 24" fill="#fff"><path d="M2 10h4v11H2zM8 21V10l5-8c2 0 3 1.500 2.500 3.500L14.700 9H20c1.500 0 2.300 1.300 2 2.600l-1.700 7.400c-.3 1.200-1.200 2-2.500 2z" /></svg>좋아요</b><b style={{ background: k > 1.8 ? "#8a93a6" : "#e11d2e", transform: `scale(${press(k, 1.8)})` }}>{k > 1.8 ? "구독 중" : "구독"}</b></div>}</div>;
const warp = (t) => { let i = 0; while (i < MAP.length - 2 && t > MAP[i + 1][0]) i++; const a = MAP[i], b = MAP[i + 1]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); };
window.render = (t) => { const s = Math.min(warp(t), p.loop - 0.02), q = [...p.say].reverse().find((v) => s >= v[0]) ?? p.say[0];
  flushSync(() => root.render(<><div id="cap"><p>{q[1]}</p><p className="r">{q[2]}</p></div><div id="top">{p.left(s)}</div><div id="bot">{p.right(s)}</div><span id="vs">{p.badge ?? "VS"}</span><p id="note">{NOTE}</p>{t > OUT && <Outro k={t - OUT} />}</>)); };
[["vs_chagok"], ["vs_chagok_joy"]].forEach(([n]) => { const i = new Image(); i.src = `v2/${n}.svg?v=2`; (window.KEEP ??= []).push(i); });
flushSync(() => root.render(<><svg width="9" height="9"><image href="v2/vs_chagok.svg?v=2" width="9" height="9" /><image href="v2/vs_chagok_joy.svg?v=2" width="9" height="9" /></svg></>)); window.render(0); setTimeout(() => (window.ready = 1), 600);
