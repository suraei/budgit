// Brote (R-114): the pixel-art pet of the AbovePrompt band. A Claude Code surface module, drawn on terminal and desktop.
// One 34 x 28 art-pixel grid (1 art px = half a cell: 34 columns x 14 rows), 7 states from the weekly projection,
// 10 fps. The sprite section below is the source of truth the art audit measures: `node tools/brote/audit-sprites.mjs
// plugin/hooks/brote-client.js`. No DOM, no network, no files: it draws from its props and its own pointer.
/* sprites:begin */
/* ======================= sprite parts (body coords: 18 wide, row 0 = top of head) ======================= */
/* a soft mochi: wider than tall, flat base, one light outline, big low eyes */
const BODY = [
  "......oooooo......",
  "....oohhhbbboo....",
  "...ohhwwhbbbbbo...",
  "..ohhwwhbbbbbbbo..",
  ".ohhhhbbbbbbbbbBo.",
  ".ohhbbbbbbbbbbbBo.",
  "ohhbbbbbbbbbbbbbBo",
  "ohbbbbbbbbbbbbbbBo",
  "obbbbbbbbbbbbbbbBo",
  "obbbbbbbbbbbbbbbBo",
  "obbbbbbbbbbbbbbBBo",
  "oBbbbbbbbbbbbbbBBo",
  ".oBBbbbbbbbbbBBBo.",
  "..ooBBBBBBBBBBoo..",
  "....oooooooooo....",
];
const FEET = {
  stand:".....oo....oo.....", walkA:"....oo.....oo.....", walkB:".....oo.....oo....",
  kickA:"...oo........oo...", kickB:"......oo..oo......",
};
const px = (rows, top) => { const o=[]; rows.forEach((r,i)=>[...r].forEach((ch,c)=>{ if(ch!=='.') o.push([top+i,c,ch]) })); return o };
const LEAF = {
  up:   px(["..........ll......", ".....ll..lLl......", "......lLsl........", "........s........."], -4),
  up2:  px(["...........ll.....", "....ll....lLl.....", ".....lLLsl........", "........s........."], -4),
  perk: px(["....ll.....ll.....", "....lLl..lLl......", "......lLsl........", "........s........."], -4),
  droop:px(["........s.........", ".....lLLsLLl......", "....l...s...l....."], -3),
  wilt: px(["........sl........", "........s.lL......", "........s...l....."], -3),
};
const shift = l => l.concat(l.map(([r,c,k])=>[r,c+8,k]));      // same eye twice, sparkle on the same side
const sym   = l => l.concat(l.map(([r,c,k])=>[r,17-c,k]));     // mirrored shapes: ^ ^, > <, hearts
const EYES = {
  open:  shift([[8,4,'E'],[8,5,'e'],[9,4,'e'],[9,5,'e'],[10,4,'e'],[10,5,'e']]),
  blink: shift([[10,4,'e'],[10,5,'e']]),
  happy: sym([[9,3,'e'],[8,4,'e'],[8,5,'e'],[9,6,'e']]),
  sleep: sym([[9,3,'e'],[10,4,'e'],[10,5,'e'],[9,6,'e']]),
  half:  shift([[9,4,'e'],[9,5,'e'],[10,4,'E'],[10,5,'e']]),
  spent: sym([[8,4,'e'],[9,5,'e'],[10,4,'e']]),
  wide:  shift([[7,4,'E'],[7,5,'e'],[8,4,'e'],[8,5,'e'],[9,4,'e'],[9,5,'e'],[10,4,'e'],[10,5,'e']]),
  teary: shift([[8,4,'E'],[8,5,'e'],[9,4,'e'],[9,5,'e'],[10,4,'T'],[10,5,'T']]),
  heart: sym([[8,3,'C'],[8,5,'C'],[9,3,'C'],[9,4,'C'],[9,5,'C'],[10,4,'C']]),
  star:  sym([[8,4,'y'],[9,3,'y'],[9,4,'W'],[9,5,'y'],[10,4,'y']]),
  ring:  sym([[8,3,'e'],[8,4,'e'],[8,5,'e'],[9,3,'e'],[9,5,'e'],[10,3,'e'],[10,4,'e'],[10,5,'e']]),
};
const MOUTH = {
  smile:[[10,7,'m'],[11,8,'m'],[11,9,'m'],[10,10,'m']],
  open:[[10,7,'m'],[10,8,'m'],[10,9,'m'],[10,10,'m'],[11,7,'m'],[11,8,'t'],[11,9,'t'],[11,10,'m'],[12,8,'m'],[12,9,'m']],
  o:[[10,8,'m'],[10,9,'m'],[11,8,'m'],[11,9,'m']],
  neutral:[[11,8,'m'],[11,9,'m']],
  small:[[11,8,'m'],[11,9,'m']],
  cat:[[10,7,'m'],[11,8,'m'],[10,9,'m'],[11,10,'m'],[10,11,'m']],
  yawn:[[10,8,'m'],[10,9,'m'],[11,7,'m'],[11,8,'t'],[11,9,'t'],[11,10,'m'],[12,7,'m'],[12,8,'t'],[12,9,'t'],[12,10,'m'],[13,8,'m'],[13,9,'m']],
  frown:[[11,7,'m'],[10,8,'m'],[10,9,'m'],[11,10,'m']],
  wavy:[[11,7,'m'],[10,8,'m'],[11,9,'m'],[10,10,'m']],
  pout:[[10,8,'m'],[11,9,'m'],[12,8,'m']],
  none:[],
};
const CHEEKS = {
  c: sym([[11,2,'c'],[11,3,'C'],[11,4,'c']]),
  C: sym([[10,2,'c'],[11,2,'C'],[11,3,'C'],[11,4,'C'],[12,3,'c']]),
};
const ARM = {   // tiny nubs, only when he does something
  none:[],
  side:[[9,18,'o'],[10,18,'b'],[10,19,'o'],[11,18,'o']],
  up:  [[5,19,'o'],[6,18,'o'],[6,19,'b'],[6,20,'o'],[7,18,'b'],[7,19,'o'],[8,18,'o']],
  up2: [[7,19,'o'],[7,20,'o'],[8,18,'b'],[8,19,'b'],[8,20,'o'],[9,18,'o'],[9,19,'o']],
  point:[[8,18,'o'],[8,19,'o'],[8,20,'o'],[9,18,'b'],[9,19,'b'],[9,20,'b'],[9,21,'o'],[10,18,'o'],[10,19,'o'],[10,20,'o']],  // points at the notebook
  flex: [[5,20,'o'],[5,21,'o'],[6,19,'o'],[6,20,'b'],[6,21,'b'],[6,22,'o'],[7,19,'o'],[7,20,'b'],[7,21,'o'],[8,18,'o'],[8,19,'b'],[8,20,'b'],[8,21,'o'],[9,18,'o'],[9,19,'b'],[9,20,'o'],[10,18,'o'],[10,19,'o']],   // a flexed arm: fist up, bulge at the elbow
  flex2:[[4,20,'o'],[4,21,'o'],[5,19,'o'],[5,20,'b'],[5,21,'b'],[5,22,'o'],[6,19,'o'],[6,20,'b'],[6,21,'o'],[7,18,'o'],[7,19,'b'],[7,20,'b'],[7,21,'o'],[8,18,'o'],[8,19,'b'],[8,20,'b'],[8,21,'o'],[9,18,'o'],[9,19,'o'],[9,20,'o']],
};
const mirror = l => l.map(([r,c,k])=>[r,17-c,k]);
const THERMO = [...[10,11,12,13,14,15,16,17].map(c=>[11,c,'W']), [10,16,'g'],[10,17,'g'],[12,16,'g'],[12,17,'g'],
                [11,18,'r'],[11,19,'r'],[10,18,'R'],[10,19,'r'],[12,18,'R'],[12,19,'R']];
