// ===== Démarrage et dépannage (interface) : diagnostic réel (IPC startup-diagnose) avec explications et actions en un clic =====
// Lecture seule tant que l'utilisateur ne clique pas sur une action (démarrer une instance, créer les clés éphémères, ouvrir un réglage).
(function () {
  'use strict';
  const trad = globalThis.trad || Object.assign((s, ...a) => s.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[i]) : m)), { source: t => t, regle: r => r, msg: t => t, demande: () => null });
  const API = () => window.api || {};
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const say = m => { try { (window.notify || (() => {}))(m); } catch {} };
  const ICON = { ok: '✅', warn: '⚠️', error: '⛔', info: 'ℹ️' };
  let last = null;
  async function diagnose() { if (!API().startupDiagnose) return null; try { last = await API().startupDiagnose(); } catch (e) { last = { state: 'error', checks: [{ id: 'diag', label: trad('Diagnostic'), state: 'error', detail: trad('Diagnostic impossible : {0}', String(e.message || e)) }], problems: 1 }; } return last; }
  async function runAction(a, ui) {
    if (!a) return;
    try {
      if (a.kind === 'start' && a.id) { say(trad('Démarrage de l’instance…')); if (a.id === 'omniroute' && API().omniStart) await API().omniStart(); else if (API().omniInstanceStart) await API().omniInstanceStart(a.id); }
      else if (a.kind === 'ephemeral' && API().ephemeralKeysEnsure) { say(trad('Vérification des clés éphémères…')); await API().ephemeralKeysEnsure(null, 0); }
      else if (a.kind === 'settings' && a.section) { ui.open(a.section); return; }
    } catch (e) { say(trad('Action impossible : {0}', String(e.message || e).replace(/^Error invoking remote method '[^']+': (?:Error: )?/, ''))); }
    await new Promise(r => setTimeout(r, 1500)); await diagnose(); ui.rerender();
  }
  window.startupDiagnose = diagnose;
  if (typeof window.ccRegisterSection === 'function') window.ccRegisterSection('startup', trad('Démarrage et dépannage'), async (box, ui) => {
    ui.h3(box, trad('Démarrage et dépannage'));
    ui.note(box, trad('Vérifie ce dont l’application a besoin pour fonctionner : OmniRoute installé, instances en marche, clés présentes, dossiers accessibles, réglages lisibles. Chaque problème est expliqué avec l’action à faire. Rien n’est modifié tant que vous ne cliquez pas sur une action.'));
    const sec = ui.current();
    const row = mk('div', 'cc-row'); row.appendChild(ui.btnEl(trad('↻ Refaire le diagnostic'), async e => { e.target.disabled = true; await diagnose(); ui.rerender(); })); box.appendChild(row);
    const d = last || await diagnose(); if (ui.current() !== sec) return;
    if (!d) { ui.note(box, trad('Diagnostic indisponible (redémarrez l’application).')); return; }
    box.appendChild(mk('p', 'rv-total', d.problems ? trad('{0} {1} point(s) à traiter', ICON[d.state], d.problems) : trad('✅ Tout est prêt.')));
    const list = mk('div', 'su-list');
    for (const c of d.checks) {
      const r = mk('div', 'su-row su-' + c.state); r.append(mk('span', 'su-ic', ICON[c.state] || '•'));
      const t = mk('div', 'su-main'); t.append(mk('b', null, c.label), mk('div', 'su-detail', c.detail));
      if (c.cause && c.state !== 'ok') { const det = mk('details', 'su-cause'); det.append(mk('summary', null, trad('Message technique')), mk('code', null, c.cause)); t.appendChild(det); }
      if (c.action && c.action.label) {
        const act = mk('div', 'su-action');
        if (['start', 'ephemeral', 'settings'].includes(c.action.kind)) act.appendChild(ui.btnEl(c.action.kind === 'start' ? trad('▶ Démarrer') : c.action.kind === 'ephemeral' ? trad('🔒 Créer / vérifier') : trad('Ouvrir'), () => runAction(c.action, ui)));
        act.appendChild(mk('span', 'su-hint', c.action.label)); t.appendChild(act);
      }
      r.appendChild(t); list.appendChild(r);
    }
    box.appendChild(list);
    ui.note(box, trad('Diagnostic fait le {0}. Installation ou réparation de l’application : {1}', new Date(d.at).toLocaleString(trad.regle('fr-BE')), (window.SYS || {}).portable ? trad('remplacez le programme en gardant le dossier « Donnees-personnelles » (voir LISEZ-MOI).') : trad('fermez-la puis réinstallez-la ; vos données sont conservées.')));
  }, { group: 'state', after: 'health' });
  // Au lancement : UN avertissement si un vrai problème empêche de travailler (jamais pour un simple démarrage en cours).
  setTimeout(async () => { const d = await diagnose(); if (!d) return; const errs = d.checks.filter(c => c.state === 'error'); if (errs.length) say(trad('Démarrage : {0} problème(s) à corriger — {1}. Paramètres › Démarrage et dépannage.', errs.length, errs.map(c => c.label).join(', '))); }, 9000);
})();
