// 홍보 페이지의 비교 그림(왼쪽·오른쪽 칸)을 그대로 가져와 쇼츠에서 위/아래로 보여 준다
import React from "react"; import { createRoot } from "react-dom/client"; import { flushSync } from "react-dom";
import * as A from "@c/VsScenes"; import * as B from "@c/VsMotion"; import * as M from "@c/MoreVs"; import * as G from "@c/GuideVs"; import * as R from "@c/ReplayVs";
const p = { ...A, ...B, ...M, ...G, ...R }[window.EP.comp]({}).props; window.SAY = p.say; window.LOOP = p.loop;
const root = createRoot(document.getElementById("st")); const { MAP, END, NOTE } = window.EP;
const warp = (t) => { let i = 0; while (i < MAP.length - 2 && t > MAP[i + 1][0]) i++; const a = MAP[i], b = MAP[i + 1]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); };
window.render = (t) => { const s = Math.min(warp(t), p.loop - 0.02), q = [...p.say].reverse().find((v) => s >= v[0]) ?? p.say[0];
  flushSync(() => root.render(<><div id="cap"><p>{q[1]}</p><p className="r">{q[2]}</p></div><div id="top">{p.left(s)}</div><div id="bot">{p.right(s)}</div><span id="vs">{p.badge ?? "VS"}</span><p id="note">{NOTE}</p></>)); };
[["vs_chagok"], ["vs_chagok_joy"]].forEach(([n]) => { const i = new Image(); i.src = `v2/${n}.svg?v=2`; (window.KEEP ??= []).push(i); });
flushSync(() => root.render(<><svg width="9" height="9"><image href="v2/vs_chagok.svg?v=2" width="9" height="9" /><image href="v2/vs_chagok_joy.svg?v=2" width="9" height="9" /></svg></>)); window.render(0); setTimeout(() => (window.ready = 1), 600);
