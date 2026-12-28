// Demandes écrites en anglais : reconnues seulement quand l'interface est en anglais ; en français, décisions strictement identiques à avant.
const path = require('path'), fs = require('fs'), vm = require('vm');
const SRC = process.env.SRC || path.resolve(__dirname, '..', '..', 'src');
const I = require(path.join(SRC, 'i18n.js')), R = require(path.join(SRC, 'demandes.js')), { trad } = I;
let ko = 0; const ok = (c, m) => { console.log((c ? '  ✔ ' : '  ✘ ECHEC: ') + m); if (!c) ko++; };
const lire = f => JSON.parse(fs.readFileSync(path.join(SRC, 'langues', f + '.json'), 'utf8')), dans = (c, f) => { I.definir(c, lire(c), lire(c + '-messages')); try { return f(); } finally { I.definir('fr'); } }, en = f => dans('en', f);
const { detectCategory } = require(path.join(SRC, 'engine-registry.js')), { parseRemember } = require(path.join(SRC, 'project-memory.js'));
const A = require(path.join(SRC, 'atelier.js')), V = globalThis.videoMakerLib || require(path.join(SRC, 'video-maker.js')), MR = require(path.join(SRC, 'model-router.js'));
const M = fs.readFileSync(path.join(SRC, 'chat-media.js'), 'utf8'), a = M.indexOf('  const WEB_CUE'), b = M.indexOf('  // Contenu du message utilisateur');
const CM = vm.runInNewContext('(() => {' + M.slice(a, b) + 'return { wantsWeb, wantsDeep, cleanSearchQuery, looksBlind }; })()', { trad });
const S = fs.readFileSync(path.join(SRC, 'renderer.js'), 'utf8'), i = S.indexOf('function isQuickQuestion'), rapide = vm.runInNewContext('(' + S.slice(i, S.indexOf('\n}', i) + 2) + ')', { trad });

console.log('[1] Français : rien ne change');
for (const n of R.noms) if (trad.demande(n, 'Create a picture today? remember that x')) ok(false, 'règle « ' + n + ' » active en français');
ok(trad.mots('coding') === '' && trad.code() === 'fr' && trad.langueIA() === 'français', 'aucune règle ni aucun mot ajouté quand l’interface est en français');
const F = [['Génère une image de chat', 'image'], ['Crée une vidéo de 4 scènes sur la mer', 'video'], ['Lis ce texte à voix haute', 'voice'], ['Transcris cet enregistrement', 'audio'], ['Bonjour', 'text'], ['Crée le code svg d’un logo', 'text']];
ok(F.every(([t, c]) => detectCategory(t) === c), 'catégories françaises inchangées');
ok(F.every(([t, c]) => en(() => detectCategory(t)) === c), 'les demandes françaises restent comprises quand l’interface est en anglais');

console.log('[2] Images, vidéos, voix');
const E = [['Paint me some pictures of a cat', 'image'], ['Design a poster for a concert', 'image'], ['Make a short movie about the sea', 'video'], ['Create 3 videos about bees', 'video'], ['Read this text aloud', 'voice'], ['Transcribe this recording', 'audio'],
  ['Create a talking avatar', 'avatar'], ['Hello, how are you?', 'text'], ['Write a function that creates images', 'text'], ['Create a Docker image for my app', 'text'], ['Show me the difference between two lists', 'text'], ['Explain how films are made', 'text']];
for (const [t, c] of E) { const r = en(() => detectCategory(t)); ok(r === c, '« ' + t + ' » → ' + c + (r === c ? '' : ' (obtenu : ' + r + ')')); }
ok(en(() => !!trad.demande('scenes', 'a video of 5 shots')) && !trad.demande('scenes', 'a video of 5 shots'), 'nombre de scènes en anglais');

