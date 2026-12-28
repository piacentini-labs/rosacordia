'use strict';
const trad = globalThis.trad || Object.assign((s, ...a) => s.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[i]) : m)), { source: t => t, regle: r => r, msg: t => t, demande: () => null });
// ===== DIAGNOSTIC DE DÉMARRAGE (processus principal, module pur et testable) =====
// Répond, pour un utilisateur non technique, à « qu'est-ce qui empêche l'application de fonctionner, et que faire ? ».
// Chaque contrôle : { id, label, state: 'ok'|'warn'|'error'|'info', detail, cause, action: { kind, label, section?, id? } }.
// Lecture seule : rien n'est démarré, arrêté, installé ni modifié ici (les actions sont proposées, l'utilisateur les déclenche).
const fs = require('fs'), path = require('path');

// Erreurs de démarrage connues → cause et action compréhensibles. Jamais de supposition : sans correspondance, le message d'origine est montré.
const KNOWN = [
  [/OmniRoute introuvable|omniroute\.mjs|Cannot find module.*omniroute/i, 'OmniRoute n’est pas installé pour cet utilisateur.', 'Installez-le une fois : double-cliquez « Installer-ou-verifier.bat » avec l’option -InstallerOmniRoute, ou tapez « npm install -g omniroute ».', 'install'],
  [/Node\.js introuvable|node\.exe/i, 'Node.js n’est pas installé (OmniRoute en a besoin pour fonctionner).', 'Installez Node.js (version LTS) depuis https://nodejs.org, puis redémarrez l’application.', 'install'],
  [/EADDRINUSE|address already in use|port.{0,40}(occupé|utilisé|in use)/i, 'Le port de l’instance est déjà utilisé par un autre programme.', 'L’application attribue automatiquement un autre port libre à l’instance : cliquez « Démarrer » sur sa carte (Paramètres › OmniRoute). Si le problème persiste, fermez le programme qui utilise ce port.', 'start'],
  [/EACCES|EPERM|permission denied|accès refusé/i, 'Droits insuffisants sur un dossier (données ou installation).', 'Vérifiez que le dossier de données de l’instance n’est pas en lecture seule ou bloqué par un antivirus, puis réessayez.', 'settings'],
  [/ENOSPC|no space left/i, 'Le disque est plein.', 'Libérez de l’espace disque puis redémarrez l’instance.', 'settings'],
  [/ENOENT/i, 'Un fichier nécessaire au lancement est introuvable.', 'Relancez « Installer-ou-verifier.bat » pour vérifier l’installation.', 'install'],
  [/clé.{0,30}(refusée|manquante|absente)|invalid api key|\b401\b/i, 'La clé d’accès de l’instance est absente ou refusée.', 'Paramètres › OmniRoute : ajoutez (ou vérifiez) la clé de cette instance — elle se crée dans le tableau de bord OmniRoute de l’instance.', 'key'],
  [/délai|timeout|ETIMEDOUT/i, 'L’instance met trop de temps à répondre.', 'Patientez quelques secondes (premier démarrage) puis cliquez « Vérifier » ; si cela persiste, redémarrez l’instance.', 'start']
];
function explain(msg) {
  const m = String(msg || '').trim(); if (!m) return null;
  for (const [re, cause, action, kind] of KNOWN) if (re.test(m)) return { cause: trad(cause), action: trad(action), kind, raw: m.slice(0, 240) };
  return { cause: trad('Erreur non répertoriée.'), action: trad('Paramètres › OmniRoute : consultez la carte de l’instance (« Vérifier », « Démarrer »).'), kind: 'settings', raw: m.slice(0, 240) };
}