const ICE = [[-1,11,'T'],[-1,12,'T'],[-1,13,'T'],[-1,14,'T'],[0,10,'T'],[0,11,'W'],[0,12,'j'],[0,13,'j'],[0,14,'j'],[0,15,'T'],
             [1,10,'T'],[1,11,'j'],[1,12,'j'],[1,13,'j'],[1,14,'j'],[1,15,'T'],[2,11,'T'],[2,12,'T'],[2,13,'T'],[2,14,'T']];
const FLOWERS = [[-6,11,'p'],[-5,10,'p'],[-5,12,'p'],[-4,11,'p'],[-5,11,'y'],[1,4,'p'],[2,3,'p'],[2,5,'p'],[3,4,'p'],[2,4,'y']];
const CAP = px([
  "..........nn......",
  ".......nnnNnn.....",
  "......nNnnnnnnn...",
  ".....nnnnNnnnnnnWW",
  "...WWWWWWWWWWWW.WW",
], -3);
const BUBBLE = [
  [[11,11,'j']],
  [[11,11,'j'],[11,12,'W'],[12,11,'T'],[12,12,'j']],
  [[10,12,'T'],[11,11,'T'],[11,12,'W'],[11,13,'T'],[12,11,'T'],[12,12,'j'],[12,13,'T'],[13,12,'T']],
  [[10,12,'T'],[10,13,'T'],[11,11,'T'],[11,12,'W'],[11,13,'j'],[11,14,'T'],[12,11,'T'],[12,12,'j'],[12,13,'j'],[12,14,'T'],[13,12,'T'],[13,13,'T']],
];
const SPR = {
  spark:[".y.","yWy",".y."], dot:["y"], twink:["W"], note:["..o","..o","ooo","oo."], Z:["ZZZ",".Z.","ZZZ"], z:["ZZ","ZZ"],
  heart:[".C.C.","CCCCC","CCCCC",".CCC.","..C.."], puff:[".PP.","PPPP",".PP."], sweat:[".T.","TjT",".T."],
  moon:[".yy","yy.","yy.",".yy"], book:["oooo","oWWo","ogWo","oWgo","oWWo","oooo"], bang:["e","e",".","e"], fallen:[".lL","lL."], dotE:["o"], star:[".y.","yyy",".y."], drip:["T","T"],
};
/* palettes: soft pastel outline, never grey-brown; tired states only fade the colour */
const COMMON = {e:'#4b3a57',E:'#ffffff',G:'#b7a8e0',m:'#4b3a57',t:'#f29bb0',c:'#f8bccb',C:'#f292ab',W:'#fffaf2',g:'#c9c1d1',
  p:'#f7a8c0',y:'#f5d683',r:'#ec7f94',R:'#c95c74',j:'#e3f0fb',T:'#9cc4e6',n:'#8e9ee0',N:'#6b79bd',Z:'#8e9ee0',P:'#ddd5e6'};
const BODIES = {
  radiante:{o:'#8f74d4',B:'#cbb6f3',b:'#e9ddff',h:'#f6f0ff',w:'#ffffff',l:'#a7dc95',L:'#74b765',s:'#74b765'},
  contento:{o:'#9d8bcc',B:'#c6b6ea',b:'#e0d6f5',h:'#f2edfc',w:'#fdfbff',l:'#b0d6a6',L:'#86b57c',s:'#86b57c'},
  justo:   {o:'#8f92cf',B:'#c0c3ec',b:'#dcdef7',h:'#eff0fc',w:'#fbfbff',l:'#b6d3a0',L:'#89ad77',s:'#89ad77'},
  cansado: {o:'#a493c4',B:'#cfc3e6',b:'#e6dff3',h:'#f3effa',w:'#fbf9fe',l:'#cfd6a0',L:'#a5ad70',s:'#a5ad70'},
  agotado: {o:'#a89cbb',B:'#d3cbe0',b:'#e8e3ef',h:'#f4f1f8',w:'#fcfbfd',l:'#e8d39a',L:'#c6a96a',s:'#b9a477'},
  enfermo: {o:'#86a87c',B:'#c0d8b3',b:'#ddecd3',h:'#eff7ea',w:'#f9fcf7',l:'#e6b794',L:'#c28c69',s:'#b88a6b',e:'#4b5545',m:'#4b5545',G:'#b9d4ae',C:'#f07f97'},
  dormido: {o:'#7f89c8',B:'#b6bfea',b:'#d4dbf7',h:'#eaeefc',w:'#f8f9ff',l:'#9cc2a6',L:'#6f9a7c',s:'#6f9a7c',c:'#d6c4f0',C:'#c9b3ec'},
};
const PALS = Object.fromEntries(Object.entries(BODIES).map(([k,v])=>[k,{...COMMON,...v}]));
const ORDER = ['radiante','contento','justo','cansado','agotado','enfermo','dormido'];
const SHADOW = 'rgba(90,70,120,.14)', SHADOW2 = 'rgba(90,70,120,.06)';
function mix(a,b,k){ const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),ch=(x,s)=>(x>>s)&255;
  return '#'+[16,8,0].map(s=>Math.round(ch(A,s)+(ch(B,s)-ch(A,s))*k).toString(16).padStart(2,'0')).join('') }

/* ======================= special days: the look is a pure function of the local date ======================= */
/* digits and three free letters, so the new colours never meet a key of the parts above or of personality.js (a test checks it) */
const COSPAL = {'1':'#3d2a20','2':'#80604b','3':'#484b6d','4':'#7c80a8','5':'#d9534f','6':'#7fcfc0','7':'#f4c430','8':'#3d63b8','9':'#2e2a3a',
  'O':'#24140c','i':'#3b2416','M':'#6a4529','0':'#a63a3a',
  'J':'#ffffff','V':'#b3a5d8','Y':'#2f6b3a',
  'k':'#f7e7ce','x':'#c9962e','S':'#1c2541'};   // the 2027 hat: k champagne, x deep gold, S midnight (the only letters no palette, NEWPAL or art uses)   // Y: the dark green edge of the sprout where it crosses the cap. J: the cap's white fur, V: its shade (the cream W is the colour of the background, so it would vanish)
for (const k in PALS) Object.assign(PALS[k], COSPAL);
const p2 = n => (n < 10 ? '0' : '') + n;
/* date -> look: 'mens' (19 Nov: moustache and a small hat), 'party' (29 Mar: moustache and a party hat), 'flag' (25 Nov: flag and dark curly hair) or null;
   anything that is not a real date gives null. The date is the user's local one (the caller passes the local year, month and day). */
