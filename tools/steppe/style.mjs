export const CSS = String.raw`
/* Layout: one reading column (max 72rem) of stacked bands; maps and the timeline sit in their own scroll boxes on phones. */
:root{
  --bg:#ECEFEA; --surface:#F7F8F5; --ink:#1B2320; --ink-2:#47524C; --ink-3:#77817B; --line:#D2D8D1;
  --accent:#1D5D8C; --accent-soft:#DBE7F0;
  --tu:#17786C; --mo:#B4532A; --tg:#6247A0; --st:#77750F; --un:#6E695D; --ie:#A33B6E; --sed:#8A7D64;
  --sea:#D3E0E4; --land:#F6F6F0; --river:#8BAEC0; --wall:#9C8F7A; --halo:#F6F6F0; --battle:#2A2F2C;
  --f-display:"Noto Serif SC","Songti SC","SimSun",serif;
  --f-body:"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif;
  --f-mono:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;
  --f-rune:"Noto Sans Old Turkic","Segoe UI Historic",sans-serif;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --bg:#101513; --surface:#181F1C; --ink:#E2E7E2; --ink-2:#AAB4AE; --ink-3:#7B8680; --line:#2B3430;
  --accent:#76B5E3; --accent-soft:#1A2C3A;
  --tu:#4CC2B1; --mo:#E88758; --tg:#A68FE6; --st:#C3C05A; --un:#ACA696; --ie:#E07BAA; --sed:#B3A688;
  --sea:#0E1A20; --land:#232A26; --river:#3B6276; --wall:#857A68; --halo:#232A26; --battle:#E8ECE8; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#101513; --surface:#181F1C; --ink:#E2E7E2; --ink-2:#AAB4AE; --ink-3:#7B8680; --line:#2B3430;
  --accent:#76B5E3; --accent-soft:#1A2C3A;
  --tu:#4CC2B1; --mo:#E88758; --tg:#A68FE6; --st:#C3C05A; --un:#ACA696; --ie:#E07BAA; --sed:#B3A688;
  --sea:#0E1A20; --land:#232A26; --river:#3B6276; --wall:#857A68; --halo:#232A26; --battle:#E8ECE8; color-scheme:dark}
[hidden]{display:none!important}
#app[data-lang="zh"] .en,#app[data-lang="en"] .zh{display:none!important}
#app[data-lang="en"]{--f-display:"Source Serif 4","Noto Serif SC",Georgia,serif;--f-body:"Source Sans 3","Noto Sans SC",system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}}
body{background:var(--bg);color:var(--ink);font:400 16px/1.75 var(--f-body);-webkit-font-smoothing:antialiased}
#app{font-family:var(--f-body)}
.wrap{max-width:72rem;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2,h3,h4{font-family:var(--f-display);text-wrap:balance;margin:0;line-height:1.25}
h2{font-size:clamp(1.6rem,3.2vw,2.15rem);font-weight:900;letter-spacing:.01em}
h3{font-size:1.2rem;font-weight:600}
p{margin:0}
a{color:var(--accent);text-underline-offset:3px}
.mono{font-family:var(--f-mono);font-size:.8rem;letter-spacing:.02em;color:var(--ink-3)}
.cjk{font-family:"Noto Sans SC",sans-serif;font-size:.85rem;color:var(--ink-3)}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}
.c-tu{--c:var(--tu)}.c-mo{--c:var(--mo)}.c-tg{--c:var(--tg)}.c-st{--c:var(--st)}.c-un{--c:var(--un)}.c-ie{--c:var(--ie)}.c-sed{--c:var(--sed)}

.hero{padding-block:clamp(2.5rem,7vw,5rem) 2rem;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2rem;align-items:end}
.kicker{font-family:var(--f-mono);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:.9rem}
.hero h1{font-size:clamp(2.4rem,7vw,4.6rem);font-weight:900;letter-spacing:.01em}
.hero .sub{margin-top:1rem;max-width:42rem;color:var(--ink-2);font-size:1.05rem}
.rune{text-align:right}
.rune .glyph{font-family:var(--f-rune);font-size:clamp(3.4rem,10vw,6.5rem);line-height:1;color:var(--accent);direction:rtl;unicode-bidi:isolate}
.rune .cap{font-size:.78rem;color:var(--ink-3);max-width:15rem;margin-left:auto;margin-top:.5rem;line-height:1.55}
nav.toc{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem 1.2rem;padding-block:.9rem;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:.92rem}
nav.toc a{color:var(--ink-2);text-decoration:none}
nav.toc a:hover{color:var(--accent)}
.lang{margin-left:auto;display:inline-flex;border:1px solid var(--line);border-radius:99px;overflow:hidden;background:var(--surface)}
.lang button{border:0;background:none;padding:.25rem .8rem;font-size:.85rem;color:var(--ink-2)}
.lang button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}

section.band{padding-block:clamp(2.5rem,6vw,4rem);border-bottom:1px solid var(--line)}
.sec-head{display:flex;flex-direction:column;gap:.5rem;margin-bottom:1.6rem;max-width:46rem}
.sec-head p{color:var(--ink-2)}
.eyebrow{font-family:var(--f-mono);font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.intro{max-width:48rem;font-size:1.02rem;margin-bottom:1.4rem}
.intro p+p{margin-top:.8rem}
.intro b{font-weight:600}
h3.mini{font-family:var(--f-body);font-size:.78rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);margin-bottom:.6rem}

.qa{display:grid;grid-template-columns:minmax(0,1fr);gap:2.4rem}
.qa>*,.cp-cols>*,.ov-grid>*{min-width:0}
.q h3{font-size:1.35rem;font-weight:900;margin-bottom:.8rem}
.q .lead{font-size:1.06rem;margin-bottom:1rem;max-width:46rem}
.reasons{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:1rem;margin:1.2rem 0}
.reason{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:1rem 1.1rem}
.reason h4{margin:0 0 .35rem;font-size:1rem;font-weight:600}
.reason p{font-size:.93rem;color:var(--ink-2);line-height:1.7}
.generic{font-size:.95rem;color:var(--ink-2);max-width:46rem}
.generic b{color:var(--ink);font-weight:600}
.tbl-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
table{border-collapse:collapse;width:100%;min-width:640px;font-size:.93rem}
th,td{text-align:left;padding:.7rem .9rem;border-bottom:1px solid var(--line);vertical-align:top}
th{font-weight:500;color:var(--ink-3);font-size:.8rem;letter-spacing:.06em}
tr:last-child td{border-bottom:0}
td.dyn{font-family:var(--f-display);font-weight:900;font-size:1.15rem;white-space:nowrap}
td .yrs{font-family:var(--f-mono);font-size:.8rem;font-weight:400;color:var(--ink-3);display:block;font-variant-numeric:tabular-nums}
.pill{display:inline-flex;align-items:center;font-size:.78rem;padding:.12rem .55rem;border-radius:99px;color:var(--c);background:color-mix(in srgb,var(--c) 13%,transparent);white-space:nowrap}
.chain{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin-top:1.1rem;font-size:.9rem;color:var(--ink-2)}
.chain .node{padding:.3rem .7rem;border-radius:6px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);color:var(--ink);background:color-mix(in srgb,var(--c) 9%,transparent)}
.chain .arr{color:var(--ink-3);font-size:.82rem}
.layers{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:.4rem}
.layer{padding:1rem 1.1rem;background:var(--surface);border-right:1px solid var(--line)}
.layer:last-child{border-right:0}
.layer .mono{display:block;margin-bottom:.2rem}
.layer h4{margin:0 0 .3rem;font-size:1.05rem;font-weight:600}
.layer p{font-size:.9rem;color:var(--ink-2);line-height:1.65}

.trees{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,30rem),1fr));gap:1.4rem;align-items:start}
.fam-tree{background:var(--surface);border:1px solid var(--line);border-top:4px solid var(--c);border-radius:4px 4px 10px 10px;padding:1.2rem 1.2rem 1.4rem;min-width:0}
.fam-tree header{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
.fam-tree h3{color:var(--c);font-weight:900;font-size:1.3rem}
.fam-note{font-size:.88rem;color:var(--ink-3);margin:.3rem 0 1rem}
.tree,.tree ul{list-style:none;margin:0;padding:0}
.tree ul{margin-left:.55rem;padding-left:1rem;border-left:1.5px solid color-mix(in srgb,var(--c) 40%,transparent)}
.tree li{position:relative;padding:.28rem 0}
.tree ul>li::before{content:"";position:absolute;left:-1rem;top:1.05rem;width:.75rem;border-top:1.5px solid color-mix(in srgb,var(--c) 40%,transparent)}
.tn{display:flex;flex-wrap:wrap;align-items:baseline;gap:.15rem .5rem}
.tt{font-weight:500}
.tree>li>.tn>.tt{font-weight:700}
.ts{flex-basis:100%;font-size:.84rem;color:var(--ink-3);line-height:1.55}
.tag{font-size:.7rem;padding:.02rem .45rem;border-radius:99px;letter-spacing:.03em;white-space:nowrap}
.tag.live{color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}
.tag.hist{color:var(--ink-2);background:color-mix(in srgb,var(--ink-3) 14%,transparent)}
.tag.dead{color:var(--ink-3);border:1px dashed var(--ink-3)}
.k-dead .tt{color:var(--ink-2)}
.altaic{margin-top:1.4rem;padding:1rem 1.2rem;border:1px dashed var(--ink-3);border-radius:10px;font-size:.93rem;color:var(--ink-2);max-width:52rem}
.altaic b{color:var(--ink)}

.chips{display:flex;flex-wrap:wrap;gap:.45rem}
.chip{display:inline-flex;align-items:center;gap:.4rem;padding:.35rem .8rem;border:1px solid var(--line);border-radius:99px;background:var(--surface);font-size:.88rem;color:var(--ink-2);transition:background .15s,border-color .15s,color .15s}
.chip:hover{border-color:var(--ink-3);color:var(--ink)}
.chip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.chip-era{font-family:var(--f-mono);font-size:.7rem;opacity:.65}
.map-chips[data-map="main"] .chip-era{display:none}
.sw{width:.6rem;height:.6rem;border-radius:2px;background:var(--c,var(--ink-3));flex:none}

.map-box{position:relative;margin-top:1.1rem;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--sea)}
.map-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
.mapsvg{display:block;width:100%;min-width:820px;height:auto}
.sea{fill:var(--sea)} .land{fill:var(--land);stroke:var(--land);stroke-width:.8;stroke-linejoin:round}
.water{fill:var(--sea);stroke:none} .fb-land{fill:var(--land)}
.grat{fill:none;stroke:var(--ink-3);stroke-opacity:.14;stroke-width:calc(.6px * var(--ik,1))}
.river{fill:none;stroke:var(--river);stroke-width:calc(1.1px * var(--ik,1));stroke-linecap:round}
.wall{fill:none;stroke:var(--wall);stroke-width:calc(1.6px * var(--ik,1));stroke-dasharray:calc(1px * var(--ik,1)) calc(3px * var(--ik,1));stroke-linecap:round}
.sea-lab{font:italic 400 11px var(--f-body);fill:var(--river);letter-spacing:.15em}
.rlab,.wall-lab{font:400 10.5px var(--f-body);fill:var(--ink-3)}
.reg-lab{font:500 12.5px var(--f-display);fill:var(--ink-3);letter-spacing:.25em;opacity:.8}
.ps{transform:scale(var(--ik,1))}
.pol{outline:none;cursor:help}
.pol>path{fill:color-mix(in srgb,var(--c) 14%,transparent);stroke:color-mix(in srgb,var(--c) 45%,transparent);stroke-width:calc(1px * var(--ik,1));transition:fill .15s}
.pol:hover>path,.pol:focus>path{fill:color-mix(in srgb,var(--c) 26%,transparent)}
.pol.ghost>path{fill:none;stroke:color-mix(in srgb,var(--c) 70%,transparent);stroke-dasharray:calc(5px * var(--ik,1)) calc(4px * var(--ik,1));stroke-width:calc(1.4px * var(--ik,1))}
.pol.ghost{cursor:default}
.poln{font:600 11.5px var(--f-display);fill:color-mix(in srgb,var(--c) 72%,var(--ink));letter-spacing:.05em;paint-order:stroke;stroke:var(--halo);stroke-width:3px;stroke-opacity:.7}
.pole{font:400 10px var(--f-mono);fill:color-mix(in srgb,var(--c) 60%,var(--ink-3));paint-order:stroke;stroke:var(--halo);stroke-width:2.5px;stroke-opacity:.6}
.rt{fill:none;stroke:var(--c);stroke-width:calc(2.6px * var(--ik,1));stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.rt.dash{stroke-dasharray:calc(7px * var(--ik,1)) calc(6px * var(--ik,1));stroke-width:calc(2.2px * var(--ik,1))}
.rt.k-flow{stroke-width:calc(2.6px * var(--ik,1));stroke-dasharray:calc(.5px * var(--ik,1)) calc(5.5px * var(--ik,1))}
.rt.k-desc{stroke:var(--ink-3);stroke-width:calc(1.3px * var(--ik,1));stroke-dasharray:calc(4px * var(--ik,1)) calc(3px * var(--ik,1))}
.dot{fill:var(--land);stroke:var(--c);stroke-width:2.2}
.bt{stroke:var(--battle);stroke-width:2.4;stroke-linecap:round;fill:none}
.hit{fill:transparent}
.pl{outline:none}
.pl[data-hz]{cursor:help}
.pl:focus .dot,.pl:hover .dot{stroke-width:3.2}
.pl:focus .bt,.pl:hover .bt{stroke-width:3.2}
.pn,.pnote{paint-order:stroke;stroke:var(--halo);stroke-width:3.5px;stroke-linejoin:round}
.pn{font:600 13px var(--f-body);fill:var(--ink)}
.pnote{font:400 11.5px var(--f-body);fill:var(--ink-2)}
.mapsvg:not([data-active="all"]) .ov-only{display:none}
.tip{position:absolute;z-index:3;max-width:min(20rem,calc(100% - 24px));background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:.6rem .75rem;font-size:.85rem;line-height:1.6;box-shadow:0 6px 24px rgba(0,0,0,.14);pointer-events:none}
.tip strong{display:block;font-family:var(--f-display);font-size:.95rem;font-weight:600;margin-bottom:.15rem}
.map-foot{display:flex;flex-wrap:wrap;gap:.4rem 1.1rem;justify-content:space-between;align-items:center;padding:.6rem .9rem;background:var(--surface);border-top:1px solid var(--line);font-size:.78rem;color:var(--ink-3)}
.legend{display:flex;flex-wrap:wrap;gap:.3rem 1rem}
.lg{display:inline-flex;align-items:center;gap:.4rem}
.lg-line{width:1.4rem;height:0;border-top:3px solid var(--c)}
.lg-area{width:1rem;height:.7rem;border-radius:3px;background:color-mix(in srgb,var(--c) 20%,transparent);border:1px solid color-mix(in srgb,var(--c) 50%,transparent)}
.lg-sym{width:12px;height:12px}
.lg-sym circle{fill:var(--land);stroke:var(--ink-2);stroke-width:1.6}
.lg-sym path{stroke:var(--battle);stroke-width:2;stroke-linecap:round}
.lg-dash .lg-line{border-top:2.5px dashed var(--ink-3)}
.lg-flow .lg-line{border-top:3px dotted var(--ink-2)}
.lg-desc .lg-line{border-top:1.5px dashed var(--ink-3)}
.map-panel{margin-top:1.4rem}
.cp-lede{font-size:1.02rem;max-width:50rem;margin-bottom:1.1rem}
.cp-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));gap:1rem 2.4rem;align-items:start}
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:.3rem 2rem}
.cp-cols .steps{grid-template-columns:1fr}
.steps li{display:grid;grid-template-columns:6.6rem minmax(0,1fr);gap:.8rem;padding:.6rem 0;border-top:1px solid var(--line);font-size:.93rem;line-height:1.65}
.yr{font-family:var(--f-mono);font-size:.78rem;color:var(--accent);padding-top:.15rem;font-variant-numeric:tabular-nums}
.ov-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:1.4rem 2.4rem;align-items:start}
.ov-list,.chains{list-style:none;margin:0;padding:0}
.ov-go,.chain-go{display:flex;align-items:center;gap:.6rem;width:100%;padding:.55rem 0;background:none;border:0;border-top:1px solid var(--line);text-align:left}
.ov-go:hover .ov-n,.chain-go:hover{color:var(--accent)}
.ov-n{flex:1;font-weight:500}
.ov-e{white-space:nowrap}
.chain-go{display:block;font-size:.9rem;line-height:1.6;color:var(--ink-2)}
.chain-go .ar{color:var(--accent);margin:0 .4rem}
.flows{display:grid;gap:.6rem}
.flow-card{padding:.7rem .9rem;border-radius:8px;background:color-mix(in srgb,var(--c) 8%,var(--surface));border:1px solid color-mix(in srgb,var(--c) 28%,transparent)}
.flow-card h4{font-size:.98rem;font-weight:600;color:color-mix(in srgb,var(--c) 70%,var(--ink));margin-bottom:.2rem}
.flow-card p{font-size:.88rem;color:var(--ink-2);line-height:1.65}

.tl-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:.8rem 0}
.tl{min-width:760px;padding:0 1rem}
.tl-row{display:grid;grid-template-columns:12rem minmax(0,1fr);align-items:center;min-height:1.75rem}
.tl-lab{font-size:.84rem;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:.6rem}
.tl-track{position:relative;height:1.75rem}
.tl-axis .tl-track{height:1.4rem}
.tick{position:absolute;top:0;transform:translateX(-50%);font-family:var(--f-mono);font-size:.7rem;color:var(--ink-3);white-space:nowrap;font-variant-numeric:tabular-nums}
.grid{position:absolute;top:0;bottom:0;border-left:1px solid var(--line)}
.bar{position:absolute;top:.45rem;height:.85rem;border-radius:3px;background:var(--c);min-width:4px}
.bar.faded{background:color-mix(in srgb,var(--c) 45%,transparent)}
.bar-txt{position:absolute;top:.28rem;font-family:var(--f-mono);font-size:.7rem;color:var(--ink-3);white-space:nowrap;font-variant-numeric:tabular-nums}

.filters{display:flex;flex-wrap:wrap;gap:.8rem;align-items:center;margin-bottom:1.4rem}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr));gap:1.2rem;align-items:start}
.pcard{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:1.2rem 1.25rem;display:flex;flex-direction:column;gap:.75rem;scroll-margin-top:1rem;min-width:0}
.pcard:target{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.pcard header{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem}
.pcard h3{font-size:1.45rem;font-weight:900}
.pcard .sub{display:block;margin-top:.15rem}
.fam-chip{font-size:.75rem;padding:.15rem .55rem;border-radius:99px;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);white-space:nowrap}
.meta{display:grid;gap:.15rem;margin:0;font-size:.85rem}
.meta div{display:grid;grid-template-columns:3.6rem minmax(0,1fr);gap:.4rem}
.meta dt{color:var(--ink-3)} .meta dd{margin:0;color:var(--ink-2)}
.pcard p{font-size:.94rem;line-height:1.8}
.pcard footer{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;padding-top:.7rem;border-top:1px solid var(--line);font-size:.85rem}
.pcard footer a{text-decoration:none}
.pcard footer a::before{content:"↗ ";color:var(--ink-3)}
.to-map{margin-left:auto;background:none;border:1px solid var(--line);border-radius:99px;padding:.2rem .7rem;font-size:.82rem;color:var(--ink-2)}
.to-map:hover{border-color:var(--accent);color:var(--accent)}

.search{flex:1 1 16rem;max-width:22rem;padding:.5rem .8rem;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:.92rem}
.gloss{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,26rem),1fr));gap:0 2.2rem;margin:0}
.g-item{padding:.85rem 0;border-top:1px solid var(--line);min-width:0}
.g-item dt{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .6rem;margin-bottom:.25rem}
.g-item dt>.zh,.g-item dt>.en{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .6rem}
.g-t{font-family:var(--f-display);font-weight:900;font-size:1.05rem}
.g-o{font-size:.75rem}
.g-c{margin-left:auto;font-size:.72rem;color:var(--ink-3);border:1px solid var(--line);border-radius:4px;padding:0 .35rem}
.g-item dd{margin:0;font-size:.9rem;color:var(--ink-2);line-height:1.7}
.empty{color:var(--ink-3);font-size:.9rem;padding:1rem 0}
footer.page{padding-block:2rem 3rem;font-size:.85rem;color:var(--ink-3)}
@media (max-width:640px){
  .hero{grid-template-columns:1fr}
  .rune{text-align:left}.rune .cap{margin-left:0}
  .steps li{grid-template-columns:5.4rem minmax(0,1fr)}
  .layer{border-right:0;border-bottom:1px solid var(--line)}
  .lang{margin-left:0}
}
`;
