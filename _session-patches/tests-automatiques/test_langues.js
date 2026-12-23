// Langue de l'interface : moteur (i18n.js), dictionnaires complets et cohérents, page traduite, données enregistrées inchangées.
const fs = require('fs'), path = require('path'), vm = require('vm'), { JSDOM } = require('jsdom');
const SRC = process.env.SRC || path.resolve(__dirname, '..', '..', 'src');
const { cles, dico } = require('./langues.js'), I = require(path.join(SRC, 'i18n.js')), { trad } = I;
let ko = 0; const ok = (c, m) => { console.log((c ? '  ✔ ' : '  ✘ ECHEC: ') + m); if (!c) ko++; };
const lire = f => fs.readFileSync(path.join(SRC, f), 'utf8'), params = s => [...new Set(s.match(/\{\d+\}/g) || [])];

console.log('[1] Moteur');
ok(trad('Reste {0} sur {1}', 2, 5) === 'Reste 2 sur 5', 'français : texte du code, paramètres remplacés');
ok(trad('{0} et {1}', 'a{1}', 'b') === 'a{1} et b' && trad('Prix {0}', '$&') === 'Prix $&', 'une valeur de l’utilisateur n’est jamais réinterprétée');
ok(trad('Annuler##frappe') === 'Annuler', 'le contexte « ##… » n’est jamais affiché en français');
ok(trad.regle('fr-BE') === 'fr-BE', 'français : format de date d’origine');
I.definir('en', { Bonjour: 'Hello', 'Vide': '', 'Échec : {0}': 'Failed: {0}' });
ok(trad('Bonjour') === 'Hello' && trad('Inconnu {0}', 1) === 'Inconnu 1' && trad('Vide') === 'Vide', 'texte absent ou vide : le français, jamais rien');
ok(trad('constructor') === 'constructor' && trad('toString') === 'toString', 'une clé héritée des objets n’est pas prise pour une traduction');
ok(trad.source(trad('Échec : {0}', 'x')) === 'Échec : x' && trad.source('autre') === 'autre', 'source() retrouve le texte français');
for (let i = 0; i < 700; i++) trad('Échec : {0}', i);
ok(trad.source('Failed: 0') === 'Failed: 0' && trad.source('Failed: 699') === 'Échec : 699', 'mémoire des textes bornée');
ok(I.definir('xx', { Bonjour: 'zz' }) === 'fr' && trad('Bonjour') === 'Bonjour', 'langue inconnue : français');