function hatOn(y, m, d){   // the 2027 party hat, 27 Dec 2026 to 6 Jan 2027, both days included; the caller passes the local date
  if (![y, m, d].every(Number.isInteger)) return false;
  return (y === 2026 && m === 12 && d >= 27 && d <= 31) || (y === 2027 && m === 1 && d >= 1 && d <= 6);
}
function costumeFor(y, m, d){
  if (![y, m, d].every(Number.isInteger) || y < 1900 || y > 2999 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
  if (hatOn(y, m, d)) return 'ny';   // wins over the December Santa cap on 27-31 Dec
  const k = p2(m) + '-' + p2(d);
  return k === '11-19' ? 'mens' : k === '03-29' ? 'party' : k === '11-25' ? 'flag' : m === 12 ? 'xmas' : null;   // 'xmas': a Santa cap on every day of December
}
/* the settings text "YYYY-MM-DD" (a day to preview) -> a clean list of dates (anything else is dropped) */
function parseDays(s){ return String(s || '').split(/[\s,;]+/).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(0, 64) }
/* the hats and the hair come with every mood */
function lookFor(look, state){ return look || null }

const STACHE = px([
  "..1............1..",
  "..11..222222..11..",
  "...111111111111...",
  ".....111..111.....",
], 10);
const BOWLER = px([
  "......333333......",
  ".....33433333.....",
  ".....55555555.....",
  "..33333333333333..",
  "...999999999999...",
], -3);
function cone(fill){      // a party hat on the head: rows -5..1, 2 wide at the tip and 10 at the base
  const w = [2,4,4,6,6,8,10], out = [];
  w.forEach((n, i) => { const c0 = 9 - n / 2; for (let j = 0; j < n; j++) out.push([-5 + i, c0 + j, fill(i, j, n)]) });
  return out;
}
const PARTY = {
  plain: cone((i, j, n) => (j + 2 * i) % 5 === 1 ? 'p' : '6'),
  ve:    cone((i, j, n) => i < 2 ? '7' : i < 5 ? ((i === 3 && j === 2) || (i === 4 && (j === 1 || j === 4)) || (i === 2 && j === 1) ? 'W' : '8') : '5'),
};
/* the afro: a cloud of curls wider than the head. Each curl is a small ring (dark edge, brown inside, one light glint); the ones drawn
   later overlap the earlier ones, so the ringlets show and the rim is scalloped. The head sits in front of it; a fringe of curls lies over the forehead. */
function curls(discs, rings, dirs, clip){
  const cell = new Map(), key = (r, c) => r + ',' + c, has = (r, c) => cell.has(key(r, c));
  discs.forEach(([cr, cc, rad]) => { for (let r = Math.floor(cr - rad) - 1; r <= Math.ceil(cr + rad) + 1; r++) for (let c = Math.floor(cc - rad) - 1; c <= Math.ceil(cc + rad) + 1; c++)
    if (Math.hypot(r - cr, c - cc) <= rad && (!clip || clip(r, c))) cell.set(key(r, c), 'i') });
  const rim = [...cell.keys()].filter(k => { const [r, c] = k.split(',').map(Number); return dirs.some(([dr, dc]) => !has(r + dr, c + dc)) });
  rim.forEach(k => cell.set(k, 'O'));
  rings.forEach(([cr, cc, rad]) => {                  // a curl: a small ring with a glint, drawn over the fill
    for (let r = Math.floor(cr - rad) - 1; r <= Math.ceil(cr + rad) + 1; r++) for (let c = Math.floor(cc - rad) - 1; c <= Math.ceil(cc + rad) + 1; c++) {
      const d = Math.hypot(r - cr, c - cc); if (d <= rad && d > rad - 0.9 && cell.get(key(r, c)) === 'i') cell.set(key(r, c), 'O') }
    const gr = Math.round(cr - rad * 0.45), gc = Math.round(cc - rad * 0.45);
    [[gr, gc], [gr, gc + 1], [gr + 1, gc]].forEach(([r, c], n) => { if ((n === 0 || has(r, c)) && cell.get(key(r, c)) === 'i') cell.set(key(r, c), 'M') });
  });
  const lit = [...cell].filter(([k, v]) => { const [r, c] = k.split(',').map(Number); return v === 'i' && cell.get(key(r - 1, c)) === 'O' && !has(r - 2, c) });   // the light falls on the top of each curl: a lit band just under its rim
  lit.forEach(([k]) => cell.set(k, 'M'));
  return [...cell].map(([k, v]) => { const [r, c] = k.split(',').map(Number); return [r, c, v] });
}
const sym2 = l => l.concat(l.map(([r, c, d]) => [r, 17 - c, d]));
const AFRO_BACK = curls(sym2([[8.5,-0.4,2.5],[5.5,-0.8,2.6],[2.5,-0.8,2.6],[-0.5,0.2,2.9],[-3.2,2.6,3.0],[-4.4,5.8,3.0],[-1.5,8.5,3.2],[1.5,1.6,2.6]]).concat([[-4.6,8.5,3.0]]),
  sym2([[-3.6,3.6,2.2],[-0.6,5.4,2.0],[3.2,-0.6,1.8]]), [[-1,0],[1,0],[0,-1],[0,1]]);
const AFRO_FRONT = curls(sym2([[1.4,2.8,2.4],[0.4,5.8,2.4]]).concat([[0.9,8.5,2.4]]), sym2([[1.6,2.4,1.7],[0.8,6.2,1.7]]), [[1,0],[0,-1],[0,1]], (r, c) => r >= 0 && r <= 3 && c >= 1 && c <= 16);
const FLAG = [[-6,1,'g'],[-5,1,'g'],[-4,1,'g'],[-3,1,'g'],[-2,1,'g'],[-6,0,'8'],[-5,0,'8'],[-4,0,'8'],[-6,-1,'W'],[-5,-1,'W'],[-4,-1,'W'],[-6,-2,'5'],[-5,-2,'5'],[-4,-2,'5']];
const NO_MOUTH = {none:1};                                                 // under the handlebar the mouth is the small dash in its notch
MOUTH.low = [[13,8,'m'],[13,9,'m']];            // the notch of the handlebar
/* a Santa cap pulled over the crown and leaning to the right: the red covers head rows 0..4 (no head colour above the fur), a two-row white fur band on
   head rows 5-6 (two rows above the eyes; J white, V shade: the cream W is the background), and a cone that rises six rows from the right of the crown,
   narrows to a tip, bends over and droops down the right side to a solid 5x5 pompom (white, V shade only low down, no outline). The left of the crown
   stays free: the sprout grows out of the cap there (compose draws it over the cap, with one stem cell on the cap's top edge and a dark green edge on
   the red beside it). Light falls from the top left: red edges facing right or down are the dark red, the others stay red.
   Rows -6..6. The drooping end and the pompom are the last cells of the list (index XMAS_N on): they swing 1 px (see tailSwing). */
/* THREE SHAPES of the cap (one is chosen; XMAS_VARIANT sets it). Each lists its red per row as [from, to, kind] (kind '#' still, 'T' still and also in the
   swinging end, 't' only in the swinging end: a 'T' row at the join keeps the cap whole when the end swings down), and its pompom. All keep the fur band
   low on the forehead (head rows 5-6), the sprout free on the left and a solid pompom clear of the band and of the cone. 'sleep' is the [row, col] the end
   hangs lower while he sleeps (the band is never touched). */
const XMAS_VARIANT = 'A';
const XMAS_SHAPES = {
  A: {   // classic: a rounded crown that tapers evenly (1 px steps) and flops right; the pompom hangs just below the tip
    rows: {'-6':[[14,17,'#']], '-5':[[13,18,'#']], '-4':[[12,17,'#'],[18,19,'T']], '-3':[[11,15,'#'],[18,19,'T']], '-2':[[10,15,'#']], '-1':[[9,15,'#']],
      '0':[[6,15,'#']], '1':[[4,15,'#']], '2':[[3,15,'#']], '3':[[2,15,'#']], '4':[[1,16,'#']]},
    pom: {top:-2, left:17, art:[".PPP.", "PJJJV", "PJJJV", "PJJVV", ".VVV."]}, sleep:[1,0]},
  B: {   // tall floppy: taller, the tip folds over and hangs down the right side; the pompom at band height, a free row between
    rows: {'-7':[[15,18,'#']], '-6':[[14,19,'#']], '-5':[[13,18,'#'],[19,20,'T']], '-4':[[12,17,'#'],[19,20,'T']], '-3':[[11,17,'#'],[19,20,'t']], '-2':[[10,16,'#'],[19,20,'t']],
      '-1':[[9,15,'#'],[19,20,'t']], '0':[[6,15,'#']], '1':[[4,15,'#']], '2':[[3,15,'#']], '3':[[2,15,'#']], '4':[[1,16,'#']]},
    pom: {top:0, left:18, art:[".PP.", "PJJV", "PJVV", ".VV."]}, sleep:[0,0]},
  C: {   // short slouch: lower and wider, the tip slouches back to the right, a bigger pompom
    rows: {'-4':[[12,16,'#'],[17,18,'T']], '-3':[[11,14,'#']], '-2':[[10,14,'#']], '-1':[[9,14,'#']],
      '0':[[6,14,'#']], '1':[[4,14,'#']], '2':[[3,14,'#']], '3':[[2,15,'#']], '4':[[1,16,'#']]},
    pom: {top:-3, left:16, art:[".PPPP.", "PJJJJV", "PJJJJV", "PJJJVV", "PJVVVV", ".VVVV."]}, sleep:[0,0]},
};
/* the red cells get the dark edge where the right or the cell below is not cap (the light falls from the top left); the white fur band is two rows of 18 */
function santa(sh){
  const rowOf = r => (sh.rows[r] || []);
  const ranged = (r, c) => rowOf(r).some(([a, b]) => c >= a && c <= b);
  const pomAt = (r, c) => { const v = r - sh.pom.top, w = c - sh.pom.left; return v >= 0 && v < sh.pom.art.length && w >= 0 && w < sh.pom.art[v].length && sh.pom.art[v][w] !== '.' };
  const has = (r, c) => r >= 5 && r <= 6 ? c >= 0 && c <= 17 : ranged(r, c) || pomAt(r, c);
  const tone = (r, c) => !has(r, c + 1) || !has(r + 1, c) ? '0' : '5';
  const stat = [], tl = [];
  for (let r = -8; r <= 4; r++) for (const [a, b, kind] of rowOf(r)) for (let c = a; c <= b; c++) {
    const cell = [r, c, tone(r, c)];
    if (kind !== 't') stat.push(cell);
    if (kind !== '#') tl.push(cell);
  }
  const band = px([
    "VJJJJJJJJJJJJJJJJV",
    "VJJVJJJVJJJVJJVJJV",
  ], 5);
  /* a solid ball: white body, the shade only on its lower right (the side that faces the cream), nothing on the top row */
  const pom = px(sh.pom.art, sh.pom.top).map(([r, c, k]) => [r, c + sh.pom.left, k]);
  return [stat.concat(band), tl.concat(pom)];
}
const XMAS_SLEEP = XMAS_SHAPES[XMAS_VARIANT].sleep;
const XMAS_BOTH = santa(XMAS_SHAPES[XMAS_VARIANT]), XMAS_N = XMAS_BOTH[0].length, XMAS = XMAS_BOTH[0].concat(XMAS_BOTH[1]);
/* the tail and the pompom trail the body by a frame or two when he hops or stretches (the body rose: they hang 1 px lower; it fell: 1 px higher), and
   sway 1 px, a few frames, now and then when he idles. [rows, cols] to add to the tail cells; the pet keeps the body height of its last ticks. */
const TAIL_IDLE = [[0,0],[0,-1],[1,-1],[1,0],[0,0],[0,0],[0,0],[0,0]];
function tailSwing(p, S){
  const lift = -S.dy + (S.stretch === 1 ? 1 : 0) - (S.stretch === -1 ? 1 : 0), t = p.t, h = p.lifts || (p.lifts = {});
  for (const k in h) if (k > t || k < t - 3) delete h[k];
  h[t] = lift;
  const d = (a, b) => a === undefined || b === undefined ? 0 : Math.sign(a - b);
  const m = d(h[t], h[t - 1]) || d(h[t - 1], h[t - 2]);
  if (m) return [m, 0];
  const ph = t % 96; return ph < 8 ? TAIL_IDLE[ph] : [0, 0];
}
/* the 2027 hat, "B · Confeti": gold digits 2 0 2 7 (3x5, k the champagne highlight, x the deep-gold foot), a midnight band under them with a gold rim, a four-point star
   between the 0 and the 2 and confetti round the head (cols -4..20, rows -7..2). Two phases, picked like the party hat by (t/300)%2: the star's centre turns white and
   the red and teal confetti swap, a slow twinkle. The sprout stays visible: the look has the sprout flag. */
const nyRun = (r, c, s) => [...s].map((k, i) => [r, c + i, k]).filter(x => x[2] !== '.');
const nyDigit = (c, rows) => [].concat(...rows.map((s, i) => nyRun(-6 + i, c, s)));
const NY_BASE = [].concat(
  nyDigit(-2, ['k77', '..7', '..7', '777', '7..', '7..', 'xxx']), nyDigit(2, ['k77', '7.7', '7.7', '7.7', '7.7', '7.7', 'xxx']),
  nyDigit(12, ['k77', '..7', '..7', '777', '7..', '7..', 'xxx']), nyDigit(16, ['k77', '..7', '..7', '.7.', '.7.', '.7.', '.x.']),
  nyRun(1, -2, 'SkSSSSS'), nyRun(1, 12, 'SkSSSSS'), nyRun(2, -1, 'xxxxx'), nyRun(2, 13, 'xxxxx'),
  [[-7, 8, '7'], [-6, 7, '7'], [-6, 9, '7'], [-5, 8, '7'], [0, -4, 'T'], [1, -3, 'T'], [-7, 13, 'T'], [1, 20, 'T'], [2, 19, 'T']]);
const NY_CONF = [[-7, -4, '6'], [-6, -3, '6'], [-3, -4, '5'], [-7, 3, '5'], [-7, 19, '5'], [-6, 20, '5'], [-3, 20, '6']];
const nyPhase = ph => NY_BASE.concat([[-6, 8, ph ? 'J' : 'k']], NY_CONF.map(([r, c, k]) => [r, c, ph ? (k === '5' ? '6' : '5') : k]));
const NYHATS = [nyPhase(0), nyPhase(1)];
const LOOKS = {mens:{head:1, stache:1}, party:{head:1, stache:1}, flag:{head:1, hair:1}, xmas:{head:1, sprout:1}, ny:{head:1, sprout:1}};

/* ======================= compose one frame ======================= */
const W=34, H=28, OX=8, OY=10;
const offOf=(S,r)=>S.stretch===1?(r<=11?-1:0):S.stretch===-1?(r<=4?1:0):0;
/* where the body is this frame. With a hat or hair on, the head gear (top row -7, one more when he stretches; hair 3 px wider each side) never leaves the
   picture: a high hop is a little lower and a slide to the edge a little shorter than without it. */
function origin(S){ const L=S.costume&&LOOKS[S.costume]; if(!(L&&L.head)) return {ox:OX+S.dx, oy:OY+S.dy+(S.sit?1:0)};
  return {ox:OX+(L.hair?Math.min(5,Math.max(-4,S.dx)):L.sprout?(S.costume==='ny'?Math.max(-4,Math.min(4,S.dx)):Math.min(4,S.dx)):S.dx), oy:OY+Math.max(S.dy,-(OY-7-(S.stretch===1?1:0)))+(S.sit?1:0)} }
/* a part is drawn as ONE piece: the stretch and squash of the head shift every cell of it by the offset of its top row, never row by row */
function placePart(S, list){ const {ox,oy}=origin(S); let top=99; for(const c of list) if(c[0]<top) top=c[0]; const o=offOf(S,top); return list.map(([r,c,k])=>[oy+r+o, ox+c, k]) }
/* the costume pieces of a frame, already placed: [{id, layer, cells:[[y,x,k]...]}] (compose draws them; the tests measure them).
   The same function serves every pose, the PC included: only the sleeping cap takes the hat's place. */
function costumePartsRaw(S){
  const L=S.costume&&LOOKS[S.costume]; if(!L) return [];
  const out=[], add=(id,layer,list)=>out.push({id,layer,cells:placePart(S,list)});
  if(S.costume==='mens'){ if(!S.cap) add('hat','hat',BOWLER) }
  else if(S.costume==='party'){ if(!S.cap) add('hat','hat',PARTY[S.party||((((S.t||0)/300)|0)%2?'ve':'plain')]) }
  else if(S.costume==='xmas'){ const tr=S.tr|0, tc=S.tc|0; add('hat','hat',tr||tc?XMAS.map(([r,c,k],i)=>i<XMAS_N?[r,c,k]:[r+tr,c+tc,k]):XMAS) }   // the same Santa cap asleep (the end hangs lower), never the nightcap
  else if(S.costume==='ny'){ if(!S.cap) add('hat','hat',NYHATS[(((S.t||0)/300)|0)%2]) }
  else if(S.costume==='flag'){ add('afro','back',AFRO_BACK); if(!S.cap){ add('fringe','hat',AFRO_FRONT); add('flag','hat',FLAG) } }   // under the sleeping cap only the hair behind the head shows: no fringe and no flag through the cap
  if(L.stache) add('stache','face',STACHE);
  return out;
}
/* the placed pieces depend only on these fields, so the same look and pose is placed once (the result is read, never changed) */
const PARTS_CACHE = new Map();
function costumeParts(S){
  if(!(S.costume&&LOOKS[S.costume])) return [];
  const key=[S.costume,S.cap?1:0,S.party||((((S.t||0)/300)|0)%2),S.stretch,S.sit?1:0,S.dx,S.dy,S.tr|0,S.tc|0].join();
  let v=PARTS_CACHE.get(key);
  if(!v){ if(PARTS_CACHE.size>400) PARTS_CACHE.clear(); v=costumePartsRaw(S); PARTS_CACHE.set(key,v) }
  return v;
}
function compose(S, P){
  const g=Array.from({length:H},()=>Array(W).fill(null));
  const put=(y,x,c)=>{ if(c&&y>=0&&y<H&&x>=0&&x<W) g[y][x]=c };
  const L=S.costume&&LOOKS[S.costume], {ox,oy}=origin(S);
  const at=(r,c,k)=>put(oy+r+offOf(S,r), ox+c, P[k]);
  /* with a costume on, a face part is drawn as ONE piece (the moustache sits on it); on a normal day it is drawn row by row, exactly as before the costumes */
  const whole=list=>L?placePart(S,list).forEach(([y,x,k])=>put(y,x,P[k])):list.forEach(([r,c,k])=>at(r,c,k));
  const parts=costumeParts(S), layer=n=>parts.filter(p=>p.layer===n).forEach(p=>p.cells.forEach(([y,x,k])=>put(y,x,P[k])));
  // ground: shadow and fallen leaf stay put while he hops
  const lift=Math.max(0,OY-oy+(S.sit?1:0)), half=Math.max(4,8-Math.round(lift*1.2)), gy=OY+16;
  for(let c=9-half;c<9+half;c++) put(gy, OX+c, (c===9-half||c===8+half)?SHADOW2:SHADOW);
  if(S.fallen) SPR.fallen.forEach((row,i)=>[...row].forEach((ch,j)=>{ if(ch!=='.') put(OY+14+i, OX+21+j, P[ch]) }));
  layer('back');
  BODY.forEach((row,r)=>{ if(S.stretch===-1&&r===5) return; [...row].forEach((ch,c)=>{ if(ch!=='.') at(r,c,ch) }) });
  if(S.stretch===1) [...BODY[11]].forEach((ch,c)=>{ if(ch!=='.') put(oy+11,ox+c,P[ch]) });
  if(!S.sit) [...FEET[S.feet]].forEach((ch,c)=>{ if(ch!=='.') put(oy+15,ox+c,P[ch]) });
  ARM[S.armR].forEach(([r,c,k])=>at(r,c,k));
  mirror(ARM[S.armL]).forEach(([r,c,k])=>at(r,c,k));
  layer('hat');
  if(S.cap&&S.costume!=='xmas') CAP.forEach(([r,c,k])=>at(r,c,k));
  else { const up=L&&L.head&&!L.sprout?3:0;
    if(L&&L.sprout){   // where the sprout crosses the red cap, a one-pixel dark green edge on its outer side keeps it apart from the red
      const sp=LEAF[S.leaf].concat([[0,8,'s']]), own=new Set(sp.map(([r,c])=>r+','+c)), red=new Set([P['5'],P['0']]);
      sp.forEach(([r,c])=>[[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr,dc])=>{ const rr=r+dr, cc=c+dc, y=oy+rr+offOf(S,rr), x=ox+cc; if(!own.has(rr+','+cc)&&y>=0&&y<H&&x>=0&&x<W&&red.has(g[y][x])) g[y][x]=P.Y }));
    }
    LEAF[S.leaf].forEach(([r,c,k])=>at(r-up,c,k)); if(L&&L.sprout) at(0,8,'s'); if(S.flowers&&!(L&&L.head)) FLOWERS.forEach(([r,c,k])=>at(r,c,k)) }   // the Santa cap leaves the sprout free: it grows out of the cap, stem cell on the cap's top edge
  if(S.ice) ICE.forEach(([r,c,k])=>at(r,c,k));
  if(S.cheeks&&S.eyes!=='heart'&&!(L&&L.stache)) whole(CHEEKS[S.cheeks]);   // pink cheeks under pink heart eyes run together; a moustache has no blush beside it
  layer('face');
  (EYES[S.eyes]||[]).forEach(([r,c,k])=>at(r+S.lookY,c+S.look,k));
  layer('over');
  whole(MOUTH[L&&L.stache?(NO_MOUTH[S.mouth]?'none':'low'):S.mouth]||[]);
  if(S.tear) at(10,2,'T'), at(11,2,'T');
  if(S.bubble>=0) whole(BUBBLE[S.bubble]);
  if(S.thermo) whole(THERMO);
  S.ex.forEach(([name,r,c,ground])=>{
    const by=ground?OY+r:oy+r, bx=ground?OX+c:ox+c;
    SPR[name].forEach((row,i)=>[...row].forEach((ch,j)=>{ if(ch!=='.') put(by+i,bx+j,P[ch]) }));
  });
  return g;
}
/* ======================= personality ======================= */
const FIDGETS = {
  radiante:[['dance',28],['hum',22],['wave',16]],
  contento:[['look',26],['hum',22],['wiggle',12],['wave',16],['stretch',16]],
  justo:[['think',32],['look',26],['tap',20]],
  cansado:[['yawn',20],['nod',36],['sway',24]],
  agotado:[['sigh',16],['melt',30]],
  enfermo:[['sneeze',14],['sniff',10]],
  dormido:[],
};
const ACTLEN = {hello:16, poke:16, grumpy:30, celebrate:32, land:5, dizzy:26, wake:28};
/* a click answers with one of these, never the same twice in a row */
const POKES = ['hearts','hop','wave','sparkle','spin'];
const POKE_HOP = [0,-1,-2,-3,-3,-2,-1,0], POKE_SPARKS = [[-2,-3],[-6,15],[3,19],[-5,0],[1,-4],[-7,9]];
function pokeFace(S, kind, a){
  Object.assign(S,{eyes:'happy',mouth:'open',cheeks:'c',stretch:0,dx:0,dy:0,look:0,lookY:0,sit:false,feet:'stand',armL:'none',armR:'none',
    tear:false,bubble:-1,thermo:false}); S.ex=[];
  if(kind==='hearts'){ Object.assign(S,{eyes:'heart',dy:[0,-1,-2,-2,-1][a]??0,armL:a<6?'up':'none',armR:a<6?'up':'none'});
    if(a>=2) S.ex.push(['heart',-2-Math.min(3,(a-2)>>1),15,false]) }
  else if(kind==='hop'){ if(a<3) S.stretch=-1; else if(a<9) Object.assign(S,{dy:POKE_HOP[a-2]||-2,stretch:1,mouth:'smile',armL:'up',armR:'up'});
    else if(a<11){ S.stretch=-1; S.ex.push(['puff',14,-2,true],['puff',14,16,true]) } else Object.assign(S,{stretch:a%2,mouth:'cat'}) }
  else if(kind==='wave') Object.assign(S,{eyes:a>12?'open':'happy',mouth:a%6<3?'cat':'smile',armR:(a>>1)%2?'up':'up2',look:1});
  else if(kind==='sparkle'){ Object.assign(S,{eyes:'star',cheeks:null,armL:a%4<2?'up':'up2',armR:a%4<2?'up2':'up',dy:a%4===1?-1:0});
    for(let k=0;k<3;k++){ const [r,c]=POKE_SPARKS[(a+k*2)%POKE_SPARKS.length]; S.ex.push([(a+k)%3===0?'spark':'twink',r,c,false]) } }
  else { S.cheeks=null; S.eyes='open'; S.mouth='o';
    if(a<3) Object.assign(S,{look:-1,dx:-1,armL:'side'}); else if(a<5) Object.assign(S,{eyes:'blink',armL:'side',armR:'side'});
    else if(a<8) Object.assign(S,{look:1,dx:1,armR:'side'}); else if(a<10) S.eyes='blink';
    else { Object.assign(S,{eyes:'happy',cheeks:'c',mouth:'open',dy:[-1,-2,-2,-1,0,0][a-10]??0,armL:'up',armR:'up'}); if(a<13) S.ex.push(['puff',14,7,true]) } }
}
class Pet {
  constructor(state){ Object.assign(this,{state,costume:null,from:null,k:1,t:Math.floor(Math.random()*60),act:null,actT:0,
    held:false,hover:false,lookPin:null,walking:false,h5:0,stale:0,fid:null,nextFid:30+Math.floor(Math.random()*60)}) }
  setState(s){ if(s===this.state) return; this.from=this.pal(); this.state=s; this.k=0; this.fid=null }
  pal(){ const to=PALS[this.state]; if(!this.from||this.k>=1) return to; const o={};
    for(const key in to) o[key]=mix(this.from[key]||to[key],to[key],this.k); return o }
  do(a){ this.act=a; this.actT=0; if(a==='poke') this.poke=this.nextPoke() }
  nextPoke(rand=Math.random){ const o=POKES.filter(k=>k!==this.poke); return o[Math.floor(rand()*o.length)%o.length] }
  tick(){
    this.t++; if(this.k<1) this.k=Math.min(1,Math.round((this.k+0.1)*10)/10);     // exactly 10 frames to the new palette
    if(this.act){ this.actT++; if(this.actT>=ACTLEN[this.act]){ const a=this.act; this.act=null; if(a==='land'&&this.dizzyNext){ this.dizzyNext=false; this.do('dizzy') } } }
    if(this.fid&&this.t-this.fid.t0>=this.fid.len){ this.fid=null; this.nextFid=this.t+50+Math.floor(Math.random()*60) }
    if(!this.fid&&!this.act&&!this.held&&!this.hover&&!this.walking&&this.t>=this.nextFid){
      const list=FIDGETS[this.state]; if(list.length){ const pick=list.filter(f=>f[0]!==this.lastFid), [name,len]=(pick.length?pick:list)[Math.floor(Math.random()*(pick.length?pick:list).length)]; this.lastFid=name; this.fid={name,t0:this.t,len} } }
  }
  frame(){ return compose(this.spec(),this.pal()) }
  spec(){
    const t=this.t, s=this.state, f=this.fid, ft=f?t-f.t0:0, fn=f?f.name:null;
    const S={stretch:0,eyes:'open',mouth:'smile',cheeks:'c',leaf:'up',flowers:false,cap:false,ice:false,
      feet:'stand',armL:'none',armR:'none',thermo:false,dx:0,dy:0,look:0,lookY:0,sit:false,ex:[],fallen:false,tear:false,bubble:-1,costume:this.costume||null,t:this.costume?(t>>5)<<5:0};
    const br=p=>((t/p|0)%2), blink=(t%53)<2;
    switch(s){
      case 'radiante':
        Object.assign(S,{eyes:(t%70)<46?'happy':'open',mouth:'open',cheeks:'C',flowers:true,leaf:br(5)?'up':'up2',stretch:br(4)});
        if(S.eyes==='open'&&blink) S.eyes='blink';
        [[-6,-3],[-3,20],[4,-5],[-8,6]].forEach(([r,c],i)=>{ const ph=(t+i*6)%20; if(ph<6) S.ex.push([ph<2||ph>3?'twink':'spark',r,c]) });
        if(fn==='dance'){ const b=ft%8; S.dy=[0,-1,-2,-1,0,-1,-2,-1][b]; S.armL=(ft>>2)%2?'up':'side'; S.armR=(ft>>2)%2?'side':'up'; S.dx=(ft>>3)%2?1:0 }
        if(fn==='hum'||fn==='dance') S.ex.push(['note',-4-(ft>>2)%6,19+((ft>>3)%2),false]);
        if(fn==='wave'){ S.armR=(ft>>1)%2?'up':'up2' }
        break;
      case 'contento':
        Object.assign(S,{leaf:br(10)?'up':'up2',stretch:br(7)}); if(blink) S.eyes='blink';
        if(fn==='look'){ S.look=ft<9?-1:ft<18?1:0 }
        if(fn==='hum'){ S.eyes='happy'; S.mouth='cat'; S.ex.push(['note',-4-(ft>>2)%6,19,false]); S.dx=(ft>>2)%2 }
        if(fn==='wiggle') S.leaf=ft%2?'up':'perk';
        if(fn==='wave'){ S.armR=(ft>>1)%2?'up':'up2'; S.eyes='happy'; S.mouth='open' }
        if(fn==='stretch'){ S.armL='up'; S.armR='up'; S.stretch=1; S.eyes='sleep'; S.mouth='o' }
        if(this.walking){ S.feet=(t>>1)%2?'walkA':'walkB'; S.stretch=(t>>1)%2; S.look=1 }
        break;
      case 'justo':
        Object.assign(S,{mouth:'neutral',stretch:br(8)}); if(blink) S.eyes='blink';
        if(fn==='think'){ S.look=1; S.lookY=-1; S.mouth='small'; S.armR='side'; for(let i=0;i<Math.min(3,(ft>>3)+1);i++) S.ex.push(['dotE',-2-i,16+i*2,false]) }
        if(fn==='look') S.look=ft<9?-1:ft<18?1:0;
        if(fn==='tap'){ S.feet=(ft>>1)%2?'walkA':'stand'; S.lookY=1 }
        break;
      case 'cansado':
        Object.assign(S,{leaf:'droop',eyes:'half',mouth:'small',stretch:br(12)});
        if(fn==='yawn'){ S.eyes='sleep'; S.mouth=ft<3?'small':'yawn'; S.stretch=ft>=3&&ft<13?1:0; S.tear=ft>=9; S.armL=ft>=3&&ft<13?'up':'none'; S.armR=S.armL }
        if(fn==='nod'){ if(ft<26){ S.eyes=ft<8?'half':'sleep'; S.dy=ft>8?1:0; S.stretch=ft>8?-1:0; if(ft>12) S.ex.push(['z',-2-((ft-12)>>2),15,false]) }
          else if(ft<32){ S.eyes='wide'; S.mouth='o'; S.dy=-1; S.ex.push(['bang',-6,15,false]) } }
        if(fn==='sway') S.dx=(ft>>3)%2;
        break;
      case 'agotado':
        Object.assign(S,{sit:true,leaf:'wilt',eyes:'spent',mouth:'wavy',stretch:-1});
        if(fn==='sigh'){ S.eyes='half'; S.mouth='o'; if(ft>2) S.ex.push(['puff',10+(ft>9?1:0),-3-((ft-3)>>1),false]) }
        if(fn==='melt'){ S.dy=ft>4&&ft<26?1:0; S.eyes=ft>4&&ft<26?'half':'spent' }
        break;
      case 'enfermo':
        Object.assign(S,{leaf:'wilt',ice:true,thermo:true,eyes:'teary',mouth:'o',cheeks:'C',dx:t%100<8?(t>>1)%2:0,fallen:true});      // he shivers in short bursts (8 ticks in 100), not all the time
        if(this.walking){ S.feet=(t>>1)%2?'walkA':'walkB'; S.stretch=(t>>1)%2; S.look=1; S.dx=0 }
        if(fn==='sneeze'){ if(ft<6){ S.eyes='sleep'; S.stretch=1; S.dy=-1 } else { S.eyes='sleep'; S.mouth='o'; S.thermo=false; S.dx=2; S.stretch=-1; S.ex.push(['puff',9,19+(ft-6),false]) } }
        if(fn==='sniff'){ S.eyes='blink'; S.ex.push(['drip',12,7,false]) }
        break;
      case 'dormido':
        Object.assign(S,{cap:true,eyes:'sleep',mouth:'small',stretch:br(14)});
        { const b=t%44; S.bubble=b<40?Math.min(3,b/10|0):-1; if(b>=40&&b<43) S.ex.push(['twink',9,13,false],['twink',11,15,false],['twink',8,11,false]) }
        S.ex.push(['moon',-9,-6,true]);
        for(let i=0;i<3;i++){ const p=(t+i*13)%39; if(p<33) S.ex.push([i===1?'z':'Z',-3-(p/3|0),(S.costume==='xmas'?-3:17)+(p/7|0),false]) }   // with the Santa cap the Zs rise on the left (the end of the cap hangs on the right)
        break;
    }
    if(this.stale>0&&s!=='dormido'&&!this.held&&!this.act){   // stale doing items — he points at the notebook for 4 s every 15 s
      const cyc=t%150; if(cyc>=96&&cyc<136){ S.armR='point'; S.look=1; S.dx=0; S.ex.push(['book',(cyc>>2)%2?5:6,22,true]) } }
    if(this.h5>=70&&s!=='dormido'&&s!=='enfermo') S.ex.push(['sweat',2+((t>>2)%4),17,false]);
    if(this.h5>=90&&s!=='dormido'){ S.ex.push(['puff',-6-((t>>1)%2),2,false],['puff',-6-(((t>>1)+1)%2),13,false]); S.stretch=t%2 }
    const awake=!S.cap&&!['sleep','blink','happy'].includes(S.eyes);
    if(this.hover&&s!=='dormido'&&(S.leaf==='up'||S.leaf==='up2')) S.leaf='perk';
    if(this.lookPin!==null&&awake) S.look=this.lookPin;
    // what you do to him
    if(this.held){ Object.assign(S,{eyes:'wide',mouth:'o',cheeks:'C',armL:t%2?'up':'up2',armR:t%2?'up2':'up',feet:t%2?'kickA':'kickB',
      stretch:1,dy:0,dx:0,look:0,lookY:0,sit:false,tear:false,bubble:-1,thermo:false}); S.ex=[] }
    else if(this.act==='hello'){ const a=this.actT; Object.assign(S,{armR:(a>>1)%2?'up':'up2',eyes:'happy',mouth:'open',cheeks:'C',thermo:false}) }
    else if(this.act==='poke') pokeFace(S,this.poke,this.actT);
    else if(this.act==='grumpy'){ const a=this.actT; Object.assign(S,{eyes:'blink',mouth:'pout',cheeks:'C',look:0,dx:a%4<2?0:1,thermo:false,stretch:-1});
      if(a%12<7) S.ex.push(['puff',2,a%24<12?-5:19,false]) }
    else if(this.act==='celebrate'){ const a=this.actT; Object.assign(S,{eyes:'star',mouth:'open',cheeks:'C',sit:false,thermo:false,
      armL:(a>>1)%2?'up':'up2',armR:(a>>1)%2?'up2':'up',dy:[0,-2,-3,-3,-2,0,0,0,-2,-3,-3,-2,0][a%16]??0});
      for(let i=0;i<10;i++){ const y=((a*1.4+i*7)%28|0)-10, x=(i*11+2)%32-8; S.ex.push([['dot','twink','dotE'][i%3],y,x,true]) } }
    else if(this.act==='land'){ S.stretch=-1; S.eyes='sleep'; S.ex.push(['puff',14,-4,true],['puff',14,18,true]) }
    else if(this.act==='dizzy'){ const a=this.actT; S.eyes='ring'; S.mouth='wavy'; S.dx=(a>>2)%2;
      const pts=[[-3,1],[-6,8],[-3,15],[-1,8]]; [0,2].forEach(o=>{ const [r,c]=pts[((a>>1)+o)%4]; S.ex.push(['star',r,c,false]) }) }
    else if(this.act==='wake'){ const a=this.actT; S.cap=a<8; S.eyes=a<10?'sleep':'happy'; S.mouth=a<10?'yawn':'open'; S.stretch=a>=8&&a<18?1:0;
      S.armL=a>=8&&a<18?'up':'none'; S.armR=S.armL; S.bubble=-1; S.cheeks='C';
      if(a>=12) [[-6,-3],[-3,20],[-8,7]].forEach(([r,c],i)=>{ if((a+i)%4<2) S.ex.push(['spark',r,c,false]) }) }
    if(S.costume==='xmas'){ const w=S.cap?XMAS_SLEEP:tailSwing(this,S); S.tr=w[0]; S.tc=w[1] }
    return S;
  }
}
/* sprites:end */

