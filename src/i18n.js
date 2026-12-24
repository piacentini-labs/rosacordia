// ===== Langue de l'interface (processus principal ET interface) =====
// Le français écrit dans le code est la référence : trad('Il reste {0} tâche(s).', n) cherche cette phrase dans le dictionnaire de la langue
// choisie (src/langues/<code>.json), sinon rend le français. Un texte non traduit s'affiche donc toujours, jamais vide.
// RÈGLE : ne traduire que ce qui est AFFICHÉ. Ce qui est enregistré, comparé, ou envoyé aux modèles reste en français dans le code.
// Chaque fichier garde un repli (« const trad = globalThis.trad || … ») : il fonctionne seul, en français (tests, aperçu).
(function (root, factory) {
  const m = factory();
  root.trad = m.trad;
  if (typeof module === 'object' && module.exports) module.exports = m; else { root.i18n = m; m.demarrer(root); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // « essai » : traduction pas encore relue par une personne, signalée comme telle dans les Paramètres.
  const LANGUES = [{ code: 'fr', nom: 'Français', regle: 'fr-BE', ia: 'français' }, { code: 'en', nom: 'English', regle: 'en-GB', ia: 'anglais', essai: true },
    { code: 'nl', nom: 'Nederlands', regle: 'nl-BE', ia: 'néerlandais', essai: true },
    { code: 'de', nom: 'Deutsch', regle: 'de-DE', ia: 'allemand', guillemets: '„“', essai: true }];
  const connue = c => LANGUES.some(l => l.code === c);
  let code = 'fr', dico = {}, messages = {};
  const sources = new Map(); // texte affiché → texte français : pour ce qui se décide sur les mots (couleur d'une notification)
  // « texte##contexte » : même mot français, deux traductions (« Annuler » une frappe ou une boîte de dialogue). Le contexte n'est jamais affiché.
  const nu = t => t.replace(/##[a-z]+$/, '');
  const remplir = (t, a) => t.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[i]) : m));

  function trad(texte, ...a) {
    const t = code !== 'fr' && Object.prototype.hasOwnProperty.call(dico, texte) ? dico[texte] : null;
    if (!t) return remplir(nu(texte), a);
    const r = remplir(t, a);
    retenir(r, remplir(nu(texte), a));
    return r;
  }
  function retenir(affiche, origine) { sources.delete(affiche); sources.set(affiche, origine); if (sources.size > 3000) sources.delete(sources.keys().next().value); }
  /** Texte français d'origine d'un texte déjà traduit (le texte lui-même s'il ne l'est pas). */
  trad.source = t => (sources.has(t) ? sources.get(t) : t);
  /** Écriture des dates et des nombres : en français, le format d'origine du code est conservé. */
  trad.code = () => code;
  trad.demande = () => null; // remplacé par demandes.js (demandes écrites dans la langue de l'interface)
  /** Nom français de la langue de l'interface, pour les consignes données aux modèles (« Rédige en français »). */
  trad.langueIA = () => LANGUES.find(l => l.code === code).ia;
  trad.regle = origine => (code === 'fr' ? origine : LANGUES.find(l => l.code === code).regle);

  /** Langue, textes de l'interface (trad) et textes traduits à l'affichage (trad.msg). */
  function definir(c, d, m) {
    const objet = x => (code !== 'fr' && x && typeof x === 'object' ? x : {});
    code = connue(c) ? c : 'fr'; dico = objet(d); messages = objet(m); sources.clear(); cache.clear(); exacts = modeles = null; return code;
  }

  // ===== Textes composés ailleurs (processus principal, moteurs, journaux enregistrés) : ils restent en français dans le code et les fichiers, =====
  // et sont traduits au moment où ils s'affichent. Phrase exacte, sinon modèle à trous « {0} image(s) ajoutée(s) », sinon morceau par morceau.
  const LIEN = /^[\s—·;,]+/, LETTRES = /[A-Za-zÀ-ÿ]/g, NOMBRE = '([\\d.,\\u00a0\\u202f ]+)', TOUT = '([\\s\\S]*?)';
  const SEPARES = [['\n', '\n'], [' · ', ' · '], [' — ', ' — '], [' ; ', '; '], [' → ', ' → '], [' › ', ' › '], [' | ', ' | '], [', ', ', '], [' : ', ': ']];
  let exacts = null, modeles = null, cache = new Map();
  function indexer() {
    exacts = new Map(); modeles = [];
    const ajoute = (k, v) => { if (k && !exacts.has(k)) exacts.set(k, v); };
    for (const d of [dico, messages]) for (const c of Object.keys(d)) {
      const k = nu(c).trim(), v = d[c].trim(); if (!v || c !== nu(c)) continue;
      const k2 = k.replace(LIEN, ''), v2 = v.replace(LIEN, '');
      if (!/\{\d+\}/.test(k)) { ajoute(k, v); ajoute(k2, v2); continue; }
      const fixe = k2.replace(/\{\d+\}/g, ''), n = (fixe.match(LETTRES) || []).length; if (!n) continue;
      const fort = n >= 6 || /^\p{Extended_Pictographic}/u.test(k2), noms = [], cite = [];
      const morceaux = k2.split(/(\{\d+\})/), re = morceaux.map((m, i) => {
        if (!/^\{\d+\}$/.test(m)) return m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        noms.push(+m.slice(1, -1)); cite.push(/« ?$/.test(morceaux[i - 1] || '') && !/mode|espace|IA|disposition|copie de/i.test(k2)); return fort ? TOUT : NOMBRE;
      }).join('');
      const debut = /^[^{]{1,3}/.exec(k2), plus = morceaux.filter(m => !/^\{\d+\}$/.test(m)).sort((a, b) => b.length - a.length)[0];
      modeles.push({ n, re: new RegExp('^' + re + '$'), v: v2, noms, cite, debut: debut ? debut[0] : '', plus });
    }
    modeles.sort((a, b) => b.n - a.n || a.noms.length - b.noms.length);
  }
  // Un séparateur entre parenthèses ne sépare pas : « moteurs (gratuit, sans compte), aucun essai ».
  function couper(b, s) {
    const p = []; let n = 0, d = 0;
    for (let i = 0; i < b.length; i++) { if (b[i] === '(') n++; else if (b[i] === ')') n = Math.max(0, n - 1); else if (!n && b.startsWith(s, i)) { p.push(b.slice(d, i)); d = i + s.length; i = d - 1; } }
    p.push(b.slice(d)); return p;
  }
  function chercher(t, fond) {
    const b = t.trim(); if (!b || fond > 6 || !/[A-Za-zÀ-ÿ]{2}|^\d[\d.,\s]* o$/.test(b)) return null;
    const e = exacts.get(b); if (e != null) return t.replace(b, () => e);
    if (b.length > 6000) return null;
    const sous = x => { const r = chercher(x, fond + 1); return r == null ? x : r; };
    if (b.length <= 3000) for (const m of modeles) {
      if (m.debut && !b.startsWith(m.debut) || !b.includes(m.plus)) continue;
      const r = m.re.exec(b); if (!r) continue;
      const a = []; m.noms.forEach((n, i) => { a[n] = m.cite[i] ? r[i + 1] : sous(r[i + 1]).replace(/^ (?=[:;] )/, ''); });
      return t.replace(b, () => remplir(m.v, a));
    }
    // « Nom — Marque (gratuit) (configuré), Autre (…) » : d'abord la liste, puis la parenthèse finale, avant les tirets du nom.
    if (b.includes('), ')) { const p = couper(b, ', '), q = p.map(sous); if (p.length > 1 && p.every(x => x.endsWith(')')) && q.some((x, i) => x !== p[i])) return t.replace(b, () => q.join(', ')); }
    const f = /^([^\n]+?\)) \(([^()]+)\)$/.exec(b);
    if (f) { const x = sous(f[1]), y = sous(f[2]); if (x !== f[1] || y !== f[2]) return t.replace(b, () => x + ' (' + y + ')'); }
    for (const [s, j] of SEPARES) if (b.includes(s)) {
      const p = couper(b, s);
      // « Instance : phrase connue qui contient elle-même deux-points » : d’abord le nom, puis tout le reste.
      if (s === ' : ' && p.length > 2) { const y = p.slice(1).join(s), r = sous(y); if (r !== y) return t.replace(b, () => sous(p[0]) + j + r); }
      const q = p.map(sous);
      if (q.some((x, i) => x !== p[i])) return t.replace(b, () => q.join(j));
    }
    let m = /^\(([^()]+)\)$/.exec(b);
    if (m) { const r = chercher(m[1], fond + 1); return r == null ? null : t.replace(b, () => '(' + r + ')'); }
    m = /^([^A-Za-zÀ-ÿ0-9«{]+)([\s\S]+)$/.exec(b) || /^(\d[\d.,/  ]* )([A-Za-zÀ-ÿ][\s\S]*)$/.exec(b);   // symbole ou nombre en tête : « ✅ réussi », « 3 modèles »
    if (m) { const r = chercher(m[2], fond + 1); if (r != null) return t.replace(b, () => m[1] + r); }
    m = /^([\s\S]+?)( ?\()([^()]+)\)([.:…]?)$/.exec(b);
    if (m) { const x = sous(m[1]), y = sous(m[3]); if (x !== m[1] || y !== m[3]) return t.replace(b, () => x + m[2] + y + ')' + m[4]); }
    m = /^([\s\S]+?)( ?[.:…;,·—]+)$/.exec(b);
    if (m) { const r = chercher(m[1], fond + 1); if (r != null) return t.replace(b, () => r + m[2].replace(/^ (?=[:;])/, '')); }
    return null;
  }
  trad.msg = texte => {
    if (code === 'fr' || typeof texte !== 'string' || !texte || sources.has(texte)) return texte;
    if (cache.has(texte)) return cache.get(texte);
    if (!exacts) indexer();
    const g = LANGUES.find(l => l.code === code).guillemets || '“”', r = chercher(texte, 0), s = r == null ? texte : r.replace(/« ?([^«»]*?) ?»/g, (_, x) => g[0] + x + g[1]);   // guillemets restés autour d'un nom
    if (cache.size > 4000) cache.clear(); if (texte.length < 3000) cache.set(texte, s);
    if (s !== texte) retenir(s, texte);
    return s;
  };

  // Ce que l'utilisateur ou l'IA a écrit n'est jamais traduit : réponses, titres de discussions, noms de fichiers et de projets, mémoire.
  const BRUT = '[data-brut],.chat-title,.nm,.prj-name,.lib-name,.att-name,.act-goal,.act-step,pre,code,textarea,script,style';
  // Dans une bulle, seuls les éléments ajoutés par l'application sont traduits, ainsi que ses propres messages d'état.
  const APPLI = '.agent-act,.media-card,.fm-tag,.meta-tag,button,select,summary,[class*="rx-"],[class*="atl-"],[class*="vm-"],[class*="att-"],[class*="chat-tool"]';
  const ETAT = /^\s*(ERREUR|⏹|⏳|🔀|💡|🌐|🔎|🔤|\[⏹|\[Réponse|\[Vidéo|\[Génération|\[Modification|Réflexion…|Réponse vide\.|Codex |[🎨🎬🔊✨🎧] Génération)/u;
  const protege = (e, t) => { if (!e || e.closest(BRUT)) return true; const b = e.closest('.bubble'); return !!b && !(e !== b && e.closest(APPLI) || b.matches(APPLI)) && !ETAT.test(t); };
  function observer(doc) {
    const faits = new WeakMap(), W = doc.defaultView;
    const texte = n => { const t = n.nodeValue; if (!t || faits.get(n) === t || !/[A-Za-zÀ-ÿ]{2}/.test(t) || protege(n.parentElement, t)) return; const r = trad.msg(t).replace(/(\S) :(?=\s|$)/g, '$1:'); if (r !== t) { faits.set(n, r); n.nodeValue = r; } };   // « Clés : » → « Keys: »
    const attribut = (e, a) => { const t = e.getAttribute(a); if (!t || e.closest('[data-brut]')) return; const r = trad.msg(t); if (r !== t) e.setAttribute(a, r); };
    const noms = ATTRIBUTS.concat('label'), choix = noms.map(a => '[' + a + ']').join();
    const tout = n => {
      if (n.nodeType === 3) return texte(n); if (n.nodeType !== 1) return;
      const w = doc.createTreeWalker(n, 4); while (w.nextNode()) texte(w.currentNode);
      for (const e of [n, ...n.querySelectorAll(choix)]) for (const a of noms) if (e.hasAttribute(a)) attribut(e, a);
    };
    new W.MutationObserver(l => { for (const m of l) { if (m.type === 'childList') m.addedNodes.forEach(tout); else if (m.type === 'characterData') texte(m.target); else attribut(m.target, m.attributeName); } })
      .observe(doc.documentElement, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: noms });
  }

  // Textes écrits dans index.html : traduits une seule fois, avant tout autre script (aucun texte de l'utilisateur n'est encore affiché).
  const ATTRIBUTS = ['title', 'placeholder', 'aria-label'];
  function page(doc) {
    doc.documentElement.lang = code; if (code === 'fr') return;
    const un = s => { const t = s.trim(); return t ? s.replace(t, () => trad(t)) : s; };
    const w = doc.createTreeWalker(doc.body, 4), textes = []; while (w.nextNode()) textes.push(w.currentNode);
    for (const n of textes) if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) n.nodeValue = un(n.nodeValue);
    for (const a of ATTRIBUTS) for (const e of doc.querySelectorAll('[' + a + ']')) e.setAttribute(a, un(e.getAttribute(a)));
  }
  function demarrer(root) {
    const l = (root.api && root.api.langue) || null; if (l) definir(l.code, l.dico, l.messages);
    if (root.document && root.document.body) { page(root.document); if (code !== 'fr' && root.MutationObserver) observer(root.document); }
  }
  return { LANGUES, connue, trad, definir, page, observer, demarrer, code: () => code };
});
