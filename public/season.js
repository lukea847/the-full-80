// Season machinery: state eligibility, the 27-round draw, ladder, finals and news. No screens here.
// Origin eligibility is a best guess for this game: past reps plus players who came through that state. Edit freely.
const STATE = {
  QLD: "Brad Thorn,Chris McQueen,Darren Lockyer,Gorden Tallis,Shane Webcke,Petero Civoniceva,Karmichael Hunt,Justin Hodges,Brent Tate,Allan Langer,Shaun Berrigan,Tonie Carroll,Wendell Sailor,Lote Tuqiri,Corey Parker,Kevin Walters,Sam Thaiday,Ben Hunt,Anthony Milford,Darius Boyd,Matt Gillett,Josh McGuire,Andrew McCullough,Corey Oates,Reece Walsh,Ezra Mam,Pat Carrigan,Selwyn Cobbo,Billy Walters,Kurt Capewell,Gehamat Shibasaki,Clinton Schifcofske,Adam Mogg,Josh Papalii,David Shillington,Jamal Fogarty,Xavier Savage,Corey Horsburgh,Steve Price,Willie Tonga,Johnathan Thurston,Ben Barba,Reed Mahoney,Toby Sexton,Kurt Mann,Chris McKenna,Mat Rogers,Danny Nutley,Valentine Holmes,Hamiso Tabuai-Fidow,Felise Kaufusi,Tom Gilbert,Max Plath,Thomas Flegler,Francis Molo,Josh Kerr,Trai Fuller,Kurt Donoghoe,Scott Prince,Nathan Friend,Ashley Harrison,Brad Meyers,Nate Myles,Ash Taylor,William Zillman,Jarrod Wallace,AJ Brimson,Jai Arrow,David Fifita,Tino Fa'asuamaleaui,Jayden Campbell,Beau Fermor,Moeaki Fotuaika,Phillip Sami,Brent Kite,Matt Ballin,Daly Cherry-Evans,Cameron Smith,Billy Slater,Greg Inglis,Cooper Cronk,Israel Folau,Dallas Johnson,Matt Geyer,Will Chambers,Cameron Munster,Harry Grant,Xavier Coates,Jack Howarth,Trent Loiero,Robbie O'Davis,Kalyn Ponga,Dane Gagai,Tyson Gamble,Matt Bowen,Ty Williams,Matt Sing,Carl Webb,Travis Norton,Aaron Payne,Josh Hannay,Paul Bowman,Shane Tronc,Matt Scott,Michael Morgan,Gavin Cooper,Kyle Feldt,Jake Granville,Ethan Lowe,Justin O'Neill,Coen Hess,Tom Dearden,Reuben Cotter,Jeremiah Nanai,Murray Taulagi,Heilum Luki,Jaxon Purdue,PJ Marsh,Corey Norman,Chris Sandow,J'maine Hopgood,Rhys Wesser,Martin Lang,Scott Sattler,Ben Te'o,Michael Crocker,Jaydn Su'A,Chris Walker,Jake Friend,Lindsay Collins,Sam Walker,Robert Toia,Kevin Campion,Micheal Luck,Nathan Fien,Jacob Lillyman,Corey Thompson",
  NSW: "Phil Bailey,Jim Dymock,Payne Haas,Adam Reynolds,Kotoni Staggs,James Roberts,Peter Wallace,Laurie Daley,Brett Mullins,Jason Croker,Simon Woolford,Joel Monaghan,Alan Tongue,Todd Carney,Terry Campese,Josh Dugan,Jack Wighton,Jarrod Croker,Blake Austin,Shaun Fensom,Junior Paulo,Nick Cotric,Hudson Young,Ethan Strange,Tom Starling,Hazem El Masri,Willie Mason,Mark O'Meley,Braith Anasta,Brent Sherwin,Luke Patten,Andrew Ryan,Reni Maitua,Josh Morris,Brett Morris,Josh Reynolds,Trent Hodkinson,Aiden Tolman,David Klemmer,Josh Jackson,Michael Ennis,Tony Williams,Stephen Crichton,Matt Burton,Bronson Xerri,Max King,Jacob Preston,Lachlan Galvin,Josh Addo-Carr,David Peachey,Andrew Ettingshausen,Brett Kimmorley,Preston Campbell,Paul Gallen,Greg Bird,Jason Stevens,Trent Barrett,Andrew Fifita,James Maloney,Chad Townsend,Luke Lewis,Wade Graham,Matt Prior,Jack Bird,Nicho Hynes,Blayke Brailey,Jesse Ramien,Siosifa Talakai,William Kennedy,Cameron McInnes,Braydon Trindall,Teig Wilton,Toby Rudolf,Jake Averillo,Euan Aitken,Luke Bailey,Anthony Laffranchi,Mark Minichiello,Nathan Peats,Jamal Idris,Ryan James,Jarryd Hayne,Brian Kelly,Sam Verrills,Brett Stewart,Steve Menzies,Matt Orford,Jamie Lyon,Anthony Watmough,Ben Kennedy,Michael Monaghan,David Williams,Glenn Stewart,Josh Perry,Terry Hill,Tom Trbojevic,Jake Trbojevic,Api Koroisau,Dylan Walker,Haumole Olakau'atu,Reuben Garrick,Jason Saab,Tolutau Koula,Luke Brooks,Brad Parker,Ben Trbojevic,Matt King,Scott Hill,Ryan Hoffman,Brett White,Robbie Kearns,Glenn Lazarus,Dale Finucane,Curtis Scott,Ryan Papenhuyzen,Nick Meaney,Stefano Utoikamanu,Josh King,Andrew Johns,Danny Buderus,Kurt Gidley,Matthew Gidley,Timana Tahu,Adam MacDougall,Steve Simpson,Paul Harragon,Bill Peden,Jarrod Mullen,Matthew Johns,Akuila Uate,Kade Snowden,James McManus,Beau Scott,Mitchell Pearce,Daniel Saifiti,Jacob Saifiti,Lachlan Fitzgibbon,Bradman Best,Tyson Frizell,Jayden Brailey,Jackson Hastings,Phoenix Crossland,Mitchell Barnett,Fletcher Sharpe,Luke O'Donnell,James Tamou,Lachlan Coote,Kane Linnett,Reece Robson,Scott Drinkwater,Jordan McLean,Nathan Hindmarsh,Brett Hodgson,Jason Taylor,Luke Burt,Eric Grothe Jr,Tim Smith,Mark Riddell,Feleti Mateo,Ben Smith,Michael Vella,Mitchell Moses,Clint Gutherson,Tim Mannah,Michael Jennings,Nathan Brown,Blake Ferguson,Shaun Lane,Reagan Campbell-Gillard,Zac Lomax,Craig Gower,Luke Rooney,Ryan Girdler,Joel Clinton,Luke Priddis,Trent Waterhouse,Michael Gordon,Nathan Cleary,Josh Mansour,Matt Moylan,Trent Merrin,Isaah Yeo,Jarome Luai,Dylan Edwards,Brian To'o,Liam Martin,Mitch Kenny,Lindsay Smith,Craig Wing,Nathan Merritt,John Sutton,Beau Champion,Peter Cusack,Colin Best,Cody Walker,Damien Cook,Angus Crichton,Campbell Graham,Cameron Murray,Latrell Mitchell,Keaon Koloamatangi,Mark Gasnier,Matt Cooper,Jason Ryles,Shaun Timmins,Nathan Blacklock,Ben Hornby,Ben Creagh,Lance Thompson,Jamie Soward,Dean Young,Anthony Mundine,Jack de Belin,Paul Vaughan,Tyrell Sloan,Blake Lawrie,Kyle Flanagan,Brad Fittler,Anthony Minichiello,Craig Fitzgibbon,Luke Ricketson,Brett Finch,Ryan Cross,Todd Byrne,James Tedesco,Boyd Cordner,Daniel Tupou,Victor Radley,Mitchell Aubusson,Joseph Suaalii,Spencer Leniu,Mark Nawaqanitawase,Nat Butcher,Wade McKinnon,Blake Green,Wayde Egan,Luke Metcalf,Jackson Ford,Robbie Farah,Chris Lawrence,Todd Payten,Bryce Gibbs,Aaron Woods,Keith Galloway,Ryan Matterson,Blake Ayshford"
};
const STATES = { NSW: { n: 'NSW Blues', a: '#7cc4ec', b: '#1d2a5b', pat: 'vee' }, QLD: { n: 'QLD Maroons', a: '#7a1230', b: '#f6c640', pat: 'plain' } };
const POOL = (() => { const best = {}; for (const k in SQUADS) for (const p of SQUADS[k]) { const o = best[p.n]; if (!o) best[p.n] = { ...p, p: [...p.p] }; else { o.p = [...new Set([...o.p, ...p.p])]; o.k = Math.max(o.k, p.k); if (p.r > o.r) { o.r = p.r; o.from = p.from; } } } return best; })();
const statePool = {}; for (const s in STATE) statePool[s] = STATE[s].split(',').map(n => POOL[n]).filter(Boolean).sort((a, b) => b.r - a.r);