/* ======================= terminal drawing ======================= */
const SHADE = { [SHADOW]: '#4a4157', [SHADOW2]: '#37303f' }   // terminals have no alpha: soft shadow tones for dark and light
const shade = c => (c ? SHADE[c] || c : c)

function drawRows(g, flip, el) {
  const { Box, Text } = el
  const rows = []
  for (let y = 0; y < H; y += 2) {
    const runs = []
    for (let i = 0; i < W; i++) {
      const xx = flip ? W - 1 - i : i
      const up = shade(g[y][xx]), lo = shade(g[y + 1][xx])
      let ch = ' ', fg, bg
      if (up && lo) { ch = '▀'; fg = up; bg = lo }
      else if (up) { ch = '▀'; fg = up }
      else if (lo) { ch = '▄'; fg = lo }
      const last = runs[runs.length - 1]
      if (last && last.fg === fg && last.bg === bg && last.ch === ch) last.text += ch
      else runs.push({ text: ch, ch, fg, bg })
    }
    rows.push(Box({ key: 'r' + y, flexDirection: 'row', children: runs.map((r, k) => Text({ key: k, color: r.fg, backgroundColor: r.bg, children: r.text })) }))
  }
  return rows
}

/* ======================= the pet in its band ======================= */
let pet = null, bookOpen = false, stillNow = false, x = 0, target = null, drag = null, pokes = [], flipLeft = false, turn = 0, seen = {}
const FLIP_STROLL = () => flipLeft !== (turn > 0)

