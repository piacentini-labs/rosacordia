'use strict';
// ===== Reconnaissance des demandes écrites dans la langue de l'interface (processus principal ET interface) =====
// Les règles françaises restent dans chaque module et s'appliquent toujours, inchangées. Ce fichier AJOUTE celles des autres langues, utilisées
// seulement quand l'interface est dans cette langue : en français, trad.demande() rend toujours null.
// Une langue de plus = une entrée de plus ci-dessous (mêmes noms de règles) ; test_demandes.js vérifie qu'aucune règle ne manque.
(function (trad) {
  if (!trad) return;
  const MEDIA = '(?:generate|create|draw|make|produce|design|paint|render|build|give me|show me)';
  const REGLES = {
    en: {
      video: new RegExp('\\b' + MEDIA + '\\b[^.?!\\n]{0,40}\\b(videos?|clips?|animations?|films?|movies?)\\b', 'i'),
      image: new RegExp('\\b' + MEDIA + '\\b[^.?!\\n]{0,40}\\b(images?|pictures?|illustrations?|photos?|drawings?|logos?|posters?|portraits?|paintings?|wallpapers?|sketch(?:es)?|banners?)\\b|^\\s*(image|picture|drawing|illustration)\\s*:', 'i'),
      nonImage: /\b(code|script|function|svg|css|html|component|class|docker|container|website|web page)\b/i,
      voix: /\b(read|say|speak|narrate)\b[^.?!\n]{0,30}\b(aloud|out loud)\b|\bspeech synthesis\b/i,
      audio: /\btranscrib(e|ing)\b|\btranscription of\b/i,
      avatar: /\b(talking|animated) avatar\b/i,
      web: /\b(today|this (week|month|year)|recent(ly)?|latest|newest|right now|currently|current|news|weather|exchange rate|stock price|price of|prices? (today|now)|search (for .{0,80} )?(on |in )?(the )?(internet|web|online|google)|(look|find) .{0,80}(up|online|on the (internet|web))|online|official (web ?)?site|sources?|who won|results? of the)\b/i,
      question: /\?|^(what|how|why|which|who|when|where)\b|\b(what|how|why|which|compare|analy[sz]e|list|explain|summari[sz]e)\b/i,
      banal: /^(hi|hello|hey|thank you|thanks a lot|great|perfect|okay|fine|good|sure|bye)[\s!.,]*$/i,
      approfondie: /\b(in[- ]depth|thorough|comprehensive|detailed|exhaustive|complete) (research|study|analysis|review|search)\b|\bin depth\b|\bstate of the art\b|\bliterature review\b/i,
      consigne: /\b(can|could|would) you\s+(please\s+)?|\bplease\b|\b(do|carry out|conduct|perform|run|make) (an?|some)\b|\b(search|look) (for|up)\b|\b(on|in) the (internet|web)\b|\bonline\b/gi,
      preposition: /^\s*(on|about|regarding|concerning)\s+/i,
      developpement: /\b(official (docs?|documentation|api)|documentation|(latest|current|recent|stable|lts) (version|release)|release notes|obsolete|compatib(le|ility)|browser support|vulnerabilit(y|ies)|security flaw|(current|recent) best practices)\b/i,
      donnees: /\b(statistics?|(recent|official|key|current) (figures?|data|numbers?)|bibliograph(y|ic)|(up[- ]to[- ]date|official) references?|(check|verify) (the|these) (facts?|information|figures?|data)|fact[- ]?check)\b/i,
      aveugle: /\bI (can(no|')t|am (not able|unable) to|do(n't| not) have the ability to) (see|view|open|access|display|analy[sz]e) (the |any |this |your )?(images?|photos?|pictures?|attachments?|screenshots?)/i,
      retiens: /^\s*(?:\/(?:memory|remember)|(?:please\s+)?remember(?=\s+that\b|\s*[:,-])(?:\s+that)?|(?:please\s+)?(?:do not|don['’]t) forget that|note for later(?:\s+that)?)\s*[:,-]?\s*([\s\S]{3,})$/i,
      preference: /\b(I prefer|preferences?|always|never|I like|answers? (in|always)|reply in)\b/i,
      decision: /\b(we (have )?decided|decisions?|we use|we are using|we keep|chosen option|it is decided)\b/i,
      objectif: /\b(goals?|objectives?|aims?|targets?|by (the end|next))\b/i,
      fichier: /\b(files?|documents?|folders?|paths?)\b/i,
      tache: /\b(to ?do|tasks?|next steps?|still to be done|remains to)\b/i,
      atelier: /^\s*\/workshop\b[\s:,-]*/i,
      atelierRecherche: /\b(research|search|look for|sources?|internet|online|web|news|complete|missing|check|verify|state of the art|compare|recent)\b/i,
      atelierImage: /\b(illustrat\w*|images?|visuals?|diagrams?|drawings?|photos?|pictures?|posters?|infographics?)\b/i,
      atelierAudio: /\b(audio|voice|listen|podcast|aloud|spoken version|narrat\w*)\b/i,
      atelierDocument: /\b(produce|generate|create|write|prepare|make|export|deliver)\b\s+(?:me\s+)?(?:a|an|the)?\s*(?:\w+\s+)?(?:document|report|file|minutes)\b|\b(?:in|as an?|to|format|version|file)\s+(?:word|pdf|docx|odt|opendocument)\b/i,
      scenes: /\b(\d)\s*(?:scenes?|shots?|images?|pictures?)\b/i,
      urgent: /\b(immediate|quick) (answer|reply|response)\b|\b(answer|reply)( me)? (now|right away|immediately)\b|\bstop (running|testing|checking)\b|\bwithout (running|testing|checking|changing) anything\b/i,
      demandeInfo: /\?|\bwhat (is|are|does|do)\b|\b(explain|describe|summari[sz]e|tell me|show me)\b|^(how|why|where|which|who)\b/i,
      action: /\b(create|build|fix|repair|modify|edit|add|write|implement|generate|redo|refactor|delete|remove|install|develop|make|improve|put|change|find)\b/i
    }
  };
  // Mots qui orientent le profil de tâche (model-router.js), ajoutés à la liste d'origine.
  const MOTS = {
    en: {
      multimodal: 'pictures?|screen ?shots?|diagrams?|drawings?|videos?|posters?|scanned',
      coding: 'coding|functions|bugs|debugging|scripts?|programs?|programming|develop\\w*|implement\\w*|classes|methods?|variables?|compile\\w*|algorithms?|librar(?:y|ies)|syntax|website',
      research: 'analysis|comparison|summary|summaries|studies|reports?|references?|in[- ]depth|evaluation|assess\\w*|advantages|disadvantages|trends?|statistics|why|explain\\w*|history'
    }
  };
  const code = () => (trad.code ? trad.code() : 'fr');
  /** Résultat de la règle (comme RegExp.exec) dans la langue de l'interface ; null en français ou si rien ne correspond. */
  trad.demande = (nom, texte) => { const r = (REGLES[code()] || {})[nom]; if (!r) return null; r.lastIndex = 0; return r.exec(String(texte || '')); };
  trad.regleDe = nom => (REGLES[code()] || {})[nom] || null;
  trad.mots = profil => (MOTS[code()] || {})[profil] || '';
  if (typeof module === 'object' && module.exports) module.exports = { REGLES, MOTS, noms: Object.keys(REGLES.en) };
})(typeof globalThis !== 'undefined' ? globalThis.trad : null);
