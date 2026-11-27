/* Victory Hub — traductions. Anglais par défaut, français disponible.
   Ajouter une langue : copier le bloc `en`, traduire, l'ajouter au <select id="cfg-lang">. */
const I18N = {
  en: {
    'nav.home': 'HOME', 'nav.presets': 'PRESETS', 'nav.versions': 'VERSIONS', 'nav.tracker': 'PC TRACKER',
    'nav.logs': 'Log', 'nav.settings': 'Settings',
    'top.install': 'Install a version', 'top.gpu': 'Detected GPU',

    'common.seeAll': 'See all →', 'common.detect': 'Detect', 'common.browse': 'Browse', 'common.browseDots': 'Browse…',
    'common.default': 'Default', 'common.saved': 'Saved', 'common.save': 'Save', 'common.cancel': 'Cancel',
    'common.close': 'Close', 'common.apply': 'Apply', 'common.back': 'Back', 'common.continue': 'Continue',
    'common.refresh': 'Refresh', 'common.install': 'Install', 'common.installed': 'Installed', 'common.yes': 'Yes', 'common.no': 'No',

    'slide.0.k': 'GRAND THEFT AUTO VI', 'slide.0.t': 'Welcome to Vice City.',
    'slide.1.k': 'LEONIDA', 'slide.1.t': 'The Sunshine State is waiting.',
    'slide.2.k': 'JASON & LUCIA', 'slide.2.t': 'One job too many.',
    'slide.3.k': 'GRAND THEFT AUTO VI', 'slide.3.t': 'Launch in one click.',

    'home.changePreset': 'Change preset', 'home.activeProfile': 'ACTIVE PROFILE',
    'home.play': 'Play', 'home.installVersion': 'Install a version', 'home.chooseGame': 'Choose the game folder',
    'home.warnGpu': 'Non-NVIDIA GPU ({gpu}): make sure the installed version supports it.',
    'spec.console': 'Console', 'spec.scale': 'Scale', 'spec.native': 'Native', 'spec.target': 'Target',

    'st.version': 'VERSION', 'st.game': 'GAME FOLDER', 'st.prereq': 'REQUIREMENTS',
    'st.noVersion': 'No version', 'st.installFork': 'Install a VIctory fork',
    'st.notSet': 'Not set', 'st.chooseFolder': 'Choose the game folder',
    'st.shReady': 'Ready', 'st.shTodo': 'To translate', 'st.shReadySub': 'shaders.rpf pre-translated', 'st.shTodoSub': 'Recommended before the first launch',
    'st.missing': '{n} missing', 'st.allSet': 'All set', 'st.unavailable': 'Status unavailable',

    'presets.kicker': 'GRAPHICS QUALITY', 'presets.custom': 'CUSTOM', 'presets.active': 'ACTIVE', 'presets.suggested': 'SUGGESTED',
    'sug.preset': 'Suggested: {preset}', 'sug.apply': 'Apply',
    'sug.reasonFps': '{repo} runs at about {fps} fps on PortWatch', 'sug.reasonGpu': 'best match for your {gpu} GPU',
    'sug.reasonVersion': 'based on your version {repo}', 'sug.noData': 'PortWatch has no fps measure for this version yet',
    'sug.readFrom': 'Read from PortWatch',

    'versions.kicker': 'VICTORY FORKS', 'versions.scan': 'Detect on this PC', 'versions.install': '+ Install',
    'versions.emptyTitle': 'No version installed', 'versions.emptyBody': 'Install a VIctory fork from GitHub or import a folder already on your PC.',
    'versions.shReady': 'Shaders ready', 'versions.shTodo': 'Shaders to do', 'versions.selected': 'SELECTED VERSION',
    'versions.build': 'Build', 'versions.folder': 'Folder', 'versions.ghLoading': 'Fetching GitHub info…', 'versions.ghNone': 'No linked GitHub repository.',
    'versions.ghFail': 'GitHub info unavailable.', 'versions.play': 'Play with this version', 'versions.shRedo': 'Re-translate shaders',
    'versions.shDo': 'Translate shaders', 'versions.update': 'Update', 'versions.uninstall': 'Uninstall',
    'versions.noneFound': 'No new VIctory folder found on this PC.', 'versions.found': 'Found:', 'versions.import': 'Import {name}',
    'versions.prereqGit': 'Git', 'versions.prereqCargo': 'Cargo (Rust)', 'versions.prereqMsvc': 'MSVC Build Tools',

    'sg.title': 'Suggested versions', 'sg.tabTop': 'PortWatch top 3', 'sg.tabForks': 'Popular forks', 'sg.tabSearch': 'GitHub search',
    'sg.hintTop': 'The 3 projects closest to playable on PortWatch, scored the same way as the site.',
    'sg.hintForks': 'The 3 most-starred forks (over 5 stars) of each PortWatch top 3 project.',
    'sg.hintSearch': 'Most-starred GitHub repositories for: {q}',
    'sg.loading': 'Reading PortWatch and GitHub…', 'sg.updated': 'Updated {ago}', 'sg.cached': 'cache', 'sg.offline': 'Offline: showing the last saved list',
    'sg.empty': 'Nothing to suggest right now.', 'sg.error': 'Could not reach PortWatch / GitHub.',
    'sg.forkOf': 'fork of {repo}', 'sg.score': '{score}% on PortWatch', 'sg.fps': '~{fps} fps', 'sg.match': 'Your GPU', 'sg.other': 'Other GPU',
    'sg.rank': '#{n} PortWatch', 'sg.push': 'push {ago}',

    'settings.kicker': 'CONFIGURATION', 'settings.title': 'Settings', 'settings.lang': 'Language',
    'settings.gameDir': 'Game folder (GTA VI)', 'settings.exe': 'Game executable', 'settings.root': 'Hub folder (Root)',
    'settings.queries': 'GitHub searches for suggestions (one per line)', 'settings.rerun': 'Run the setup assistant again', 'settings.rpc': 'Discord Rich Presence (“Playing GTA VI” on your profile)',

    'tr.title': 'PC version tracker', 'tr.official': 'Official page ↗', 'tr.news': 'News', 'tr.patches': 'Rockstar fixes', 'tr.patchNotes': 'Patch notes ↗',
    'tr.updated': 'Updated {date}', 'tr.online': 'online', 'tr.buy': 'Buy on PC', 'tr.notYet': 'Not on PC yet',
    'tr.pending': 'Pending', 'tr.upcoming': 'Upcoming', 'tr.noNews': 'No news.', 'tr.noPatch': 'No fix listed', 'tr.noPatchSub': "Rockstar's patches will show up here as soon as they ship.",

    'pw.open': 'Open in browser ↗',
    'logs.kicker': 'ENGINE OUTPUT', 'logs.title': 'Log', 'logs.clear': 'Clear', 'logs.empty': 'No output yet.',

    'inst.title': 'Install from GitHub', 'inst.known': 'Known repositories', 'inst.custom': '— Custom URL —', 'inst.url': 'GitHub URL',
    'inst.name': 'Local name (optional)', 'inst.confirm': 'I confirm I want to download and compile third-party code on my PC.', 'inst.go': 'Install',
    'uninst.title': 'Uninstall version', 'uninst.keep': 'Keep game saves', 'uninst.go': 'Uninstall', 'uninst.ask': 'Delete “{name}”?',
    'custom.scale': 'Render scale', 'custom.bvh': 'BVH miss (NVIDIA anti-crash)', 'custom.free': 'Free variables (K=V;K=V)',

    'disc.title': 'Before you play',
    'disc.body': 'Victory Hub does not provide the game. <strong>Please buy Grand Theft Auto VI on release day to stay within the law.</strong>',
    'disc.sub': 'Only use a copy of the game you own. Victory Hub is not affiliated with Rockstar Games or Take-Two.',
    'disc.track': 'See PC tracker', 'disc.ok': 'I understand',

    'ob.skip': 'Skip', 'ob.later': 'Later', 'ob.open': 'Open Victory Hub',
    'ob.s0.title': 'Where is the game installed?', 'ob.s0.desc': 'Victory Hub needs the folder that contains <code>game_scarlett_master.exe</code>.',
    'ob.s0.detect': 'Detect automatically',
    'ob.s1.title': 'VIctory versions', 'ob.s1.desc': 'If you already compiled a VIctory fork (folder with <code>Cargo.toml</code>), Victory Hub can import it without rebuilding.',
    'ob.s1.scan': 'Search this PC', 'ob.s1.reco': 'Recommended for your GPU (PortWatch)', 'ob.s1.pick': 'Pick', 'ob.s1.picked': 'Will install',
    'ob.s2.title': 'Pick a preset',
    'ob.s2.desc': 'A preset sets three things: the <b>emulated console</b> (Series S at 1080p or Series X at 4K), the <b>render scale</b> (lower = more fps but a blurrier image) and <b>Smooth Motion</b> (interpolated frames for smoother motion). You can change it any time in Presets, or tune everything yourself with Custom Settings.',
    'ob.s3.title': "You're all set",
    'ob.sum.game': 'Game folder: {dir}', 'ob.sum.noGame': 'Game folder to set in Settings',
    'ob.sum.versions': '{n} VIctory version(s) ready', 'ob.sum.noVersion': 'No version: install a fork from Versions',
    'ob.sum.willInstall': 'Will open the install of {repo}', 'ob.sum.preset': 'Preset: {preset}',
    'ob.scanning': 'Looking for VIctory folders (Cargo.toml)…', 'ob.scanNone': 'No VIctory version found. You can install one from Versions.',
    'ob.already': 'Already imported', 'ob.import': 'Import', 'ob.importing': 'Importing…', 'ob.imported': 'Imported', 'ob.importFail': 'Failed (see log)',

    'detect.searching': 'Looking for {exe}…', 'detect.none': 'Game not found automatically. Use “Browse”.', 'detect.choose': 'Choose', 'detect.selected': 'Selected',

    'boot.loading': 'Loading Victory Hub…', 'boot.launching': 'Launching Grand Theft Auto VI…', 'boot.failed': "The game didn't start.",
    'boot.logs': 'View log',
    'tip.0': 'Tip: translate the shaders before the first launch to avoid stutter.',
    'tip.1': 'Tip: Smooth Motion interpolates frames, great with Performance presets.',
    'tip.2': 'Tip: Series S = 1080p, Series X = 4K. Series S is much lighter.',
    'tip.3': 'Reminder: buy Grand Theft Auto VI as soon as it is out on PC.',
    'tip.4': 'Tip: the log keeps the full VIctory engine output.',

    'op.loading': 'Loading…', 'op.running': 'Working…', 'op.install': 'Installing the fork…', 'op.update': 'Updating…',
    'op.shaders': 'Translating shaders…', 'op.uninstall': 'Uninstalling…', 'op.import': 'Importing…',
    'op.clone': 'Downloading the fork…', 'op.compile': 'Compiling (a few minutes)…', 'op.shadersRun': 'Pre-translating shaders…',
    'log.code': 'Code {code}, see the log', 'log.session': 'Session ended ({time}).',

    'ig.live': 'IN GAME', 'ig.kill': 'Close the game', 'ig.closing': 'Closing…', 'ig.avg': 'avg {avg} fps · min {min} · max {max}', 'ig.wait': 'Waiting for the first measures…',
    'ig.preset': 'Preset', 'ig.console': 'Emulated console', 'ig.scale': 'Render scale', 'ig.gpu': 'GPU', 'ig.cpu': 'CPU',
    'ig.mem': 'Game memory', 'ig.ram': 'Free RAM', 'ig.version': 'VIctory version', 'ig.folder': 'Game folder', 'ig.on': 'On', 'ig.off': 'Off',

    'time.now': 'just now', 'time.min': '{n} min ago', 'time.h': '{n} h ago', 'time.d': '{n} d ago'
  },

  fr: {
    'nav.home': 'ACCUEIL', 'nav.presets': 'PRESETS', 'nav.versions': 'VERSIONS', 'nav.tracker': 'SUIVI PC',
    'nav.logs': 'Journal', 'nav.settings': 'Paramètres',
    'top.install': 'Installer une version', 'top.gpu': 'GPU détecté',

    'common.seeAll': 'Tout voir →', 'common.detect': 'Détecter', 'common.browse': 'Parcourir', 'common.browseDots': 'Parcourir…',
    'common.default': 'Par défaut', 'common.saved': 'Enregistré', 'common.save': 'Enregistrer', 'common.cancel': 'Annuler',
    'common.close': 'Fermer', 'common.apply': 'Appliquer', 'common.back': 'Retour', 'common.continue': 'Continuer',
    'common.refresh': 'Actualiser', 'common.install': 'Installer', 'common.installed': 'Installée', 'common.yes': 'Oui', 'common.no': 'Non',

    'slide.0.k': 'GRAND THEFT AUTO VI', 'slide.0.t': 'Bienvenue à Vice City.',
    'slide.1.k': 'LEONIDA', 'slide.1.t': "L'État du soleil vous attend.",
    'slide.2.k': 'JASON & LUCIA', 'slide.2.t': 'Un coup de trop.',
    'slide.3.k': 'GRAND THEFT AUTO VI', 'slide.3.t': 'Lancez en un clic.',

    'home.changePreset': 'Changer de preset', 'home.activeProfile': 'PROFIL ACTIF',
    'home.play': 'Jouer', 'home.installVersion': 'Installer une version', 'home.chooseGame': 'Choisir le dossier du jeu',
    'home.warnGpu': 'GPU non-NVIDIA ({gpu}) : vérifie que la version installée est compatible.',
    'spec.console': 'Console', 'spec.scale': 'Échelle', 'spec.native': 'Natif', 'spec.target': 'Cible',

    'st.version': 'VERSION', 'st.game': 'DOSSIER DU JEU', 'st.prereq': 'PRÉREQUIS',
    'st.noVersion': 'Aucune version', 'st.installFork': 'Installer un fork VIctory',
    'st.notSet': 'Non configuré', 'st.chooseFolder': 'Choisir le dossier du jeu',
    'st.shReady': 'Prêts', 'st.shTodo': 'À traduire', 'st.shReadySub': 'shaders.rpf pré-traduit', 'st.shTodoSub': 'Recommandé avant le 1er lancement',
    'st.missing': '{n} manquant(s)', 'st.allSet': 'Tout est prêt', 'st.unavailable': 'État indisponible',

    'presets.kicker': 'QUALITÉ GRAPHIQUE', 'presets.custom': 'PERSONNALISÉ', 'presets.active': 'ACTIF', 'presets.suggested': 'SUGGÉRÉ',
    'sug.preset': 'Suggéré : {preset}', 'sug.apply': 'Appliquer',
    'sug.reasonFps': '{repo} tourne à environ {fps} fps sur PortWatch', 'sug.reasonGpu': 'meilleur choix pour ton GPU {gpu}',
    'sug.reasonVersion': 'd’après ta version {repo}', 'sug.noData': "PortWatch n'a pas encore de mesure de fps pour cette version",
    'sug.readFrom': 'Lu sur PortWatch',

    'versions.kicker': 'FORKS VICTORY', 'versions.scan': 'Détecter sur PC', 'versions.install': '+ Installer',
    'versions.emptyTitle': 'Aucune version installée', 'versions.emptyBody': 'Installe un fork VIctory depuis GitHub ou importe un dossier déjà présent sur ton PC.',
    'versions.shReady': 'Shaders prêts', 'versions.shTodo': 'Shaders à faire', 'versions.selected': 'VERSION SÉLECTIONNÉE',
    'versions.build': 'Build', 'versions.folder': 'Dossier', 'versions.ghLoading': 'Récupération des infos GitHub…', 'versions.ghNone': 'Aucun dépôt GitHub lié.',
    'versions.ghFail': 'Infos GitHub indisponibles.', 'versions.play': 'Jouer avec cette version', 'versions.shRedo': 'Retraduire les shaders',
    'versions.shDo': 'Traduire les shaders', 'versions.update': 'Mettre à jour', 'versions.uninstall': 'Désinstaller',
    'versions.noneFound': 'Aucun nouveau dossier VIctory détecté sur ce PC.', 'versions.found': 'Détecté :', 'versions.import': 'Importer {name}',
    'versions.prereqGit': 'Git', 'versions.prereqCargo': 'Cargo (Rust)', 'versions.prereqMsvc': 'MSVC Build Tools',

    'sg.title': 'Versions suggérées', 'sg.tabTop': 'Top 3 PortWatch', 'sg.tabForks': 'Forks populaires', 'sg.tabSearch': 'Recherche GitHub',
    'sg.hintTop': 'Les 3 projets les plus proches du jouable sur PortWatch, notés avec le même barème que le site.',
    'sg.hintForks': 'Les 3 forks les plus étoilés (plus de 5 étoiles) de chaque projet du top 3 PortWatch.',
    'sg.hintSearch': 'Dépôts GitHub les plus étoilés pour : {q}',
    'sg.loading': 'Lecture de PortWatch et GitHub…', 'sg.updated': 'Mis à jour {ago}', 'sg.cached': 'cache', 'sg.offline': 'Hors ligne : dernière liste enregistrée',
    'sg.empty': 'Rien à suggérer pour le moment.', 'sg.error': 'PortWatch / GitHub injoignable.',
    'sg.forkOf': 'fork de {repo}', 'sg.score': '{score} % sur PortWatch', 'sg.fps': '~{fps} fps', 'sg.match': 'Ton GPU', 'sg.other': 'Autre GPU',
    'sg.rank': '#{n} PortWatch', 'sg.push': 'push {ago}',

    'settings.kicker': 'CONFIGURATION', 'settings.title': 'Paramètres', 'settings.lang': 'Langue',
    'settings.gameDir': 'Dossier du jeu (GTA VI)', 'settings.exe': 'Exécutable du jeu', 'settings.root': 'Dossier Hub (Root)',
    'settings.queries': 'Recherches GitHub pour les suggestions (une par ligne)', 'settings.rerun': "Relancer l'assistant de démarrage", 'settings.rpc': 'Discord Rich Presence (« Playing GTA VI » sur ton profil)',

    'tr.title': 'Suivi de la version PC', 'tr.official': 'Page officielle ↗', 'tr.news': 'Actualités', 'tr.patches': 'Correctifs Rockstar', 'tr.patchNotes': 'Notes de patch ↗',
    'tr.updated': 'Mis à jour le {date}', 'tr.online': 'en ligne', 'tr.buy': 'Acheter sur PC', 'tr.notYet': 'Pas encore sur PC',
    'tr.pending': 'En attente', 'tr.upcoming': 'À venir', 'tr.noNews': 'Aucune actualité.', 'tr.noPatch': 'Aucun correctif répertorié', 'tr.noPatchSub': 'Les patchs de Rockstar apparaîtront ici dès leur sortie.',

    'pw.open': 'Ouvrir dans le navigateur ↗',
    'logs.kicker': 'SORTIE DU MOTEUR', 'logs.title': 'Journal', 'logs.clear': 'Vider', 'logs.empty': "Aucune sortie pour l'instant.",

    'inst.title': 'Installer depuis GitHub', 'inst.known': 'Dépôts connus', 'inst.custom': '— URL personnalisée —', 'inst.url': 'URL GitHub',
    'inst.name': 'Nom local (optionnel)', 'inst.confirm': 'Je confirme vouloir télécharger et compiler du code tiers sur mon PC.', 'inst.go': 'Installer',
    'uninst.title': 'Désinstaller la version', 'uninst.keep': 'Garder les sauvegardes du jeu', 'uninst.go': 'Désinstaller', 'uninst.ask': 'Supprimer « {name} » ?',
    'custom.scale': 'Échelle de rendu', 'custom.bvh': 'BVH miss (anti-crash NVIDIA)', 'custom.free': 'Variables libres (K=V;K=V)',

    'disc.title': 'Avant de jouer',
    'disc.body': 'Victory Hub ne fournit pas le jeu. <strong>Veuillez acheter Grand Theft Auto VI le jour de sa sortie sur PC pour rester dans la légalité.</strong>',
    'disc.sub': "Utilise uniquement une copie du jeu que tu possèdes. Victory Hub n'est pas affilié à Rockstar Games ni à Take-Two.",
    'disc.track': 'Voir le suivi PC', 'disc.ok': "J'ai compris",

    'ob.skip': 'Passer', 'ob.later': 'Plus tard', 'ob.open': 'Ouvrir Victory Hub',
    'ob.s0.title': 'Où est installé le jeu ?', 'ob.s0.desc': 'Victory Hub a besoin du dossier qui contient <code>game_scarlett_master.exe</code>.',
    'ob.s0.detect': 'Détecter automatiquement',
    'ob.s1.title': 'Versions VIctory', 'ob.s1.desc': "Si tu as déjà compilé un fork VIctory (dossier avec <code>Cargo.toml</code>), Victory Hub peut l'importer sans tout recompiler.",
    'ob.s1.scan': 'Rechercher sur ce PC', 'ob.s1.reco': 'Recommandé pour ton GPU (PortWatch)', 'ob.s1.pick': 'Choisir', 'ob.s1.picked': 'À installer',
    'ob.s2.title': 'Choisis un preset',
    'ob.s2.desc': "Un preset règle trois choses : la <b>console émulée</b> (Series S en 1080p ou Series X en 4K), l'<b>échelle de rendu</b> (plus basse = plus de fps mais image plus floue) et <b>Smooth Motion</b> (images interpolées pour plus de fluidité). Tu pourras en changer à tout moment dans Presets, ou tout régler toi-même avec Custom Settings.",
    'ob.s3.title': "C'est prêt",
    'ob.sum.game': 'Dossier du jeu : {dir}', 'ob.sum.noGame': 'Dossier du jeu à configurer dans Paramètres',
    'ob.sum.versions': '{n} version(s) VIctory prête(s)', 'ob.sum.noVersion': 'Aucune version : installe un fork depuis Versions',
    'ob.sum.willInstall': "Ouvrira l'installation de {repo}", 'ob.sum.preset': 'Preset : {preset}',
    'ob.scanning': 'Recherche des dossiers VIctory (Cargo.toml)…', 'ob.scanNone': 'Aucune version VIctory trouvée. Tu pourras en installer une depuis Versions.',
    'ob.already': 'Déjà importée', 'ob.import': 'Importer', 'ob.importing': 'Import…', 'ob.imported': 'Importée', 'ob.importFail': 'Échec (voir journal)',

    'detect.searching': 'Recherche de {exe}…', 'detect.none': 'Jeu introuvable automatiquement. Utilise « Parcourir ».', 'detect.choose': 'Choisir', 'detect.selected': 'Sélectionné',

    'boot.loading': 'Chargement de Victory Hub…', 'boot.launching': 'Lancement de Grand Theft Auto VI…', 'boot.failed': "Le jeu ne s'est pas lancé.",
    'boot.logs': 'Voir le journal',
    'tip.0': 'Astuce : traduis les shaders avant le premier lancement pour éviter les saccades.',
    'tip.1': 'Astuce : Smooth Motion interpole les images, idéal avec les presets Performance.',
    'tip.2': 'Astuce : Series S = 1080p, Series X = 4K. Series S est bien plus léger.',
    'tip.3': 'Rappel : achète Grand Theft Auto VI dès sa sortie sur PC.',
    'tip.4': 'Astuce : le journal garde toute la sortie du moteur VIctory.',

    'op.loading': 'Chargement…', 'op.running': 'Opération en cours…', 'op.install': 'Installation du fork…', 'op.update': 'Mise à jour…',
    'op.shaders': 'Traduction des shaders…', 'op.uninstall': 'Désinstallation…', 'op.import': 'Importation…',
    'op.clone': 'Téléchargement du fork…', 'op.compile': 'Compilation (quelques minutes)…', 'op.shadersRun': 'Pré-traduction des shaders…',
    'log.code': 'Code {code}, voir le journal', 'log.session': 'Session terminée ({time}).',

    'ig.live': 'EN JEU', 'ig.kill': 'Fermer le jeu', 'ig.closing': 'Fermeture…', 'ig.avg': 'moy. {avg} fps · min {min} · max {max}', 'ig.wait': 'En attente des premières mesures…',
    'ig.preset': 'Preset', 'ig.console': 'Console émulée', 'ig.scale': 'Échelle de rendu', 'ig.gpu': 'GPU', 'ig.cpu': 'CPU',
    'ig.mem': 'Mémoire du jeu', 'ig.ram': 'RAM libre', 'ig.version': 'Version VIctory', 'ig.folder': 'Dossier du jeu', 'ig.on': 'Activé', 'ig.off': 'Désactivé',

    'time.now': "à l'instant", 'time.min': 'il y a {n} min', 'time.h': 'il y a {n} h', 'time.d': 'il y a {n} j'
  }
};

let LANG = 'en';
function t(key, vars) {
  let s = I18N[LANG]?.[key] ?? I18N.en[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  return s;
}
// Valeur localisée d'un JSON : "texte" ou { "en": "...", "fr": "..." }.
function L(v) {
  if (v == null) return '';
  if (typeof v === 'object') return v[LANG] ?? v.en ?? Object.values(v)[0] ?? '';
  return v;
}
function applyI18n(root = document) {
  document.documentElement.lang = LANG;
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  root.querySelectorAll('[data-i18n-empty]').forEach((el) => { el.dataset.empty = t(el.dataset.i18nEmpty); });
}
function setLang(l) { LANG = I18N[l] ? l : 'en'; applyI18n(); }
