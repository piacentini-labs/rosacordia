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
  // « essai » : traduction partielle, signalée comme telle dans les Paramètres.
  const LANGUES = [{ code: 'fr', nom: 'Français', regle: 'fr-BE' }, { code: 'en', nom: 'English', regle: 'en-GB', essai: true }];
  const connue = c => LANGUES.some(l => l.code === c);
  let code = 'fr', dico = {};
  const sources = new Map(); // texte affiché → texte français : pour ce qui se décide sur les mots (couleur d'une notification)
  // « texte##contexte » : même mot français, deux traductions (« Annuler » une frappe ou une boîte de dialogue). Le contexte n'est jamais affiché.
  const nu = t => t.replace(/##[a-z]+$/, '');
  const remplir = (t, a) => t.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[i]) : m));

  function trad(texte, ...a) {
    const t = code !== 'fr' && Object.prototype.hasOwnProperty.call(dico, texte) ? dico[texte] : null;
    if (!t) return remplir(nu(texte), a);
    const r = remplir(t, a);
    sources.delete(r); sources.set(r, remplir(nu(texte), a)); if (sources.size > 500) sources.delete(sources.keys().next().value);
    return r;
  }
  /** Texte français d'origine d'un texte déjà traduit (le texte lui-même s'il ne l'est pas). */
  trad.source = t => (sources.has(t) ? sources.get(t) : t);
  /** Écriture des dates et des nombres : en français, le format d'origine du code est conservé. */
  trad.regle = origine => (code === 'fr' ? origine : LANGUES.find(l => l.code === code).regle);

  function definir(c, d) { code = connue(c) ? c : 'fr'; dico = code !== 'fr' && d && typeof d === 'object' ? d : {}; sources.clear(); return code; }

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
    const l = (root.api && root.api.langue) || null; if (l) definir(l.code, l.dico);
    if (root.document && root.document.body) page(root.document);
  }
  return { LANGUES, connue, trad, definir, page, demarrer, code: () => code };
});
