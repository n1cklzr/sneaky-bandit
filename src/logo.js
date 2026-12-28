// The logo: a sneaky raccoon peeking over its own wobbly name.
export const FACE = `<svg class="face" viewBox="0 0 240 170"><g stroke="#1b1530" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
<path d="M42 66C22 40 24 14 40 9c16-4 38 10 46 26z" fill="#747c96"/><path d="M198 66c20-26 18-52 2-57-16-4-38 10-46 26z" fill="#747c96"/>
<path d="M46 50c-9-14-8-24-3-27 7-3 20 5 26 14z" fill="#f2a9b6" stroke="none"/><path d="M194 50c9-14 8-24 3-27-7-3-20 5-26 14z" fill="#f2a9b6" stroke="none"/>
<path d="M120 22c46 0 82 24 88 66l16 17-18 3 8 17-19-2c-14 22-42 34-75 34s-61-12-75-34l-19 2 8-17-18-3 16-17C38 46 74 22 120 22z" fill="#98a1ba"/></g>
<path d="M120 26c10 0 14 3 14 3l-6 47h-16l-6-47s4-3 14-3z" fill="#6d7590"/>
<path d="M37 98c6-26 28-40 50-38 14 1 23 9 26 20l7 26-50 18c-18-2-30-12-33-26zM203 98c-6-26-28-40-50-38-14 1-23 9-26 20l-7 26 50 18c18-2 30-12 33-26z" fill="#fff6e6"/>
<path d="M42 100c6-20 26-30 45-27 14 2 22 12 25 24l3 13-33 16c-20 2-37-8-40-26zM198 100c-6-20-26-30-45-27-14 2-22 12-25 24l-3 13 33 16c20 2 37-8 40-26z" fill="#2c2740"/>
<ellipse cx="120" cy="128" rx="37" ry="27" fill="#fff6e6"/>
<g><circle cx="85" cy="97" r="19" fill="#fff"/><circle cx="155" cy="97" r="19" fill="#fff"/><circle cx="92" cy="100" r="11" fill="#1b1530"/><circle cx="162" cy="100" r="11" fill="#1b1530"/><circle cx="96" cy="95" r="4" fill="#fff"/><circle cx="166" cy="95" r="4" fill="#fff"/><path d="M62 88c8-13 34-14 44 1l-3-20-36 1zM178 88c-8-13-34-14-44 1l3-20 36 1z" fill="#2c2740"/></g>
<path d="M107 112c4-6 22-6 26 0 2 6-7 14-13 14s-15-8-13-14z" fill="#1b1530"/><ellipse cx="116" cy="114" rx="4" ry="2.500" fill="#fff"/>
<path d="M120 126v7M99 134c5 10 17 10 21 0 5 11 21 9 26-5" fill="none" stroke="#1b1530" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 139l5 8 5-9z" fill="#fff" stroke="#1b1530" stroke-width="3" stroke-linejoin="round"/></svg>`;
export const PAW = `<svg class="paw" viewBox="0 0 60 50"><path d="M6 44C2 24 12 8 30 8s28 16 24 36c-2 5-10 5-12 0-2 6-10 6-12 0-2 6-10 6-12 0-2 5-10 5-12 0z" fill="#2c2740" stroke="#1b1530" stroke-width="5" stroke-linejoin="round"/><path d="M18 22c6-6 18-6 24 0" stroke="#5a5378" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const row = (w, c, t) => ['s', 'f'].map(k => `<span class="${k}">` + letters(w, c, t) + '</span>').join(''); // outline layer below, colours on top
const letters = (w, c, t) => [...w].map((l, i) => `<b style="--c:${c[i % c.length]};--r:${t[i % t.length][0]}deg;--y:${t[i % t.length][1]}em;--d:${i * .09}s">${l}</b>`).join('');
export const LOGO = `<div class="logo">${FACE}<div class="l1">${PAW}${row('RACCOON', ['#fff6e6'], [[-5, .05], [-2, 0], [1, -.03], [-1, -.04], [2, -.03], [3, 0], [6, .05]])}${PAW}</div><div class="l2">${row('OVERLOAD', ['#ffd35c', '#ff7d5c', '#6fd6ff', '#8df0a4', '#ff9fd0', '#ffd35c', '#ff7d5c', '#6fd6ff'], [[-7, .05], [6, -.04], [-4, .04], [7, 0], [-6, -.05], [4, .05], [-5, -.02], [9, .06]])}</div></div>`;
export const LOGO_CSS = `.logo{position:relative;display:inline-block;text-align:center;font:400 1em/1 'Lilita One',sans-serif;letter-spacing:0;filter:drop-shadow(0 .09em 0 rgba(12,8,36,.55))}
.logo .face{display:block;width:2.15em;height:1.52em;margin:0 auto -.42em;transform-origin:50% 100%;animation:peek 4.5s infinite}
.logo .l1,.logo .l2{position:relative;display:flex;justify-content:center;white-space:nowrap}.logo span.s{position:absolute;inset:0}.logo span.f{position:relative}.logo .s b{-webkit-text-stroke:.19em #1b1530;text-shadow:0 .055em 0 #1b1530;color:#1b1530}.logo .l1{font-size:1em}.logo .l2{font-size:1.02em;margin-top:-.1em}
.logo b{font-weight:400;display:inline-block;color:var(--c);transform:translateY(var(--y)) rotate(var(--r));margin:0 .012em;animation:sway 2.6s calc(var(--d)*-3) infinite ease-in-out}
.logo .paw{position:absolute;width:.5em;height:.42em;top:-.13em;z-index:2;left:22%}.logo .paw:last-child{left:auto;right:22%}
@keyframes sway{50%{transform:translateY(calc(var(--y) - .03em)) rotate(calc(var(--r)*-.35))}}@keyframes peek{0%,60%,100%{transform:none}70%{transform:translateY(.12em) rotate(-2deg)}85%{transform:translateY(-.03em) rotate(3deg)}}`;