console.log('[2] Dictionnaires');
const K = cles();
ok(K.size > 700, K.size + ' textes traduisibles recensés');
for (const l of I.LANGUES.filter(l => l.code !== 'fr')) {
  const D = dico(l.code), manque = [...K.keys()].filter(k => !D[k]), trop = Object.keys(D).filter(k => !K.has(k));
  ok(!manque.length, l.nom + ' : aucun texte sans traduction ' + JSON.stringify(manque.slice(0, 5)));
  ok(!trop.length, l.nom + ' : aucune traduction inutile ' + JSON.stringify(trop.slice(0, 5)));
  const inconnus = Object.keys(D).filter(k => params(D[k]).some(p => !params(k).includes(p)));
  ok(!inconnus.length, l.nom + ' : aucun paramètre inconnu ' + JSON.stringify(inconnus));
  // Un paramètre peut manquer seulement s'il porte une marque du pluriel propre au français.
  const perdus = Object.keys(D).filter(k => params(k).some(p => !params(D[k]).includes(p) && !new RegExp('[a-zé]\\' + p.replace('}', '\\}')).test(k)));
  ok(!perdus.length, l.nom + ' : aucune valeur perdue ' + JSON.stringify(perdus));
  const bords = Object.keys(D).filter(k => /^\s*/.exec(k)[0] !== /^\s*/.exec(D[k])[0] || /\s*$/.exec(k)[0] !== /\s*$/.exec(D[k])[0]);
  ok(!bords.length, l.nom + ' : espaces de début et de fin conservés ' + JSON.stringify(bords));
  ok(!Object.values(D).some(v => /##/.test(v)), l.nom + ' : aucun contexte affiché');
}
ok(!I.LANGUES[0].essai && I.LANGUES[0].code === 'fr' && I.LANGUES.find(l => l.code === 'en').essai === true, 'l’anglais est annoncé comme un essai');

console.log('[3] Fichiers de l’interface');
const usage = fs.readdirSync(SRC).filter(f => f.endsWith('.js') && !['i18n.js', 'main.js'].includes(f) && /\btrad[(.]/.test(lire(f)));
ok(usage.length >= 9 && usage.every(f => /const trad = globalThis\.trad \|\| /.test(lire(f))), usage.length + ' fichiers utilisent trad(), chacun avec son repli français');
const html = lire('index.html');
ok(html.indexOf('i18n.js') > 0 && html.indexOf('i18n.js') === html.search(/[\w-]+\.js"><\/script>/), 'i18n.js est le premier script de la page');
const page = code => {
  const d = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { runScripts: 'outside-only' });
  d.window.api = { langue: { code, dico: code === 'fr' ? null : dico(code) } }; d.window.eval(lire('i18n.js')); return d.window;
};
const fr = page('fr'), en = page('en'), ref = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, '')).window;
ok(fr.document.body.innerHTML === ref.document.body.innerHTML && fr.document.documentElement.lang === 'fr', 'en français, la page est strictement identique');
ok(en.document.documentElement.lang === 'en' && en.document.body.textContent !== ref.document.body.textContent, 'en anglais, la page est traduite');
const ids = w => [...w.document.querySelectorAll('[id]')].map(e => e.id + '|' + e.className + '|' + (e.value || '')).join();
ok(ids(en) === ids(ref), 'identifiants, classes et valeurs inchangés');
const reste = [...en.document.querySelectorAll('button,option,[title],[placeholder],[aria-label]')].flatMap(e => [e.children.length ? '' : e.textContent, e.title, e.getAttribute('placeholder'), e.getAttribute('aria-label')]).filter(t => t && /[éèêàçù]| (le|la|les|des|du|une) /i.test(t));
ok(!reste.length, 'aucun français restant dans la page de départ ' + JSON.stringify(reste.slice(0, 3)));

console.log('[4] Données enregistrées et décisions : toujours en français');
const R = lire('renderer.js');
ok(!/title: *trad\(/.test(R) && /title: 'Nouvelle discussion'/.test(R), 'le titre par défaut enregistré reste « Nouvelle discussion »');
const m = /const chatTitleOf = [^\n]+/.exec(R)[0], titre = vm.runInNewContext(m + '; chatTitleOf', { trad: en.trad });
ok(titre({ title: 'Nouvelle discussion' }) === 'New chat' && titre({ title: 'Mon devis' }) === 'Mon devis' && titre(null) === 'New chat', 'il est traduit seulement à l’affichage ; un titre écrit par l’utilisateur ne change pas');
ok(!/[=!]==? *trad\(|case trad\(/.test(usage.map(lire).join('\n')), 'aucune comparaison avec un texte traduit');
const L = lire('module-library.js'); ok(/levelOfText\(trad\.source\(t\)\)/.test(L), 'gravité d’une notification décidée sur le texte français');
ok(!/setItem\([^)\n]*trad\(/.test(usage.map(lire).join('\n')), 'aucun texte traduit dans le stockage local');

const DG = path.join(SRC, 'startup-check.js'), cas = ['', 'arrêt demandé', 'EADDRINUSE', 'clé refusée', 'délai dépassé', 'bizarre'];
const diag = () => ['win32', 'linux'].flatMap(plateforme => ['installe', 'portable'].flatMap(mode => cas.flatMap(detail => [true, false].flatMap(held => [true, false].map(autostart =>
  require(DG).diagnose({ env: { plateforme, mode }, launcher: { available: false, reason: held ? 'OmniRoute introuvable' : 'node.exe absent' }, instances: [{ id: 'a', name: 'A', enabled: true, held, autostart, service: { state: 'stopped', detail } }] }).checks)))));
const forme = l => JSON.stringify(l.map(c => c.map(x => [x.id, x.state, (x.action || {}).kind, (x.action || {}).section]))), dFr = diag(); I.definir('en', dico('en')); const dEn = diag(); I.definir('fr');
ok(forme(dFr) === forme(dEn) && JSON.stringify(dFr) !== JSON.stringify(dEn), 'diagnostic de démarrage : mêmes décisions dans les deux langues (' + dFr.length + ' cas)');
const parle = JSON.stringify(dEn.map(c => c.map(x => [x.label, x.detail, (x.action || {}).label]))); ok(!/[éèêàç]/.test(parle), 'diagnostic : aucun mot français affiché en anglais ' + (/.{0,30}[éèêàç].{0,30}/.exec(parle) || ''));

console.log('[5] Mémorisation');
const M = lire('main.js');
ok(/i18n\.connue\(c\)\) throw/.test(M) && /if \(c === 'fr'\) delete st\.langue; else st\.langue = c; writeSettings\(st\)/.test(M), 'code de langue vérifié, puis enregistré avec les autres réglages');
ok(M.indexOf("require('./i18n')") < M.indexOf("require('electron')"), 'le module de langue est chargé avant les autres');
ok(/langue \? \{ langue \} : \{\}/.test(lire('export-portable.js')), 'la langue suit la copie vers une version portable');
console.log(ko ? '\nECHECS : ' + ko : '\nOK'); process.exit(ko ? 1 : 0);
