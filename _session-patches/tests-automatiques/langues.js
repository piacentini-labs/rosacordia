// Textes traduisibles du code : trad('…'), textes d'index.html, titres de rubriques et de modules. Sert au test et à la traduction.
//   node langues.js [en]   → textes sans traduction et traductions devenues inutiles
const fs = require('fs'), path = require('path');
const SRC = process.env.SRC || path.resolve(__dirname, '..', '..', 'src');
const lit = s => Function('"use strict";return ' + s)();
function cles() {
  const out = new Map(), add = (k, f) => { if (/[A-Za-zÀ-ÿ]{2}|« | o$/.test(k)) out.set(k, f); };
  for (const f of fs.readdirSync(SRC).filter(f => f.endsWith('.js') && f !== 'i18n.js')) {
    const s = fs.readFileSync(path.join(SRC, f), 'utf8');
    for (const m of s.matchAll(/\btrad\(\s*('(?:[^'\\\n]|\\.)*')/g)) add(lit(m[1]), f);
    for (const m of s.matchAll(/ccRegisterSection\('[a-z0-9-]+', ('(?:[^'\\\n]|\\.)*')/g)) add(lit(m[1]), f);
    for (const m of s.matchAll(/define\(\{ id: '[a-z0-9-]+', title: '([^']+)', icon: '[^']*', group: '[a-z]+', desc: '([^']+)'/g)) { add(m[1], f); add(m[2], f); }
    for (const m of s.matchAll(/, tip: '([^']+)', build:/g)) add(m[1], f);                            // dispositions (dock-layouts.js)
    for (const m of s.matchAll(/^  (?:activity|media)Module\('[a-z]+', '([^']+)', '[^']+'(?:, '([^']+)')?/gm)) { add(m[1], f); if (m[2]) add(m[2], f); }
    if (f === 'startup-check.js') for (const m of s.matchAll(/^  \[\/.*\/i?, '([^']+)', '([^']+)', '[a-z]+'\]/gm)) { add(m[1], f); add(m[2], f); } // causes et actions connues
  }
  const h = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8').replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '').replace(/[\s\S]*<body>/, '');
  for (const m of h.matchAll(/>([^<]+)</g)) add(m[1].trim(), 'index.html');
  for (const m of h.matchAll(/ (?:title|placeholder|aria-label)="([^"]+)"/g)) add(m[1].trim(), 'index.html');
  return out;
}
const dico = c => JSON.parse(fs.readFileSync(path.join(SRC, 'langues', c + '.json'), 'utf8'));
module.exports = { cles, dico };
if (require.main === module) {
  const c = process.argv[2] || 'en', K = cles(), D = dico(c);
  const manque = [...K].filter(([k]) => !(k in D)), trop = Object.keys(D).filter(k => !K.has(k));
  if (process.argv[3] === '--json') console.log(JSON.stringify(manque.map(([k]) => k), null, 0)); else { for (const [k, f] of manque) console.log(f + '\t' + JSON.stringify(k)); console.log(K.size + ' textes, ' + manque.length + ' sans traduction, ' + trop.length + ' inutiles' + (trop.length ? ' : ' + JSON.stringify(trop) : '')); }
}