// Entrées (toutes facultatives, injectées pour les tests) :
//   launcher : résultat de platform/win32.omniLauncher() ; omniVersion ; instances : liste de omniroute-instances.list() ;
//   keys : pool.listPublic() ; dataDir (userData) ; projectsBase ; configHealth : config-store list() ; electron (version) ; fsImpl
function diagnose({ launcher = null, omniVersion = '', instances = [], keys = { providers: [], keys: [], ephemeralKeys: [] }, dataDir = '', projectsBase = '', configHealth = [], electron = '', fsImpl = fs, env = {}, racine = '' } = {}) {
  const linux = env.plateforme === 'linux', portable = env.mode === 'portable';
  const installer = a => ((linux || portable) && /double-cliquez « Installer-ou-verifier\.bat »[^,]*, ou tapez/.test(trad.source(a)) ? (linux ? trad('Installez-le une fois : tapez dans un terminal « npm install -g omniroute ».') : trad('Installez-le une fois : tapez « npm install -g omniroute ».')) : a) + (portable ? trad(' Ou, pour le garder dans ce dossier : « {0} ».', linux ? 'ajouter-omniroute.sh' : 'Ajouter-OmniRoute.bat') : '');
  const out = [];
  const add = (id, label, state, detail, extra = {}) => out.push({ id, label, state, detail, ...extra });
  add('electron', trad('Application'), 'ok', trad('Rosacordia fonctionne{0}{1}.', electron ? trad(' (Electron {0})', electron) : '', env.mode ? (portable ? trad(' en version portable, dans {0}', racine) : trad(' en version installée')) : ''));
  if (env.sansBacASable) add('sandbox', trad('Isolation de l’interface'), 'warn', trad('Ce Linux n’autorise pas le bac à sable de Chromium pour un programme non installé : Rosacordia fonctionne sans cette protection supplémentaire.'), { action: { kind: 'info', label: trad('Pour l’activer : lancez une fois « sudo ./activer-bac-a-sable.sh » dans le dossier de Rosacordia, ou utilisez le paquet .deb.') } });
  // OmniRoute et Node.js (lanceur)
  if (launcher && launcher.available) add('omniroute', 'OmniRoute', 'ok', trad('Installé{0} ; lancement possible par l’application.', omniVersion ? trad(' (version {0})', omniVersion) : ''));
  else { const x = explain(launcher && launcher.reason ? launcher.reason : 'OmniRoute introuvable'); add('omniroute', 'OmniRoute', 'error', x.cause, { cause: x.raw, action: { kind: 'install', label: installer(x.action) } }); }
  // Instances : déclarées, activées, en marche, clés
  const inst = Array.isArray(instances) ? instances : [];
  const enabled = inst.filter(i => i.enabled);
  if (!inst.length) add('instances', trad('Instances OmniRoute'), 'error', trad('Aucune instance déclarée.'), { action: { kind: 'settings', section: 'omni', label: trad('Paramètres › OmniRoute › Ajouter une instance') } });
  else if (!enabled.length) add('instances', trad('Instances OmniRoute'), 'error', trad('{0} instance(s) déclarée(s), aucune activée.', inst.length), { action: { kind: 'settings', section: 'omni', label: trad('Activer au moins une instance (Paramètres › OmniRoute)') } });
  else {
    const running = enabled.filter(i => i.service && (i.service.state === 'ok' || i.service.state === 'auth'));
    add('instances', trad('Instances OmniRoute'), running.length ? 'ok' : 'error', trad('{0} en marche sur {1} activée(s){2}.', running.length, enabled.length, inst.length > enabled.length ? trad(' ({0} désactivée(s))', inst.length - enabled.length) : ''), running.length ? {} : { action: { kind: 'settings', section: 'omni', label: trad('Démarrer une instance (Paramètres › OmniRoute)') } });
    for (const i of enabled) {
      const s = i.service || {}, st = s.state || 'unknown', name = i.name || i.id, port = i.port ? trad(' — port {0}', i.port) : '';
      if (st === 'ok') continue;
      if (st === 'starting' || st === 'unknown') { add('inst-' + i.id, name + port, 'info', st === 'starting' ? trad('Démarrage en cours…') : trad('Vérification en cours…')); continue; }
      const err = s.lastLaunchError || s.detail || (st === 'stopped' ? (i.held ? trad('arrêtée volontairement') : !i.autostart ? trad('démarrage automatique désactivé') : trad('arrêtée')) : st);
      const fr = trad.source(err), x = explain(fr) || {}; // décidé sur le texte français d'origine
      const benign = /volontairement|démarrage automatique désactivé/.test(fr);
      add('inst-' + i.id, name + port, benign ? 'warn' : st === 'auth' ? 'warn' : 'error', benign ? trad('Instance {0}.', err) : (x.cause || err), { cause: benign ? '' : x.raw, action: { kind: x.kind === 'key' ? 'settings' : 'start', id: i.id, section: 'omni', label: benign ? trad('Démarrer cette instance') : x.action } });
    }
  }
  // Clés : normales par instance activée, éphémères vérifiées
  const provs = (keys.providers || []).filter(p => p.family === 'omniroute' || p.id === 'omniroute');
  const keyOf = id => (keys.keys || []).filter(k => k.providerId === id && k.enabled && k.status !== 'invalid').length;
  const ephOf = id => (keys.ephemeralKeys || []).filter(k => k.providerId === id && k.enabled !== false && k.noLogVerifiedAt).length;
  const enabledProvs = provs.filter(p => p.enabled !== false);
  const noKey = enabledProvs.filter(p => !keyOf(p.id));
  if (enabledProvs.length) add('keys', trad('Clés d’accès'), noKey.length ? (noKey.length === enabledProvs.length ? 'error' : 'warn') : 'ok', noKey.length ? trad('Sans clé active : {0}.', noKey.map(p => p.label || p.id).join(', ')) : trad('Chaque instance activée a une clé (chiffrée {0}).', portable || env.chiffrement === 'fichier' ? trad('avec une clé locale') : linux ? trad('par le trousseau') : trad('par Windows')), noKey.length ? { action: { kind: 'settings', section: 'omni', label: trad('Ajouter la clé de l’instance (Paramètres › OmniRoute)') } } : {});
  const withKey = enabledProvs.filter(p => keyOf(p.id)), noEph = withKey.filter(p => !ephOf(p.id));
  if (withKey.length) add('ephemeral', trad('Discussions éphémères'), noEph.length ? 'warn' : 'ok', noEph.length ? trad('Clé éphémère (sans journal) non vérifiée pour : {0} — ces instances sont ignorées par les discussions éphémères.', noEph.map(p => p.label || p.id).join(', ')) : trad('Clé éphémère vérifiée pour chaque instance (aucun journal de contenu).'), noEph.length ? { action: { kind: 'ephemeral', label: trad('Créer / vérifier les clés éphémères') } } : {});
  // Dossier de données inscriptible
  if (dataDir) {
    let w = false; try { fsImpl.mkdirSync(dataDir, { recursive: true }); const f = path.join(dataDir, '.ecriture-test'); fsImpl.writeFileSync(f, 'ok'); fsImpl.unlinkSync(f); w = true; } catch {}
    add('data', trad('Dossier de données'), w ? 'ok' : 'error', w ? trad('Inscriptible : {0}', dataDir) : trad('Impossible d’écrire dans {0} (conversations et réglages ne seraient pas enregistrés).', dataDir), w ? {} : { action: { kind: 'info', label: trad('Vérifiez les droits du dossier ou l’antivirus.') } });
  }
  // Dossier des projets
  if (projectsBase) { let e = false; try { e = fsImpl.statSync(projectsBase).isDirectory(); } catch {} add('projects', trad('Dossier des projets'), e ? 'ok' : 'warn', e ? projectsBase : trad('Introuvable : {0} — le mode Projet ne pourra pas parcourir vos dossiers.', projectsBase)); }
  // Fichiers de configuration (magasin)
  const bad = (configHealth || []).filter(x => x && x.health && x.health.state && x.health.state !== 'ok');
  add('config', trad('Réglages enregistrés'), bad.length ? 'warn' : 'ok', bad.length ? bad.map(x => x.ns + ' : ' + ({ corrupt: trad('fichier illisible (valeurs par défaut utilisées, copie mise de côté)'), 'recovered-from-backup': trad('restauré depuis la copie de secours'), 'future-version': trad('écrit par une version plus récente (lecture seule)'), 'migration-failed': trad('mise à jour du format impossible (valeurs par défaut)') }[x.health.state] || x.health.state)).join(' ; ') : trad('Tous lisibles.'));
  const worst = out.some(c => c.state === 'error') ? 'error' : out.some(c => c.state === 'warn') ? 'warn' : 'ok';
  return { at: new Date().toISOString(), state: worst, checks: out, problems: out.filter(c => c.state === 'error' || c.state === 'warn').length };
}

module.exports = { diagnose, explain, KNOWN };