console.log('[3] Recherche sur Internet');
const w = (t, o) => en(() => CM.wantsWeb(t, o)).on;
ok(w('What is the weather in Brussels this week?') && w('Search the internet for heat pumps') && w('Who won the match?') && w('Find the price of copper online'), 'questions d’actualité et demandes explicites');
ok(!w('Thank you') && !w('Write a poem about autumn leaves') && !w('Translate this sentence into Spanish'), 'aucune recherche inutile');
ok(w('Compare these two methods for me', { modeCaps: ['search'] }) && w('Is this library compatible with Node 24? check the release notes', { modeCaps: ['code'] }) && w('Check the facts in this paragraph', { modeCaps: ['pdf'] }), 'Modes IA avec recherche');
ok(!en(() => CM.wantsWeb('latest news', { ephemeral: true })).on, 'jamais automatique en discussion éphémère');
ok(en(() => CM.wantsDeep('Do an in-depth study of tides', { on: true })) && !CM.wantsDeep('Do an in-depth study of tides', { on: true }), 'recherche approfondie');
const q = en(() => CM.cleanSearchQuery('Can you please do an in-depth research about heat pumps in cold climates')); ok(/^heat pumps in cold climates$/i.test(q), 'consignes retirées de la requête : « ' + q + ' »');
ok(en(() => CM.looksBlind('I’m sorry, but I am unable to view the image.')), 'réponse « je ne vois pas l’image » reconnue');

console.log('[4] Mémoire, Atelier, agent');
const re = t => en(() => parseRemember(t)), K = [['Remember that I prefer short answers', 'préférence'], ['Remember: we decided to use SQLite', 'décision'], ['Don’t forget that the goal is June', 'objectif'], ['/remember the next step is testing', 'tâche'], ['Please remember that the sky is blue', 'note']];
for (const [t, k] of K) ok((re(t) || {}).kind === k, '« ' + t + ' » → ' + k + ' ' + JSON.stringify((re(t) || {}).text));
ok(re('Do you remember that day?') === null && re('Remember when we met') === null && parseRemember('Remember that x is y') === null, 'une phrase ordinaire n’est pas mémorisée ; rien en français');
ok(en(() => A.isCommand('/workshop Analyse this')) && !A.isCommand('/workshop Analyse this') && en(() => A.goalOf('/workshop: Analyse this')) === 'Analyse this' && en(() => A.isCommand('/atelier x')), 'commande /workshop');
const types = en(() => A.planFor('Compare the options, write an illustrated report in PDF and a podcast', { docs: 1 })).map(s => s.type).join(); ok(types === 'documents,recherche,redaction,image,audio,document,verification', 'plan de l’Atelier : ' + types);
ok(en(() => rapide('What is this software for?')) && en(() => rapide('Explain the folder structure')) && !en(() => rapide('Can you fix the login page?')) && !en(() => rapide('Create a page')), 'question rapide ou travail à faire');
ok(en(() => MR.classifyTask('Why does this algorithm fail to compile?').id) === 'coding' && en(() => MR.classifyTask('Give me a summary with the advantages').id) === 'research', 'profil de tâche');
ok(/narrée en français sur/.test(V.storyboardPrompt('x', 4)) && /narrée en anglais sur/.test(en(() => V.storyboardPrompt('x', 4))), 'scénario vidéo dans la langue de l’interface');

