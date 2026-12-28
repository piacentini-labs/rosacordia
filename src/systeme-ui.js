// ===== Libellés exacts selon le système (Windows, Linux) et le mode (installé, portable) =====
// Chargé en premier. Sans processus principal (tests, aperçu) : libellés Windows installés, comme en 0.1.0.
(() => {
  const trad = globalThis.trad || Object.assign((s, ...a) => s.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[i]) : m)), { source: t => t, regle: r => r, msg: t => t, demande: () => null });
  const e = (window.api && window.api.env) || {}, linux = e.plateforme === 'linux', portable = e.mode === 'portable', c = e.chiffrement;
  window.SYS = {
    linux, portable,
    cles: portable || c === 'fichier' ? (portable ? trad('avec la clé locale de ce dossier portable') : trad('avec une clé locale lisible par vous seul')) : linux ? trad('par le trousseau de votre session') : trad('par Windows'),
    clesDetail: portable ? trad('chiffrées avec une clé rangée dans « Donnees-personnelles » : ne partagez jamais ce dossier')
      : c === 'fichier' ? trad('chiffrées avec une clé locale lisible par votre seul compte (aucun trousseau de bureau détecté)') : linux ? trad('chiffrées par le trousseau de votre session') : trad('chiffrées par Windows (DPAPI, liées à votre session)'),
    ocr: linux ? trad('OCR du système (Tesseract)') : trad('OCR Windows'), voix: linux ? trad('voix du système hors ligne') : trad('voix de Windows hors ligne')
  };
})();