// A club's side from one era, topped up from its other players only when short
function classicSide(club, ver) {
  if (ver === 'all' || !SQUADS[club + ver]) return legends(club);
  const era = SQUADS[club + ver], have = new Set(era.map(p => p.n)), extra = [...legends(club).xiii, ...legends(club).bench, ...[0, 1, 2].flatMap(e => SQUADS[club + e] || [])].filter(p => !have.has(p.n) && have.add(p.n)).map(p => ({ ...p, fill: 1 }));
  const a = pickSide([...era, ...extra], p => p.r - (p.fill ? 12 : 0)); return a;
}
// Byes per round like the real thing: one most weeks, more around Origin. Origin follows rounds 12, 15 and 18.
const BYES = Array.from({ length: 27 }, (_, r) => [11, 12, 14, 15, 17, 18].includes(r) ? 5 : 1), ORIGIN = [12, 15, 18];
function makeDraw(N = 17) {
  for (let tryNo = 0; tryNo < 40; tryNo++) {
    const left = Array(N).fill(3), off = BYES.map(() => new Set()), order = [...BYES.keys()].sort((a, b) => BYES[b] - BYES[a] || R() - .5); let bad = false;
    for (const r of order) { const c = [...Array(N).keys()].filter(t => left[t]).map(t => [t, left[t] * 2 + R() * 3 - (off[r - 1]?.has(t) || off[r + 1]?.has(t) ? 9 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, BYES[r]); if (c.length < BYES[r]) { bad = true; break; } for (const [t] of c) { off[r].add(t); left[t]--; } }
    if (bad || left.some(x => x)) continue;
    const D = off.map(s => { const t = [...Array(N).keys()].filter(i => !s.has(i)).sort(() => R() - .5), g = []; for (let i = 0; i < t.length; i += 2) g.push([t[i], t[i + 1]]); return g; });
    const id = (a, b) => a < b ? a * N + b : b * N + a, cnt = {}; for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) cnt[id(a, b)] = 0; D.flat().forEach(([a, b]) => cnt[id(a, b)]++);
    const f = c => c === 0 ? 30 : c > 2 ? 25 * (c - 2) : 0, near = (r, a, b) => { let n = 0; for (let k = r - 5; k <= r + 5; k++) if (k !== r && D[k]?.some(g => id(...g) === id(a, b))) n += 4; return n; };
    for (let it = 0, T = 12; it < 26000; it++, T *= .9997) {
      const r = Math.floor(R() * 27), g = D[r], i = Math.floor(R() * g.length), j = Math.floor(R() * g.length); if (i === j) continue; const [a, b] = g[i], [c, d] = R() < .5 ? g[j] : [g[j][1], g[j][0]], ks = [id(a, b), id(c, d), id(a, c), id(b, d)];
      const cost = () => ks.reduce((s, k) => s + f(cnt[k]), 0), before = cost() + near(r, a, b) + near(r, c, d); cnt[ks[0]]--; cnt[ks[1]]--; cnt[ks[2]]++; cnt[ks[3]]++; const after = cost() + near(r, a, c) + near(r, b, d);
      if (after <= before || R() < Math.exp((before - after) / T)) { g[i] = [a, c]; g[j] = [b, d]; } else { cnt[ks[0]]++; cnt[ks[1]]++; cnt[ks[2]]--; cnt[ks[3]]--; }
    }
    if (Object.values(cnt).every(c => c === 1 || c === 2)) return D;
  }
  return null;
}
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const sorted = t => t.T.map((x, i) => i).sort((a, b) => t.T[b].pts - t.T[a].pts || t.T[b].pd - t.T[a].pd || t.T[b].pf - t.T[a].pf);
// Turn a finished match into a small record. flip puts side 1 first.
function result(m, i, j) { return { i, j, s: [...m.score], tr: m.tries, gl: m.gk, fg: m.fgs, gp: !!m.gp, wx: m.wx, hurt: m.hurtL, cards: m.cards, def: m.maxDef, late: m.lastPts, ht: m.ht }; }
function applyResult(t, r, reg) {
  const A = t.T[r.i], B = t.T[r.j], [a, b] = r.s;
  if (reg) { A.pf += a; B.pf += b; A.pd += a - b; B.pd += b - a; if (a === b) { A.d++; B.d++; A.pts++; B.pts++; } else { const [w, l] = a > b ? [A, B] : [B, A]; w.w++; l.l++; w.pts += 2; } }
  [[A, a - b], [B, b - a]].forEach(([x, m]) => { x.str = m > 0 ? Math.max(1, x.str + 1) : m < 0 ? Math.min(-1, x.str - 1) : 0; });
  [r.i, r.j].forEach((ti, s) => { const P = n => t.pl[n + '|' + ti] ??= [0, 0]; for (const n in r.tr[s]) { const p = P(n); p[0] += r.tr[s][n]; p[1] += r.tr[s][n] * 4; } for (const n in r.gl[s]) P(n)[1] += r.gl[s][n][0] * 2; for (const [n, v] of r.fg[s]) P(n)[1] += v; });
}
// Finals weeks: 27 = week one, 28 = semis, 29 = prelims, 30 = grand final
function finalsWeek(t, wk) {
  const W = r => r.s[0] > r.s[1] ? r.i : r.j, L = r => r.s[0] > r.s[1] ? r.j : r.i, f = t.fr;
  if (wk === 27) { const s = t.seed; return [[s[0], s[3], 'Qualifying final'], [s[1], s[2], 'Qualifying final'], [s[4], s[7], 'Elimination final'], [s[5], s[6], 'Elimination final']]; }
  if (wk === 28) return [[L(f[0]), W(f[2]), 'Semi-final'], [L(f[1]), W(f[3]), 'Semi-final']];
  if (wk === 29) return [[W(f[0]), W(f[5]), 'Preliminary final'], [W(f[1]), W(f[4]), 'Preliminary final']];
  return [[W(f[6]), W(f[7]), 'Grand final']];
}