// Autres langues : mêmes vérifications, une fiche par langue.
const FICHES = {
  nl: {
    cat: [['Genereer een afbeelding van een kat', 'image'], ['Kun je een tekening van een huis maken?', 'image'], ['Teken een logo voor mijn winkel', 'image'], ['Maak een korte film over de zee', 'video'], ['Kunt u een video over bijen maken?', 'video'], ['Lees deze tekst hardop', 'voice'], ['Lees dit bericht voor', 'voice'], ['Transcribeer deze opname', 'audio'],
      ['Maak een sprekende avatar', 'avatar'], ['Hallo, hoe gaat het?', 'text'], ['Schrijf een functie die afbeeldingen maakt', 'text'], ['Maak een Docker image voor mijn app', 'text'], ['Toon me het verschil tussen twee lijsten', 'text'], ['Leg uit hoe films worden gemaakt', 'text'], ['Lees dit document en vat het samen', 'text']],
    web: ['Wat is het weer in Brussel deze week?', 'Zoek op internet naar warmtepompen', 'Wie heeft de wedstrijd gewonnen?', 'Zoek de prijs van koper online'], sansWeb: ['Dank je wel', 'Schrijf een gedicht over herfstbladeren', 'Vertaal deze zin naar het Spaans'],
    modes: [['Vergelijk deze twee methodes voor mij', 'search'], ['Is deze bibliotheek compatibel met Node 24? bekijk de release notes', 'code'], ['Controleer de feiten in deze alinea', 'pdf']],
    approfondie: 'Doe een diepgaand onderzoek over warmtepompen in koude klimaten', requete: /^warmtepompen in koude klimaten$/i, aveugle: 'Het spijt me, maar ik kan de afbeelding niet bekijken.',
    memoire: [['Onthoud dat ik korte antwoorden verkies', 'préférence'], ['Onthoud: we hebben besloten SQLite te gebruiken', 'décision'], ['Vergeet niet dat het doel juni is', 'objectif'], ['/onthoud de volgende stap is testen', 'tâche'], ['Onthoud dat de lucht blauw is', 'note']], sansMemoire: 'Onthoud je die dag nog?',
    atelier: ['/werkplaats Analyseer dit', 'Analyseer dit'], plan: 'Vergelijk de opties, schrijf een geïllustreerd verslag in pdf en een podcast', scenes: 'een video van 5 scènes',
    rapide: ['Waarvoor dient deze software en wat doet hij?', 'Leg de mappenstructuur uit'], travail: ['Kun je de loginpagina herstellen?', 'Maak een pagina'], profils: [['Waarom geeft dit algoritme fouten bij het compileren?', 'coding'], ['Geef me een samenvatting met de voordelen', 'research']], ia: 'néerlandais'
  },
  de: {
    cat: [['Erstelle ein Bild von einer Katze', 'image'], ['Erstellen Sie bitte ein Foto von einem See', 'image'], ['Kannst du eine Zeichnung von einem Haus machen?', 'image'], ['Zeichne ein Logo für meinen Laden', 'image'], ['Mach einen kurzen Film über das Meer', 'video'], ['Könnten Sie ein Video über Bienen erstellen?', 'video'], ['Lies diesen Text laut', 'voice'], ['Lesen Sie diese Nachricht vor', 'voice'], ['Transkribiere diese Aufnahme', 'audio'],
      ['Erstelle einen sprechenden Avatar', 'avatar'], ['Hallo, wie geht es dir?', 'text'], ['Schreibe eine Funktion, die Bilder erstellt', 'text'], ['Erstelle ein Docker-Image für meine App', 'text'], ['Zeig mir den Unterschied zwischen zwei Listen', 'text'], ['Zeig mir, wie man Bilder speichert', 'text'], ['Erkläre, wie Filme gemacht werden', 'text'], ['Lies dieses Dokument und fasse es zusammen', 'text']],
    web: ['Wie ist das Wetter in Berlin diese Woche?', 'Suche im Internet nach Wärmepumpen', 'Wer hat das Spiel gewonnen?', 'Suchen Sie den Preis von Kupfer online'], sansWeb: ['Danke schön', 'Schreibe ein Gedicht über Herbstlaub', 'Übersetze diesen Satz ins Spanische'],
    modes: [['Vergleiche diese beiden Methoden für mich', 'search'], ['Ist diese Bibliothek mit Node 24 kompatibel? Sieh dir die Versionshinweise an', 'code'], ['Überprüfe die Fakten in diesem Absatz', 'pdf']],
    approfondie: 'Mache eine gründliche Recherche über Wärmepumpen in kalten Klimazonen', requete: /^Wärmepumpen in kalten Klimazonen$/i, aveugle: 'Es tut mir leid, aber ich kann das Bild nicht öffnen.',
    memoire: [['Merke dir, dass ich kurze Antworten bevorzuge', 'préférence'], ['Merken Sie sich: Wir haben beschlossen, SQLite zu verwenden', 'décision'], ['Vergiss nicht, dass das Ziel Juni ist', 'objectif'], ['/merken der nächste Schritt ist das Testen', 'tâche'], ['Merk dir, dass der Himmel blau ist', 'note']], sansMemoire: 'Merkst du dir diesen Tag?',
    atelier: ['/werkstatt Analysiere das', 'Analysiere das'], plan: 'Vergleiche die Optionen, schreibe einen illustrierten Bericht als PDF und einen Podcast', scenes: 'ein Video mit 5 Szenen',
    rapide: ['Wofür ist diese Software und was macht sie?', 'Erkläre die Ordnerstruktur'], travail: ['Kannst du die Anmeldeseite reparieren?', 'Erstelle eine Seite', 'Ändere die Farbe der Schaltfläche'], profils: [['Warum gibt dieser Algorithmus beim Kompilieren Fehler?', 'coding'], ['Gib mir eine Zusammenfassung mit den Vorteilen', 'research']], ia: 'allemand'
  }
};
for (const l of I.LANGUES.filter(l => !['fr', 'en'].includes(l.code))) {
  const f = FICHES[l.code], ici = g => dans(l.code, g), verif = (liste, g, m) => { const r = liste.filter(x => !ici(() => g(x))); ok(!r.length, l.nom + ' : ' + m + (r.length ? ' ' + JSON.stringify(r) : '')); };
  console.log('[5] ' + l.nom); if (!f) { ok(false, 'aucune fiche de test pour ' + l.code); continue; }
  ok(R.noms.every(n => R.REGLES[l.code][n] instanceof RegExp) && Object.keys(R.REGLES[l.code]).length === R.noms.length && R.MOTS[l.code], l.nom + ' : aucune règle manquante');
  verif(f.cat, ([t, c]) => detectCategory(t) === c, 'images, vidéos, voix et demandes ordinaires'); verif(F, ([t, c]) => detectCategory(t) === c, 'demandes françaises toujours comprises');
  verif(f.web, t => CM.wantsWeb(t).on, 'recherche quand il le faut'); verif(f.sansWeb, t => !CM.wantsWeb(t).on, 'pas de recherche inutile'); verif(f.modes, ([t, c]) => CM.wantsWeb(t, { modeCaps: [c] }).on, 'Modes IA avec recherche');
  verif([f.approfondie], t => CM.wantsDeep(t, { on: true }), 'recherche approfondie'); const r = ici(() => CM.cleanSearchQuery(f.approfondie)); ok(f.requete.test(r), l.nom + ' : requête nettoyée « ' + r + ' »'); verif([f.aveugle], t => CM.looksBlind(t), 'image non vue');
  verif(f.memoire, ([t, k]) => (parseRemember(t) || {}).kind === k, 'mémoire et type d’élément'); verif([f.sansMemoire], t => parseRemember(t) === null, 'phrase ordinaire non mémorisée'); ok(f.memoire.every(([t]) => parseRemember(t) === null), l.nom + ' : rien en français');
  verif([f.atelier], ([t, g]) => A.isCommand(t) && A.goalOf(t) === g && A.isCommand('/atelier x'), 'commande de l’Atelier'); const p = ici(() => A.planFor(f.plan, { docs: 1 })).map(s => s.type).join(); ok(p === 'documents,recherche,redaction,image,audio,document,verification', l.nom + ' : plan ' + p);
  verif([f.scenes], t => (trad.demande('scenes', t) || [])[1] === '5', 'nombre de scènes'); verif(f.rapide, t => rapide(t), 'question rapide'); verif(f.travail, t => !rapide(t), 'travail à faire'); verif(f.profils, ([t, id]) => MR.classifyTask(t).id === id, 'profil de tâche');
  verif([f.ia], ia => V.storyboardPrompt('x', 4).includes('narrée en ' + ia), 'langue du scénario vidéo');
}
console.log(ko ? '\nECHECS : ' + ko : '\nOK'); process.exit(ko ? 1 : 0);