function maxX(surface) { return Math.max(0, surface.columns - W) }

function stroll(surface) {
  if (turn > 0) turn--
  if (drag || pet.act || pet.fid || pet.hover || !['radiante', 'contento'].includes(pet.state) || bookOpen) { pet.walking = false; return }
  if (target === null) { if (Math.random() < 0.015) target = Math.round(Math.random() * maxX(surface) * 0.6); pet.walking = false; return }
  const step = pet.state === 'radiante' ? 1.5 : 1, d = target - x
  if (Math.abs(d) <= step) { x = target; target = null; pet.walking = false; flipLeft = false }
  else { x += Math.sign(d) * step; pet.walking = true; flipLeft = d < 0 }
}

function poke(surface) {
  const now = Date.now()
  pokes = pokes.filter(t => now - t < 2500); pokes.push(now)
  if (pokes.length >= 4) { pet.do('grumpy'); pokes = []; turn = 16; return }
  if (pet.state !== 'dormido') pet.do('poke')
  surface.post({ book: 'toggle' })
}

function onPointer(ev, surface) {
  const ax = ev.fine ? ev.fine.x : ev.x + 0.5, ay = (ev.fine ? ev.fine.y : ev.y + 0.5) * 2   // art px
  const inside = ax >= x && ax < x + W && ay >= 0 && ay < H
  if (ev.type === 'leave') { if (!drag) pet.hover = false; pet.lookPin = null; return }
  if (ev.type === 'down' && ev.button === 'left' && inside) { drag = { sx: ax, sy: ay, x0: x, moved: false, lift: 0 }; return }
  if (ev.type === 'move' || ev.type === 'enter') {
    if (drag) {
      const dx = ax - drag.sx, dy = ay - drag.sy
      if (!drag.moved && Math.hypot(dx, dy) < 5) return
      if (!drag.moved) { drag.moved = true; pet.held = true; pet.fid = null }
      x = Math.max(0, Math.min(maxX(surface), drag.x0 + dx)); drag.lift = Math.max(0, Math.min(120, -dy))
      return
    }
    if (inside && !pet.hover) { pet.hover = true; target = null; pet.walking = false; if (!pet.act && !pet.held && pet.state !== 'dormido') pet.do('hello') }
    else if (!inside && pet.hover) pet.hover = false
    const cx = x + W / 2
    let l = ax < cx - W * 0.35 ? -1 : ax > cx + W * 0.35 ? 1 : 0
    pet.lookPin = FLIP_STROLL() ? -l : l
    return
  }
  if (ev.type === 'up' && drag) {
    const d = drag; drag = null
    if (!inside) pet.hover = false
    if (!d.moved) { poke(surface); return }
    pet.held = false
    pet.dizzyNext = d.lift > 24          // dropped from high up (12+ rows above the band)
    pet.do('land')
  }
}

