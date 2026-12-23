// Demandes écrites en anglais : reconnues seulement quand l'interface est en anglais ; en français, décisions strictement identiques à avant.
const path = require('path'), fs = require('fs'), vm = require('vm');
const SRC = process.env.SRC || path.resolve(__dirname, '..', '..', 'src');
const I = require(path.join(SRC, 'i18n.js')), R = require(path.join(SRC, 'demandes.js')), { trad } = I;
let ko = 0; const ok = (c, m) => { console.log((c ? '  ✔ ' : '  ✘ ECHEC: ') + m); if (!c) ko++; };
const lire = f => JSON.parse(fs.readFileSync(path.join(SRC, 'langues', f + '.json'), 'utf8')), en = f => { I.definir('en', lire('en'), lire('en-messages')); try { return f(); } finally { I.definir('fr'); } };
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
console.log(ko ? '\nECHECS : ' + ko : '\nOK'); process.exit(ko ? 1 : 0);
