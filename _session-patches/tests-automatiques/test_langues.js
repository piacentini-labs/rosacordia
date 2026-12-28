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
for (let i = 0; i < 3500; i++) trad('Échec : {0}', i);
ok(trad.source('Failed: 0') === 'Failed: 0' && trad.source('Failed: 3499') === 'Échec : 3499', 'mémoire des textes bornée');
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
ok(I.LANGUES[0].code === 'fr' && I.LANGUES.every(l => !('essai' in l)), 'français en premier ; l’état des traductions est dans TRANSLATIONS.md, pas dans l’interface');

console.log('[2 bis] Textes traduits à l’affichage (trad.msg) et protection de ce qu’écrit l’utilisateur');
// Une clé reste utile tant que chacun de ses morceaux fixes se trouve encore dans le code.
const code = fs.readdirSync(SRC, { recursive: true }).filter(f => /\.(js|html)$/.test(f)).map(f => lire(f)).join('\n').replace(/\\n/g, '\n').replace(/\\(['"`\\])/g, '$1');
for (const l of I.LANGUES.filter(l => l.code !== 'fr')) {
  const D = dico(l.code), M = dico(l.code + '-messages'), k = Object.keys(M);
  ok(k.length > 2900 && k.every(x => M[x] && !(x in D)), l.nom + ' : ' + k.length + ' textes, aucun vide ni en double');
  const morts = k.filter(x => x.split(/\{\d+\}|\n/).some(m => m.trim().length > 3 && !code.includes(m.trim()))); ok(morts.length < 60, l.nom + ' : clés encore présentes dans le code (' + morts.length + ' composées autrement) ' + JSON.stringify(morts.slice(0, 80)));
  const faux = k.filter(x => params(M[x]).some(p => !params(x).includes(p))); ok(!faux.length, l.nom + ' : aucun paramètre inconnu ' + JSON.stringify(faux));
}
ok(trad.msg('Aucun projet actif.') === 'Aucun projet actif.', 'en français, trad.msg rend le texte tel quel');
I.definir('en', dico('en'), dico('en-messages'));
const T2 = [['Aucun projet actif.', 'No active project.'], ['✅ 12 Mo', '✅ 12 MB'], ['Stratégie : auto — modèle réel : x', 'Strategy: auto — actual model: x'], ['quota ; instance introuvable', null], ['Mon devis de plomberie', 'Mon devis de plomberie'], ['3 fichier(s) copié(s) dans : C:\\Images', '3 file(s) copied to: C:\\Images']];
for (const [a, b] of T2) if (b) ok(trad.msg(a) === b, '« ' + a + ' » → « ' + trad.msg(a) + ' »');
ok(trad.msg(trad.msg('Aucun projet actif.')) === 'No active project.' && trad.source('No active project.') === 'Aucun projet actif.', 'jamais traduit deux fois ; texte français retrouvé');
const t0 = Date.now(); for (let i = 0; i < 300; i++) trad.msg('phrase inconnue ' + i + ' avec des mots, des virgules et : des signes — partout'); ok(Date.now() - t0 < 1500, 'rapide : 300 textes inconnus en ' + (Date.now() - t0) + ' ms');
ok(trad.msg('OmniRoute A : Aucun fournisseur connecté dans cette instance : seuls les services sans clé fonctionnent. Ouvrir http://localhost:20128 (mot de passe de l’instance) › Providers, puis ajouter un fournisseur (voir la liste « À faire »).').startsWith('OmniRoute A: No provider'), 'phrase connue contenant elle-même deux-points, après un nom');
I.definir('fr');

console.log('[2 ter] Exports de discussions');
const CE = require(path.join(SRC, 'chat-export.js')), at = Date.UTC(2026, 0, 2);
const dis = { id: 'x', title: 'Annuler le devis', messages: [{ role: 'user', text: 'Annuler', at }, { role: 'assistant', text: 'ERREUR : clé OmniRoute absente', meta: true, at }, { role: 'assistant', text: '[Image générée par x]', media: { ok: true, prompt: 'Annuler', file: 'a.png', trace: { used: 'x' } }, at },
  ...['running', 'done', 'stopped', 'guard', 'human', 'error'].map(state => ({ role: 'assistant', at, activity: { state, goal: 'Annuler', reason: 'aucune ressource disponible', actions: 2, files: ['Annuler.txt'], recovered: 1, failed: 1, plan: [{ step: 'Annuler', status: 'done' }], events: [{ k: 'act', t: '📖 Lit a.js', tool: 'read_file', file: 'a.js', ok: false, at }] } }))] };
const exFr = CE.toMarkdown(dis, { technical: true }); ok(/Tâche de l’agent — terminée \(aucune ressource disponible\)\nObjectif : Annuler\n2 action\(s\) · 1 fichier\(s\) créé\(s\)\/modifié\(s\)/.test(exFr) && /Plan : 1\. Annuler \[done\]/.test(exFr), 'français : résumé d’agent inchangé');
I.definir('en', dico('en'), dico('en-messages')); const exEn = CE.toMarkdown(dis, { technical: true }); I.definir('fr');
ok((exEn.match(/Annuler/g) || []).length === (exFr.match(/Annuler/g) || []).length, 'anglais : titre, demandes, objectif, fichiers et étapes de l’utilisateur intacts');
const exReste = exEn.replace(/Annuler( le devis)?/g, '').split('\n').filter(l => /[éèêàçùôî«]|\b(le|la|les|de|par|sur|outil|fichier|tâche)\b/i.test(l)); ok(!exReste.length, 'anglais : aucun intitulé français dans l’export ' + JSON.stringify(exReste));

console.log('[3] Fichiers de l’interface');
const usage = fs.readdirSync(SRC).filter(f => f.endsWith('.js') && !['i18n.js', 'main.js', 'demandes.js'].includes(f) && /\btrad[(.]/.test(lire(f)));
ok(usage.length >= 9 && usage.every(f => /const trad = globalThis\.trad \|\| /.test(lire(f))), usage.length + ' fichiers utilisent trad(), chacun avec son repli français');
const html = lire('index.html');
ok(html.indexOf('i18n.js') > 0 && html.indexOf('i18n.js') === html.search(/[\w-]+\.js"><\/script>/), 'i18n.js est le premier script de la page');
const page = code => {
  const d = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { runScripts: 'outside-only' });
  d.window.api = { langue: { code, dico: code === 'fr' ? null : dico(code), messages: code === 'fr' ? null : dico(code + '-messages') } }; d.window.eval(lire('i18n.js')); return d.window;
};
const fr = page('fr'), en = page('en'), ref = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, '')).window;
ok(fr.document.body.innerHTML === ref.document.body.innerHTML && fr.document.documentElement.lang === 'fr', 'en français, la page est strictement identique');
ok(en.document.documentElement.lang === 'en' && en.document.body.textContent !== ref.document.body.textContent, 'en anglais, la page est traduite');
const ids = w => [...w.document.querySelectorAll('[id]')].map(e => e.id + '|' + e.className + '|' + (e.value || '')).join();
ok(ids(en) === ids(ref), 'identifiants, classes et valeurs inchangés');
const reste = [...en.document.querySelectorAll('button,option,[title],[placeholder],[aria-label]')].flatMap(e => [e.children.length ? '' : e.textContent, e.title, e.getAttribute('placeholder'), e.getAttribute('aria-label')]).filter(t => t && /[éèêàçù]| (le|la|les|des|du|une) /i.test(t));
ok(!reste.length, 'aucun français restant dans la page de départ ' + JSON.stringify(reste.slice(0, 3)));

const suite = (async () => {
  const essai = async w => { const d = w.document, z = d.createElement('div'); d.body.appendChild(z);
    z.innerHTML = '<p id="a">Aucun projet actif.</p><button id="b" title="Aucun projet actif.">Annuler</button><span class="chat-title">Aucun projet actif.</span><div class="msg"><div class="bubble"><p>Aucun projet actif.</p><button>Annuler</button></div></div><div class="bubble" id="e">ERREUR : Aucun projet actif.</div><div data-brut><i>Annuler</i></div><textarea>Annuler</textarea>';
    await new Promise(r => setTimeout(r, 30)); d.getElementById('a').textContent = 'Projet introuvable.'; await new Promise(r => setTimeout(r, 30)); return [z.innerHTML, z]; };
  const [f] = await essai(fr), [, z] = await essai(en), t = q => z.querySelector(q).textContent;
  ok(/Projet introuvable./.test(f) && !/Cancel|project/.test(f), 'en français, aucun texte n’est touché');
  ok(t('#a') === 'Project not found.' && t('#b') === 'Cancel' && z.querySelector('#b').title === 'No active project.', 'textes et infobulles ajoutés ou modifiés : traduits');
  ok(t('.chat-title') === 'Aucun projet actif.' && t('.bubble p') === 'Aucun projet actif.' && t('[data-brut]') === 'Annuler' && t('textarea') === 'Annuler', 'titres, messages et saisies de l’utilisateur : jamais traduits');
  ok(t('.bubble button') === 'Cancel' && t('#e') === 'ERROR: No active project.', 'boutons et messages d’erreur de l’application dans une bulle : traduits');
})();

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
const forme = l => JSON.stringify(l.map(c => c.map(x => [x.id, x.state, (x.action || {}).kind, (x.action || {}).section]))), dFr = diag(); I.definir('en', dico('en'), dico('en-messages')); const dEn = diag(); I.definir('fr');
ok(forme(dFr) === forme(dEn) && JSON.stringify(dFr) !== JSON.stringify(dEn), 'diagnostic de démarrage : mêmes décisions dans les deux langues (' + dFr.length + ' cas)');
const parle = JSON.stringify(dEn.map(c => c.map(x => [x.label, x.detail, (x.action || {}).label]))); ok(!/[éèêàç]/.test(parle), 'diagnostic : aucun mot français affiché en anglais ' + (/.{0,30}[éèêàç].{0,30}/.exec(parle) || ''));

console.log('[4 bis] Autres langues : page, exports, diagnostic et guides');
const FRANCAIS = /[«»]|\b(les|des|est|une|avec|pour|dans|sur|cette|aucune?|fichiers?|réglages?|clés?|tâches?|sont|votre|vos)\b/i;   // mots français sans équivalent identique dans les langues proposées
const AUSSI = { de: ['des'] };   // sauf ceux-ci, courants dans la langue (« des » : article allemand)
for (const l of I.LANGUES.filter(l => !['fr', 'en'].includes(l.code))) {
  const FR = new RegExp(FRANCAIS.source.split('|').filter(m => !(AUSSI[l.code] || []).includes(m)).join('|'), 'i');
  const w = page(l.code), src = f => fs.readdirSync(path.join(SRC, '..', 'apprentissage', f), { withFileTypes: true }).filter(e => e.isDirectory() && !I.connue(e.name)).flatMap(e => fs.readdirSync(path.join(SRC, '..', 'apprentissage', f, e.name)).map(n => e.name + '/' + n)).sort();
  ok(w.document.documentElement.lang === l.code && ids(w) === ids(ref), l.nom + ' : page traduite, identifiants et valeurs inchangés');
  const mots = [...w.document.querySelectorAll('button,option,[title],[placeholder],[aria-label]')].flatMap(e => [e.children.length ? '' : e.textContent, e.title, e.getAttribute('placeholder'), e.getAttribute('aria-label')]).filter(t => t && FR.test(t)); ok(!mots.length, l.nom + ' : aucun français dans la page de départ ' + JSON.stringify(mots.slice(0, 3)));
  I.definir(l.code, dico(l.code), dico(l.code + '-messages')); const ex = CE.toMarkdown(dis, { technical: true }), d = diag(), t = trad.msg('3 fichier(s) copié(s) dans : C:\\Images'), brut = trad.msg('Mon devis de plomberie'); I.definir('fr');
  ok((ex.match(/Annuler/g) || []).length === (exFr.match(/Annuler/g) || []).length && !ex.replace(/Annuler( le devis)?/g, '').split('\n').some(x => FR.test(x)), l.nom + ' : export traduit, contenus de l’utilisateur intacts');
  const dit = JSON.stringify(d.map(c => c.map(x => [x.label, x.detail, (x.action || {}).label]))); ok(forme(d) === forme(dFr) && !FR.test(dit), l.nom + ' : diagnostic traduit, mêmes décisions ' + (FR.exec(dit) || [''])[0]);
  ok(/^3 .*C:\\Images$/.test(t) && !FR.test(t) && brut === 'Mon devis de plomberie', l.nom + ' : « ' + t + ' » ; un texte inconnu reste tel quel');
  ok(JSON.stringify(src(l.code)) === JSON.stringify(src('')), l.nom + ' : tous les guides sont traduits');
  const D = Object.assign({}, dico(l.code), dico(l.code + '-messages')), E = Object.assign({}, dico('en'), dico('en-messages')), manque = Object.keys(E).filter(k => !D[k]); ok(!manque.length, l.nom + ' : mêmes textes que l’anglais ' + JSON.stringify(manque.slice(0, 3)));
  const oubli = Object.keys(D).filter(k => FR.test(D[k])); ok(!oubli.length, l.nom + ' : aucun mot français oublié ' + JSON.stringify(oubli.slice(0, 5).map(k => D[k])));
}

I.definir('de', dico('de'), dico('de-messages')); const cit = trad.msg('🎨 Image générée — « un chat »'); I.definir('nl', dico('nl'), dico('nl-messages')); const cit2 = trad.msg('🎨 Image générée — « un chat »'); I.definir('fr');
ok(/„un chat“$/.test(cit) && /“un chat”$/.test(cit2), 'guillemets de la langue autour d’un nom : ' + cit + ' / ' + cit2);
for (const l of I.LANGUES.filter(l => !['fr', 'en'].includes(l.code))) { I.definir(l.code, dico(l.code), dico(l.code + '-messages')); const x = trad.msg('3 actions · 2 fichier(s) créé(s)/modifié(s)'); I.definir('fr'); ok(!/actions|fichier/.test(x), l.nom + ' : résumé de l’agent traduit « ' + x + ' »'); }

console.log('[5] Mémorisation');
const M = lire('main.js');
ok(/i18n\.connue\(c\)\) throw/.test(M) && /if \(c === 'fr'\) delete st\.langue; else st\.langue = c; writeSettings\(st\)/.test(M), 'code de langue vérifié, puis enregistré avec les autres réglages');
ok(M.indexOf("require('./i18n')") < M.indexOf("require('electron')"), 'le module de langue est chargé avant les autres');
ok(/langue \? \{ langue \} : \{\}/.test(lire('export-portable.js')), 'la langue suit la copie vers une version portable');
suite.then(() => { console.log(ko ? '\nECHECS : ' + ko : '\nOK'); process.exit(ko ? 1 : 0); }, e => { console.log('  ✘ ECHEC: ' + e.stack); process.exit(1); });
