# Victory Hub

Launcher Windows (Electron) pour les forks **VIctory**, la couche de compatibilité qui fait tourner la version Xbox Series de Grand Theft Auto VI sur PC.
Le launcher est une façade : tout le travail (clonage, compilation, shaders, lancement) est fait par `engine/victory-launcher.ps1`.

> **Victory Hub ne fournit pas le jeu.** Achète Grand Theft Auto VI le jour de sa sortie sur PC pour rester dans la légalité, et utilise uniquement une copie que tu possèdes. Projet non affilié à Rockstar Games ni à Take-Two.

## Télécharger

`dist/Victory Hub 1.0.0.exe` : version portable, un seul fichier, rien à installer.

Prérequis pour compiler un fork VIctory : **Git**, **Rust (cargo)** et **MSVC Build Tools**. Leur état est affiché dans la page Versions.

## Premier lancement

1. Écran de chargement, puis rappel légal (affiché à chaque lancement).
2. **Dossier du jeu** : détection automatique de `game_scarlett_master.exe` (XboxGames, Games, Jeux, Rockstar Games, Steam, Epic, Téléchargements, Bureau, Documents) ou choix manuel.
3. **Versions VIctory** : recherche des dossiers déjà compilés (`Cargo.toml`) et import en un clic.
4. **Preset** : choix de la qualité graphique.

L'assistant peut être relancé depuis Paramètres.

## Pages

| Page | Contenu |
|---|---|
| Accueil | Carrousel, bouton Jouer contextuel, état (version, dossier, shaders, prérequis), presets |
| Presets | Choix du preset en un clic, Custom Settings |
| Versions | Installer depuis GitHub, détecter sur le PC, shaders, mise à jour, désinstallation |
| Suivi PC | Avancement Rockstar (bande-annonce → sortie console → annonce PC → sortie PC → GTA Online), actus, correctifs |
| Portwatch | portwatch-vi.xyz intégré |
| Journal | Sortie complète du moteur |
| Paramètres | Dossier du jeu, exécutable, dossier Hub |

## Presets

Un preset règle :
- **la console émulée** : Series S (1080p) ou Series X (4K). Series S est bien plus léger ;
- **l'échelle de rendu** : plus basse = plus de fps, image plus floue ;
- **Smooth Motion** : images interpolées pour plus de fluidité.

Les presets et les variables d'environnement communes sont dans `presets.json`. *Custom Settings* permet de tout régler soi-même (variables libres au format `K=V;K=V`).

## En jeu

Dès que `victory.exe` / `victory_sm.exe` tourne, le launcher passe sur l'écran **En jeu** : temps de jeu, preset, console, échelle, Smooth Motion, GPU, CPU, mémoire du jeu (rafraîchie toutes les 2 s), RAM libre, version et dossier. Le bouton **Fermer le jeu** termine les process du jeu.

Si le jeu ne démarre pas, l'écran de chargement passe en erreur avec un accès direct au journal.

## Suivi PC (`tracker.json`)

Toutes les données de la page Suivi PC sont dans `tracker.json` :

```json
{
  "remote": "",
  "updatedAt": "2026-11-27",
  "buyUrl": "https://www.rockstargames.com/fr/VI",
  "patchNotesUrl": "https://support.rockstargames.com/",
  "steps":   [{ "id": "pc-release", "label": "Sortie PC", "status": "todo", "date": null, "note": "" }],
  "news":    [{ "date": "2026-11-19", "title": "…", "kind": "Sortie" }],
  "patches": [{ "date": "2026-12-01", "version": "1.01", "title": "…", "notes": ["…"] }]
}
```

- `status` : `done`, `current` ou `todo`.
- `kind` (icône) : `Trailer`, `Musique`, `Sortie`, `Patch`, `PC`.
- Le bouton **Acheter sur PC** s'active quand l'étape `pc-release` passe en `done`.
- **Mise à jour sans recompiler** : héberge un `tracker.json` en ligne et mets son URL HTTPS dans `remote`. Le launcher le récupère au démarrage et retombe sur la version locale en cas d'échec.

## Développement

```bash
npm install
npm start          # lancer en dev
npm run dist       # installeur NSIS + version portable dans dist/
```

Ouvrir `renderer/index.html` dans un navigateur (via un serveur local) charge des données factices : pratique pour travailler l'UI sans Electron. Ajouter `?first=1` simule le premier lancement.

Pour une icône d'exe personnalisée, ajouter `"icon": "assets/icon.ico"` dans `build.win` (le build depuis Linux ne l'applique pas, il faut compiler sous Windows).

## Structure

```
main.js                  process principal : IPC, PowerShell, détection jeu/versions, état du jeu
preload.js               API exposée au renderer (window.victoryHub)
presets.json             presets graphiques
tracker.json             données du suivi PC
renderer/
  index.html             pages, dialogues, chargement, onboarding, écran en jeu
  theme.css              styles
  app.js                 logique UI (+ mock navigateur)
  splash.html            splash de démarrage
engine/victory-launcher.ps1   moteur (install, launch, shaders, update, uninstall, import, state)
assets/                  logo et illustrations
```

Le config utilisateur est stocké dans `%APPDATA%\victory-hub\config.json`.
