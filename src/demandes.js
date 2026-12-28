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
  // Allemand : verbe en tête (« erstelle ein Bild », « erstellen Sie ein Bild ») ou à la fin (« kannst du ein Bild erstellen »). \b ignore ä, ö, ü et ß : bornes explicites là où il le faut.
  const DE_VERBE = '(?:generier(?:e|en)?|erstell(?:e|en)?|erzeug(?:e|en)?|mach(?:e|en)?|zeichn(?:e|en)|mal(?:e|en)?|entwirf|entwerfen|gestalt(?:e|en)|produzier(?:e|en)?|gib mir|geben Sie mir|zeige? mir(?!,)|zeigen Sie mir(?!,))', DE_FIN = '(?:erstellen|machen|generieren|erzeugen|zeichnen|malen|entwerfen|gestalten|produzieren)';
  const deMedia = noms => '\\b' + DE_VERBE + '\\b[^.?!\\n]{0,40}\\b(' + noms + ')(?![\\wß-ÿ])|\\b(?:kannst|könntest|würdest|willst|können|könnten|würden) (?:du|Sie|ihr)\\b[^.?!\\n]{0,60}\\b(' + noms + ')(?![\\wß-ÿ])[^.?!\\n]{0,60}\\b' + DE_FIN + '\\b';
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
    },
    de: {
      video: new RegExp(deMedia('(?:Kurz|Erklär)?videos?|(?:Video)?clips?|Animation(?:en)?|(?:Kurz|Trick)?films?|(?:Kurz|Trick)?filme'), 'i'),
      image: new RegExp(deMedia('(?:Hintergrund|Titel|Profil)?bild(?:er)?|Illustration(?:en)?|Abbildung(?:en)?|Fotos?|Zeichnung(?:en)?|Logos?|Posters?|Plakate?|Porträts?|Gemälde|Hintergr(?:und|ünde)|Skizzen?|Banners?') + '|^\\s*(Bild|Foto|Zeichnung|Illustration)\\s*:', 'i'),
      nonImage: /\b(code|quellcode|skript|script|funktion|svg|css|html|komponente|klasse|docker|container|website|webseite)\b/i,
      voix: /\b(lies|lesen Sie)\b[^.?!\n]{0,60}\bvor\b(?=[\s.!?]*$)|\b(lies|lesen Sie|sag|sage|sagen Sie|sprich|sprechen Sie)\b[^.?!\n]{0,40}\blaut\b|\b(vorlesen|Sprachsynthese)\b/i,
      audio: /\btranskribier(e|en|st)?\b|\bTranskription (von|der|des)\b/i,
      avatar: /\b(sprechende[nrs]?|animierte[nrs]?) Avatar\b/i,
      web: /\b(heute|heutige[nrs]?|diese[nrs]? (Woche|Monat|Jahr)|kürzlich|neueste[nrs]?|derzeit|momentan|aktuell(e|en|er|es)?|Nachrichten (von|aus|über|zu)|Wetter(bericht|vorhersage)?(?= (in|im|am|auf|für|von)\b)|Wechselkurs|Börsenkurs|Aktienkurs|Preis (von|für)|Preise|such(e|en)? .{0,80}(im |in )?(internet|netz|web|online|google)|im (internet|netz|web)|online|offizielle[nr]? (web)?(site|seite)|Quellen?|wer (hat|gewann) .{0,40}(gewonnen)?|Ergebnisse? (von|vom|der|des))\b/i,
      question: /\?|^(was|wie|warum|wieso|weshalb|welche[nmrs]?|wer|wann|wo)\b|\b(was|wie|warum|welche[nmrs]?|vergleich(e|en)?|analysier(e|en)?|erklär(e|en)?|erläuter(e|n)|zähl(e|en)? .{0,40} auf|fass(e|en)? .{0,60} zusammen)\b/i,
      banal: /^(hi|hallo|hey|guten (tag|morgen|abend)|danke( schön| sehr| dir| ihnen)?|vielen dank|super|toll|perfekt|okay|ok|gut|prima|alles klar|klar|tschüss|auf wiedersehen)[\s!.,]*$/i,
      approfondie: /\b(gründlich|eingehend|ausführlich|umfassend|vollständig|detailliert|vertieft|tiefgehend|tiefgreifend)e[nrs]? (Recherche|Studie|Analyse|Untersuchung|Übersicht|Suche)\b|\bStand der (Technik|Forschung|Dinge)\b|\bLiteratur(recherche|studie|übersicht)\b/i,
      consigne: /\b(kannst|könntest|würdest|willst|können|könnten|würden) (du|Sie|ihr)\s+(mir\s+)?|\bbitte\b|\b(mach|mache|machen Sie|erstell|erstelle|erstellen Sie|führ|führe|führen Sie) (mal )?(eine[nr]?|ein)\b|\b(suche?|suchen Sie|recherchiere|recherchieren Sie|schau) (mal )?(nach\b)?|\bim (internet|netz|web)\b|\bonline\b|\b(durchführen|durch|machen|suchen|recherchieren|erstellen)\b(?=[\s.!?]*$)/gi,
      preposition: /^\s*(über|zu|zum|zur|nach|bezüglich|betreffend)\s+/i,
      developpement: /\b(offizielle[nr]? (Doku|Dokumentation|API)|Dokumentation|(neueste|aktuelle|letzte|stabile|lts)[nr]?[- ]?(Version|Release)|release ?notes|Versionshinweise|veraltet(e|en|er|es)?|kompatib(el|ilität)|Browserunterstützung|Schwachstellen?|Sicherheitslücken?|(aktuelle[nr]?) best practices)\b/i,
      donnees: /\b(Statistik(en)?|(aktuelle|offizielle|wichtigste|neueste)n? (Zahlen|Daten|Angaben)|Bibliogra(ph|f)ie|(aktuelle|offizielle)n? (Referenzen|Verweise|Belege)|(prüf|überprüf|kontrollier)(e|en)? (Sie )?(die|diese) (Fakten|Informationen|Angaben|Zahlen|Daten)|Fakten-?check)\b|(?<![\wß-ÿ])überprüf(e|en)? (Sie )?(die|diese) (Fakten|Informationen|Angaben|Zahlen|Daten)\b/i,
      aveugle: /\bich (kann|bin nicht in der Lage|habe nicht die Möglichkeit)\b[^.\n]{0,60}\b(Bild(er|es)?|Fotos?|Anh(ang|änge)|Screenshots?|Bildschirmfotos?)\b[^.\n]{0,40}(?<![\wß-ÿ])(sehen|ansehen|anzeigen|öffnen|betrachten|analysieren|anschauen)\b|\bes ist mir nicht möglich\b[^.\n]{0,40}\b(Bild(er)?|Fotos?|Anh(ang|änge)|Screenshots?)\b/i,
      retiens: /^\s*(?:\/(?:gedächtnis|gedaechtnis|merken)|(?:bitte\s+)?(?:merke? dir|merken Sie sich)(?:\s+bitte)?(?=\s*,?\s*dass\b|\s*[:,-])(?:\s*,?\s*dass\b)?|(?:bitte\s+)?(?:vergiss|vergessen Sie) nicht\s*,?\s*dass\b|(?:notiere?|notiz) für später(?:\s*,?\s*dass\b)?)\s*[:,-]?\s*([\s\S]{3,})$/i,
      preference: /\b(bevorzug(e|en|t)|Vorlieben?|Präferenz(en)?|immer|nie|niemals|ich mag|lieber|am liebsten|antwort(e|en)? (auf|immer))\b/i,
      decision: /\b(beschlossen|entschieden|Entscheidung(en)?|Beschl(uss|üsse)|wir (verwenden|nutzen|benutzen|behalten|bleiben bei)|gewählte Option)\b/i,
      objectif: /\b(Ziele?|Zielen|Zielsetzung(en)?|bis (Ende|zum Ende|nächste[nrs]?))\b/i,
      fichier: /\b(Datei(en)?|Dokumente?n?|Ordnern?|Ordner|Pfade?)\b/i,
      tache: /\b(zu (tun|erledigen)|Aufgaben?|nächste[nr]? Schritte?|noch (offen|zu)|steht noch aus|muss noch)\b/i,
      atelier: /^\s*\/werkstatt\b[\s:,-]*/i,
      atelierRecherche: /\b(recherch\w*|such(e|en)?|Quellen?|internet|online|web|Nachrichten|ergänz(e|en)?|fehlend(e|en|er|es)?|prüf(e|en)?|verifizier(e|en)?|Stand der (Technik|Forschung|Dinge)|vergleich(e|en)?|aktuell(e|en|er|es)?|neueste[nrs]?)\b|(?<![\wß-ÿ])überprüf(e|en)?\b/i,
      atelierImage: /\b(illustr\w*|bebildert\w*|Bild(er|ern)?|Schemata|Schemas?|Diagramme?n?|Zeichnung(en)?|Fotos?|Posters?|Plakate?|Infografik(en)?)\b/i,
      atelierAudio: /\b(Audio(version|fassung|datei)?|Stimme|anhören|Podcasts?|laut|vorlesen|gesprochene (Version|Fassung)|Hörfassung|Erzählstimme)\b/i,
      atelierDocument: /\b(produzier|generier|erstell|erzeug|mach|schreib|verfass|bereit|exportier|liefer)(?:e|en|ere|n)?\b\s+(?:Sie\s+)?(?:mir\s+)?(?:eine[nr]?|ein|das|den|die)?\s*(?:[\wß-ÿ]+\s+)?(?:Dokument|Bericht|Datei|Protokoll)\b|\b(?:in|im|als|nach|Format|Version|Datei)\s+(?:word|pdf|docx|odt|opendocument)\b/i,
      scenes: /\b(\d)\s*(?:Szenen?|Einstellungen|Aufnahmen|Bildern?|Bilder)\b/i,
      urgent: /\b(sofortige|schnelle|direkte|kurze) Antwort\b|\bantwort(e|en)?( Sie)?( mir)? (jetzt|sofort|direkt|gleich)\b|\bhör(e|en)?( Sie)? auf\b|\bohne etwas (auszuführen|zu (testen|prüfen|ändern|überprüfen))\b/i,
      demandeInfo: /\?|\bwas (ist|sind|macht|machen|bedeutet|tut)\b|\b(erklär(e|en)?|erläuter(e|n)|beschreib(e|en)?|fass(e|en)?|erzähl(e|en)?|(zeig|sag)(e|en)?( Sie)? mir)\b|^(wie|warum|wieso|wo|wozu|wofür|welche[nmrs]?|wer)\b/i,
      action: /\b(erstell(e|en)?|mach(e|en)?|bau(e|en)?|beheb(e|en)?|reparier(e|en)?|korrigier(e|en)?|lös(e|en)?|bearbeit(e|en)|modifizier(e|en)?|füg(e|en)?|hinzufügen|schreib(e|en)?|implementier(e|en)?|generier(e|en)?|refaktorier(e|en)?|lösch(e|en)?|entfern(e|en)?|installier(e|en)?|entwick(le|eln|el)|verbesser(e|n)|pass(e|en)? .{0,40} an|anpassen|such(e|en)?|find(e|en))\b|(?<![\wß-ÿ])änder(e|n)\b/i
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
    },
    de: {
      multimodal: 'Bild(?:er|ern)?|Screenshots?|Bildschirmfotos?|Schemata|Diagramme?|Zeichnung(?:en)?|Fotos?|Videos?|Posters?|gescannte?[nrs]?',
      coding: 'programmier\\w*|Programme?|Funktion(?:en)?|Bugs?|Fehler|debuggen|Skripte?|Scripts?|entwick\\w*|implementier\\w*|Klassen?|Methoden?|Variablen?|kompilier\\w*|Algorithm(?:us|en)|Bibliothek(?:en)?|Syntax|Webseite|Website',
      research: 'Analysen?|Vergleich\\w*|Zusammenfassung(?:en)?|Studien?|Berichte?|Quellen|gründliche?[nrs]?|Bewertung(?:en)?|bewerte\\w*|Vorteile?n?|Nachteile?n?|Trends?|Statistik(?:en)?|warum|erklär\\w*|Geschichte'
    }
  };
  const code = () => (trad.code ? trad.code() : 'fr');
  /** Résultat de la règle (comme RegExp.exec) dans la langue de l'interface ; null en français ou si rien ne correspond. */
  trad.demande = (nom, texte) => { const r = (REGLES[code()] || {})[nom]; if (!r) return null; r.lastIndex = 0; return r.exec(String(texte || '')); };
  trad.regleDe = nom => (REGLES[code()] || {})[nom] || null;
  trad.mots = profil => (MOTS[code()] || {})[profil] || '';
  if (typeof module === 'object' && module.exports) module.exports = { REGLES, MOTS, noms: Object.keys(REGLES.en) };
})(typeof globalThis !== 'undefined' ? globalThis.trad : null);