const KNOWN = state => (Object.prototype.hasOwnProperty.call(PALS, state) ? state : 'contento')

function Brote(props, surface) {
  const { Box, Text } = surface.elements
  if (!pet) pet = new Pet(KNOWN(props.state))
  const want = KNOWN(props.state)
  if (want !== pet.state) { const was = pet.state; pet.setState(want); if (was === 'dormido') pet.do('wake') }
  pet.h5 = props.h5 | 0
  pet.stale = props.stale | 0
  if (seen.celebrate !== undefined && props.celebrate !== seen.celebrate) pet.do('celebrate')
  seen.celebrate = props.celebrate
  bookOpen = !!props.bookOpen
  stillNow = !!props.still                  // read by the interval below: it outlives this render
  if (surface.state === undefined) {
    surface.every(100, () => {
      if (stillNow) return
      stroll(surface); pet.tick(); surface.setState({ n: ((surface.state && surface.state.n) || 0) + 1 })
    })
    surface.onPointer(ev => onPointer(ev, surface))
    surface.onKey(ev => { if (ev.key === 'return' || ev.key === ' ') poke(surface) })
    surface.setState({ n: 0 })
  }
  x = Math.max(0, Math.min(maxX(surface), x))
  const rows = drawRows(pet.frame(), FLIP_STROLL(), surface.elements)
  return Box({ flexDirection: 'column', children: [
    Box({ key: 'pet', marginLeft: Math.round(x), flexDirection: 'column', children: rows }),
    Text({ key: 'say', dimColor: true, children: props.say || '' }),
  ] })
}

export default Brote
