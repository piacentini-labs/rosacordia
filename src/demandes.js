'use strict';
// ===== Reconnaissance des demandes écrites dans la langue de l'interface (processus principal ET interface) =====
// Les règles françaises restent dans chaque module et s'appliquent toujours, inchangées. Ce fichier AJOUTE celles des autres langues, utilisées
// seulement quand l'interface est dans cette langue : en français, trad.demande() rend toujours null.
// Une langue de plus = une entrée de plus ci-dessous (mêmes noms de règles) ; test_demandes.js vérifie qu'aucune règle ne manque.
(function (trad) {
  if (!trad) return;
  const MEDIA = '(?:generate|create|draw|make|produce|design|paint|render|build|give me|show me)';
  // Néerlandais : verbe en tête (« maak een foto ») ou à la fin d'une demande polie (« kun je een foto maken »).
  const NL_VERBE = '(?:genereer|maak|teken|schilder|ontwerp|creëer|produceer|geef me|toon me|laat me)', NL_FIN = '(?:maken|genereren|tekenen|schilderen|ontwerpen|creëren|produceren)';
  const nlMedia = noms => '\\b' + NL_VERBE + '\\b[^.?!\\n]{0,40}\\b(' + noms + ')(?![\\wà-ÿ])|\\b(?:kun|kan|kunt|wil|wilt|zou|zult) (?:je|u|jij)\\b[^.?!\\n]{0,60}\\b(' + noms + ')\\b[^.?!\\n]{0,60}\\b' + NL_FIN + '\\b';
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
    },
    nl: {
      video: new RegExp(nlMedia("video(?:['’]s)?|(?:video)?clips?|animaties?|films?|filmpjes?"), 'i'),
      image: new RegExp(nlMedia("afbeelding(?:en)?|beeld(?:en)?|plaatjes?|illustraties?|foto(?:['’]s)?|tekening(?:en)?|logo(?:['’]s)?|posters?|affiches?|portret(?:ten)?|schilderij(?:en)?|achtergrond(?:en)?|schets(?:en)?|banners?") + '|^\\s*(afbeelding|foto|tekening|illustratie)\\s*:', 'i'),
      nonImage: /\b(code|script|functie|svg|css|html|component|klasse|docker|container|website|webpagina)\b/i,
      voix: /\b(lees|zeg|spreek|vertel)\b[^.?!\n]{0,60}\b(voor|hardop|luidop|uit)\b(?=[\s.!?]*$)|\b(lees|zeg|spreek)\b[^.?!\n]{0,40}\b(hardop|luidop)\b|\b(voorlezen|spraaksynthese)\b/i,
      audio: /\btranscribe(er|ren)\b|\btranscriptie van\b/i,
      avatar: /\b(sprekende|pratende|geanimeerde) avatar\b/i,
      web: /\b(vandaag|(deze|dit) (week|maand|jaar)|recente?|onlangs|laatste nieuws|nieuwste|op dit moment|momenteel|actuele?|huidige|nieuws|weer(bericht)?(?= (in|op|voor|van)\b)|wisselkoers|beurskoers|prijs van|prijzen|zoek .{0,80}(op )?(het )?(internet|web|online|google)|(zoek|vind) .{0,80}\bop\b(?=[\s.!?]*$)|op (het )?(internet|web)|online|officiële (web)?site|bron(nen)?|wie (heeft|won) .{0,40}(gewonnen|won)?|uitslag(en)?( van)?)\b/i,
      question: /\?|^(wat|hoe|waarom|welke?|wie|wanneer|waar)\b|\b(wat|hoe|waarom|welke?|vergelijk|analyseer|som op|leg uit|vat samen|verklaar)\b/i,
      banal: /^(hoi|hallo|hey|dag|goedendag|goedemorgen|goedenavond|dank ?(je|u)( wel)?|bedankt|top|perfect|oké?|goed|prima|zeker|tot ziens|doei)[\s!.,]*$/i,
      approfondie: /\b(diepgaande?|grondige?|uitgebreide?|gedetailleerde?|volledige?|uitvoerige?) (onderzoek|studie|analyse|overzicht|zoekopdracht)\b|\bstand van (de techniek|zaken)\b|\bliteratuur(studie|onderzoek)\b/i,
      consigne: /\b(kun|kan|kunt|wil|wilt|zou) (je|u|jij)\s+|\b(alsjeblieft|alstublieft|aub)\b|\b(doe|voer|maak|verricht) (eens )?(een|wat)\b|\b(zoek|kijk) (eens )?(naar|op)?\b|\bop (het )?(internet|web)\b|\bonline\b|\b(doen|uitvoeren|maken|opzoeken|zoeken)\b(?=[\s.!?]*$)/gi,
      preposition: /^\s*(over|naar|omtrent|betreffende)\s+/i,
      developpement: /\b(officiële (docs?|documentatie|api)|documentatie|(laatste|huidige|recente|stabiele|nieuwste|lts)[- ]?(versie|release)|release ?notes|verouderd|compatib(el|iliteit)|browserondersteuning|kwetsbaarhe(id|den)|beveiligingslek(ken)?|(huidige|recente) best practices)\b/i,
      donnees: /\b(statistiek(en)?|(recente|officiële|belangrijkste|huidige) (cijfers|gegevens|data)|bibliografie|(actuele|officiële) (referenties|verwijzingen)|(controleer|verifieer) (de|deze) (feiten|informatie|cijfers|gegevens)|fact[- ]?check)\b/i,
      aveugle: /\bik (kan|ben niet in staat|heb niet de mogelijkheid)\b[^.\n]{0,60}\b(afbeelding(en)?|foto(['’]s)?|bijlagen?|schermafbeelding(en)?|plaatjes?)\b[^.\n]{0,30}\b(niet|geen)\b[^.\n]{0,20}\b(zien|bekijken|openen|weergeven|analyseren)\b|\bik kan (geen|niet)\b[^.\n]{0,30}\b(afbeelding(en)?|foto(['’]s)?|bijlagen?|schermafbeelding(en)?)\b[^.\n]{0,20}\b(zien|bekijken|openen|weergeven|analyseren)\b|\bik ben niet in staat\b[^.\n]{0,20}\b(afbeelding(en)?|foto(['’]s)?|bijlagen?)\b/i,
      retiens: /^\s*(?:\/(?:geheugen|onthoud)|(?:alsjeblieft\s+)?onthoud(?=\s+dat\b|\s*[:,-])(?:\s+dat)?|vergeet niet dat|(?:noteer|notitie) voor later(?:\s+dat)?)\s*[:,-]?\s*([\s\S]{3,})$/i,
      preference: /\b(verkies|(mijn |ik heb een )?voorkeur(en)?|altijd|nooit|ik hou van|ik heb (liever|graag)|antwoord (in het|altijd))\b/i,
      decision: /\b(we hebben (beslist|besloten)|beslissing(en)?|we gebruiken|we (be)?houden|gekozen optie|er is (beslist|besloten))\b/i,
      objectif: /\b(doel(en|stelling(en)?)?|streefdoel(en)?|tegen (het einde|eind|volgende?))\b/i,
      fichier: /\b(bestand(en)?|document(en)?|map(pen)?|pad(en)?)\b/i,
      tache: /\b(te doen|ta(ak|ken)|volgende stap(pen)?|nog (te|uit te voeren)|moet nog)\b/i,
      atelier: /^\s*\/werkplaats\b[\s:,-]*/i,
      atelierRecherche: /\b(onderzoek|zoek(en)?|opzoeken|bron(nen)?|internet|online|web|nieuws|aanvullen|vul .{0,40} aan|ontbrekende?|controleer|controleren|verifieer|stand van zaken|vergelijk(en)?|recente?)\b/i,
      atelierImage: /\b(illustr\w*|afbeelding(en)?|beeld(en)?|schema(['’]s)?|diagram(men)?|tekening(en)?|foto(['’]s)?|posters?|affiches?|infografiek(en)?)(?![\wà-ÿ])|geïllustreerd/i,
      atelierAudio: /\b(audio(versie)?|stem|beluisteren|podcasts?|hardop|voorlezen|gesproken versie|vertelstem)\b/i,
      atelierDocument: /\b(produceer|genereer|maak|schrijf|bereid|exporteer|lever)\b\s+(?:me\s+|mij\s+)?(?:een|het|de)?\s*(?:[\wà-ÿ]+\s+)?(?:document|rapport|verslag|bestand|notulen)\b|\b(?:in|als(?: een)?|naar|formaat|versie|bestand)\s+(?:word|pdf|docx|odt|opendocument)\b/i,
      scenes: /\b(\d)\s*(?:sc[èe]nes?|shots?|beelden|afbeeldingen)(?![\wà-ÿ])/i,
      urgent: /\b(onmiddellijk|snel|direct) (antwoord)\b|\bantwoord( me)? (nu|meteen|onmiddellijk|direct)\b|\bstop met (uitvoeren|testen|controleren)\b|\bzonder iets (uit te voeren|te (testen|controleren|wijzigen))\b/i,
      demandeInfo: /\?|\bwat (is|zijn|doet|doen|betekent)\b|\b(leg|verklaar|beschrijf|vat|vertel me|toon me)\b|^(hoe|waarom|waar|welke?|wie)\b/i,
      action: /\b(maak|maken|bouw|bouwen|herstel(len)?|repareer|repareren|los .{0,40} op|oplossen|wijzig(en)?|bewerk(en)?|voeg|toevoegen|schrijf|schrijven|implementeer|implementeren|genereer|genereren|refactor|verwijder(en)?|installeer|installeren|ontwikkel(en)?|verbeter(en)?|verander(en)?|pas .{0,40} aan|aanpassen|zoek|zoeken|vind)\b/i
    }
  };
  // Mots qui orientent le profil de tâche (model-router.js), ajoutés à la liste d'origine.
  const MOTS = {
    en: {
      multimodal: 'pictures?|screen ?shots?|diagrams?|drawings?|videos?|posters?|scanned',
      coding: 'coding|functions|bugs|debugging|scripts?|programs?|programming|develop\\w*|implement\\w*|classes|methods?|variables?|compile\\w*|algorithms?|librar(?:y|ies)|syntax|website',
      research: 'analysis|comparison|summary|summaries|studies|reports?|references?|in[- ]depth|evaluation|assess\\w*|advantages|disadvantages|trends?|statistics|why|explain\\w*|history'
    },
    nl: {
      multimodal: 'afbeelding(?:en)?|plaatjes?|schermafbeelding(?:en)?|schema(?:.s)?|diagram(?:men)?|tekening(?:en)?|foto(?:.s)?|video(?:.s)?|posters?|gescande?',
      coding: 'coderen|programmeren|programma(?:.s)?|functies?|bugs?|fouten|debuggen|scripts?|ontwikkel\\w*|implement\\w*|klassen?|methodes?|variabelen?|compil\\w*|algoritmes?|bibliothe(?:ek|ken)|syntaxis|website',
      research: 'analyse|vergelijking|vergelijk|samenvatting|synthese|studies?|rapport(?:en)?|verslag|bronnen|diepgaande?|evaluatie|beoordeel\\w*|voordelen|nadelen|trends?|statistiek(?:en)?|waarom|uitleg|verklaar|geschiedenis'
    }
  };
  const code = () => (trad.code ? trad.code() : 'fr');
  /** Résultat de la règle (comme RegExp.exec) dans la langue de l'interface ; null en français ou si rien ne correspond. */
  trad.demande = (nom, texte) => { const r = (REGLES[code()] || {})[nom]; if (!r) return null; r.lastIndex = 0; return r.exec(String(texte || '')); };
  trad.regleDe = nom => (REGLES[code()] || {})[nom] || null;
  trad.mots = profil => (MOTS[code()] || {})[profil] || '';
  if (typeof module === 'object' && module.exports) module.exports = { REGLES, MOTS, noms: Object.keys(REGLES.en) };
})(typeof globalThis !== 'undefined' ? globalThis.trad : null);
