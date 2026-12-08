# Tâches en cours

Ce fichier est tenu par l'agent architecte. Une tâche = une session. Les tâches se font dans l'ordre : après chacune, l'appli reste lançable (Expo Go) puis installable (APK, à partir de la tâche 13).

Légende :

- **[MANU]** : action manuelle de Manu (installation, compte, téléphone). Aucun agent ne peut la faire à sa place.
- **Agents** : qui intervient après le développeur. Le gardien-charte n'intervient que si la tâche touche l'interface ou les textes de Gwen.
- **Bloquée par Qn** : la tâche attend la réponse de Manu à la question n ci-dessous.

## ⚠️ Refonte du cœur du jeu (8 déc. 2026)

Le cœur du jeu a été repensé (voir `CLAUDE.md`, « Mécaniques principales », et `docs/cahier-des-charges.md`). Les points de caractéristique, les quatre caractéristiques, les huit constellations fixes et les titres sont **supprimés** : ils sont remplacés par les huit qualités, les objectifs fixés avec Gwen et le ciel de carrière. L'étape 1 n'est pas concernée et se termine normalement (tâches 13 à 15). **Avant d'écrire les tâches de l'étape 2, l'architecte relit le nouveau plan dans `CLAUDE.md`** et ne planifie rien qui dépende des mécaniques supprimées.

## Questions pour Manu

Le cahier des charges ne tranche pas ces points. Merci de répondre avant la tâche indiquée.

1. **Palette de couleurs exacte** (bloque la tâche 5). Le cahier dit seulement « interface holographique bleu-vert discrète », référence `assets/references/maquette-styles.png`. Les agents n'ont pas le droit d'ouvrir les images. Que préfères-tu ?
   a) tu donnes toi-même les codes couleur ;
   b) tu autorises l'agent développeur (et le gardien-charte) à ouvrir la maquette une seule fois pour en tirer la palette ;
   c) l'agent propose une palette, tu la valides sur ton téléphone.
   **Réponse de Manu (2026-12-07) : b.** Pour la tâche 5 seulement, l'agent développeur et le gardien-charte ont le droit d'ouvrir une seule fois `assets/references/maquette-styles.png` (écran de gauche) pour en tirer la palette. Manu valide ensuite le résultat sur son téléphone.
2. **Polices** (bloque la tâche 6). Police du système (Roboto, rien à installer, très lisible) ou une police au style futuriste pour les titres (par exemple de la famille Orbitron ou Rajdhani, gratuites) avec une police très lisible pour les textes ?
   **Réponse de Manu (2026-12-07) : b, à titre provisoire.** Rajdhani pour les titres, Inter pour les textes. Le choix définitif viendra plus tard : les polices doivent donc pouvoir se changer en un seul endroit (`src/theme/`).
3. **Écran d'accueil de l'étape 1** (bloque la tâche 10) :
   a) Gwen en pied ou en buste ? **Réponse de Manu (2026-12-07) : en pied.**
   b) de quel côté de l'écran (ce qui décide si on la retourne en miroir) ? **Réponse de Manu (2026-12-07) : à droite, provisoirement**, tournée vers le texte (miroir en code si besoin). Le côté doit rester facile à changer (un seul réglage).
   c) en attendant le refuge animé de l'étape 4, un simple fond de nuit en dégradé bleu-vert te va-t-il ? **Réponse de Manu (2026-12-07) : un bleu nuit** (couleur tirée de la palette de `src/theme/`).
   d) Gwen dit-elle déjà une phrase d'accueil à l'étape 1 ? Si oui, tu l'écris, ou l'agent en propose deux ou trois et tu choisis. **Réponse de Manu (2026-12-07) : non**, pas de phrase d'accueil à l'étape 1 (juste Gwen et le titre).
4. **Deuxième écran** (concerne la tâche 7). Le cahier ne nomme pas encore les écrans. Proposition : un seul écran « À propos » (version de l'appli, état de la base de données) pour prouver que la navigation marche, sans créer d'onglets vides (Séance, Personnage…) qui seront faits à l'étape 2. D'accord ? **Réponse de Manu (2026-12-07) : oui**, un seul écran « À propos ».
5. **Identifiant Android** (bloque la tâche 12). C'est le nom technique unique de l'appli, par exemple `com.manu.spinup`. **Il est définitif** : le changer plus tard crée une autre appli et fait perdre les données enregistrées sur le téléphone. Lequel veux-tu ?
   **Réponse de Manu (2026-12-07) : `com.manu.spinup`.** Pas de conflit possible : la V1 n'est pas une appli mobile (précisé par Manu).
6. **Nom affiché sous l'icône** (bloque la tâche 12) : « Spin Up » ou « Spin Up V2 » pendant la cohabitation avec la V1 ? **Réponse de Manu (2026-12-07) : « SpinUp »** (en un mot). La V1 n'est pas une appli mobile, il n'y a donc pas de confusion possible sur le téléphone.
7. **Icône de l'appli** (bloque la tâche 12). Le kit ne contient pas d'icône. Au choix : le buste de Gwen « neutre » recadré, un logo texte provisoire, ou une image que tu fournis. **Réponse de Manu (2026-12-07) : le buste de Gwen « neutre »**, recadré sur le visage. Pour la tâche 12 seulement, l'agent développeur (et le gardien-charte) ont le droit d'ouvrir une seule fois ce sprite de `assets/gwen/buste/` pour fabriquer l'icône.
8. **Orientation et thème** (concerne la tâche 12) : proposition d'appli en mode portrait uniquement et toujours en thème sombre (cohérent avec le refuge de nuit). D'accord ? **Réponse de Manu (2026-12-07) : oui**, portrait uniquement et thème sombre permanent.
9. **Sauvegarde du code en ligne** (facultatif, aucune tâche bloquée) : veux-tu un dépôt git privé en ligne (par exemple GitHub) en plus du dépôt local, pour ne pas perdre le code si le PC lâche ? **Réponse de Manu (2026-12-07) : oui, dépôt privé GitHub** (Manu a déjà un compte). À mettre en place quand Manu le décide ; ensuite, envoi du code après chaque tâche validée.

## Étape 1 — Fondations

Objectif de fin d'étape : un APK installé sur le téléphone de Manu, qui s'ouvre sur un écran d'accueil avec Gwen en image fixe, dans le thème holographique bleu-vert défini dans `src/theme/`, avec une navigation de base et une base SQLite initialisée.

Choix techniques retenus pour l'étape (déjà validés avec Manu) : APK compilé dans le cloud par EAS Build (compte Expo gratuit, profil `preview` en `apk`), développement quotidien avec Expo Go, pas de compilation locale. Navigation avec expo-router (solution officielle d'Expo, fonctionne dans Expo Go). Toute dépendance s'installe avec `npx expo install` pour rester compatible avec la version d'Expo.

---

### Tâche 1 — [MANU] Installer Node.js et Expo Go

**Objectif** : préparer le PC et le téléphone pour pouvoir lancer l'appli en développement.

**À faire par Manu** :
- installer Node.js en version **LTS** depuis nodejs.org (bouton « LTS », installeur Windows, options par défaut) ;
- fermer puis rouvrir le terminal, taper `node -v` et `npm -v` ;
- si PowerShell affiche « l'exécution de scripts est désactivée sur ce système », taper une fois `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` ;
- installer **Expo Go** depuis le Play Store sur le téléphone Android ;
- noter que le PC et le téléphone devront être sur le même réseau Wi-Fi pendant le développement.

**Fichiers concernés** : aucun.

**Critères de fin** :
- `node -v` affiche une version LTS (numéro pair), `npm -v` affiche un numéro de version ;
- Expo Go s'ouvre sur le téléphone.

**Agents** : aucun. **Interface / Gwen** : non.

**Statut** : ✅ faite le 2026-12-07. Node.js v26.14.0 (LTS) et npm 11.21.3, installés dans `D:\Program Files\NodeJS\`. Expo Go installé sur le téléphone (déclaré par Manu).

---

### Tâche 2 — Initialiser le projet Expo TypeScript et git

**Objectif** : créer le projet Expo en TypeScript à la racine de `D:\SpinUpV2` sans perdre les fichiers du kit, et le versionner avec git.

**Déroulé prévu** :
- créer le projet avec le modèle vierge TypeScript (`npx create-expo-app@latest --template blank-typescript`) ; s'il refuse le dossier non vide, le créer dans un dossier temporaire puis en déplacer le contenu à la racine ;
- vérifier que `CLAUDE.md`, `CHANGELOG.md`, `PREMIERE_SESSION.md`, `.claude/`, `docs/`, `assets/` sont intacts (attention : le modèle crée lui aussi un dossier `assets/` avec ses images par défaut, il faut fusionner sans écraser `assets/gwen/` ni `assets/references/`) ;
- compléter le `.gitignore` : `node_modules/`, `.expo/`, `dist/`, `web-build/`, dossiers `android/` et `ios/` générés, `*.apk`, `*.aab`, `*.jks`, `*.keystore`, `.env*`, fichiers de débogage npm ;
- `git init`, premier commit.
- Ne jamais toucher `D:\PingCoach`.

**Fichiers concernés** : `package.json`, `app.json`, `tsconfig.json`, `App.tsx`, `index.ts`, `.gitignore`, `CHANGELOG.md`.

**Critères de fin** :
- Manu lance `npx expo start`, scanne le QR code avec Expo Go : l'écran par défaut d'Expo s'affiche sur son téléphone (si le réseau bloque, `npx expo start --tunnel`) ;
- la version d'Expo du projet est acceptée par Expo Go (pas de message « SDK non pris en charge ») ;
- `git log` montre un premier commit ; `git status` ne liste pas `node_modules/` ;
- les fichiers du kit et les sprites de Gwen sont toujours là.

**Statut** : ✅ validée par Manu le 2026-12-07. Expo SDK 58 (`expo ~58.1.1`, React Native 0.88.1, React 19.3.0, TypeScript ~6.0.3). `expo-doctor` : 20/20 ; `tsc --noEmit` sans erreur. L’écran par défaut s’affiche dans Expo Go. Note : PowerShell bloque `npx.ps1` sur le PC de Manu, utiliser `npx.cmd` (ou `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).

**Agents** : relecteur. **Interface / Gwen** : non.

---

### Tâche 3 — Outils de vérification : TypeScript strict et tests

**Objectif** : mettre en place les commandes qui permettront au testeur de prouver que le code marche, avant d'écrire du vrai code.

**Déroulé prévu** : activer le mode strict de TypeScript, installer `jest-expo` (via `npx expo install`), ajouter les scripts `npm test` et `npm run typecheck` (`tsc --noEmit`), écrire un tout petit test d'exemple.

**Fichiers concernés** : `package.json`, `tsconfig.json`, configuration Jest (dans `package.json` ou `jest.config.js`), `src/__tests__/exemple.test.ts`.

**Critères de fin** :
- `npm test` passe (un test vert) ;
- `npm run typecheck` ne signale aucune erreur ;
- l'appli s'ouvre toujours dans Expo Go.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

**Statut** : ✅ validée par Manu le 2026-12-07. L'appli s'ouvre toujours dans Expo Go. `npm test` : 3 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20.

---

### Tâche 4 — Ranger le projet : dossier `src/` et point d'entrée

**Objectif** : créer l'arborescence qui servira à toute l'appli et retirer le contenu de démonstration du modèle Expo.

**Déroulé prévu** : créer `src/theme/`, `src/components/`, `src/db/` (chacun avec un fichier `LISEZMOI.md` court ou un `index.ts` commenté qui explique son rôle), remplacer l'écran de démonstration par un écran minimal « Spin Up » en texte brut.

**Fichiers concernés** : `App.tsx`, `src/theme/index.ts`, `src/components/index.ts`, `src/db/index.ts`.

**Critères de fin** :
- dans Expo Go, l'appli affiche « Spin Up » au lieu de l'écran de démonstration ;
- `npm test` et `npm run typecheck` passent.

**Statut** : ✅ validée par Manu le 2026-12-07 (« Spin Up » s'affiche dans Expo Go). `npm test` : 6 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20. Créés : `src/theme/index.ts`, `src/components/index.ts`, `src/db/index.ts` (commentés, vides). `App.tsx` affiche « Spin Up » en texte brut, sans couleur écrite à la main. `index.ts` à la racine reste le point d'entrée.

**Agents** : relecteur. **Interface / Gwen** : non (écran provisoire, sans charte).

---

### Tâche 5 — Thème : couleurs, tailles et espacements

**Bloquée par Q1.**

**Objectif** : inscrire la charte holographique bleu-vert dans le code, une seule fois, dans `src/theme/`.

**Déroulé prévu** : définir les couleurs (fonds de nuit, accents bleu-vert holographiques, textes principal et secondaire, bordures lumineuses, états), l'échelle des tailles de texte, l'échelle des espacements, les rayons d'arrondi ; tout exporter depuis `src/theme/index.ts`. Appliquer le fond et la couleur de texte à l'écran provisoire.

**Fichiers concernés** : `src/theme/colors.ts`, `src/theme/spacing.ts`, `src/theme/typography.ts` (tailles seulement, la police vient à la tâche 6), `src/theme/index.ts`, `App.tsx`.

**Critères de fin** :
- sur le téléphone, l'écran provisoire a le fond de nuit et le texte dans les couleurs du thème ;
- un test vérifie que le contraste entre le texte principal et le fond est suffisant pour la lecture (ratio au moins 4,5 pour 1) ;
- aucune couleur écrite à la main en dehors de `src/theme/` (vérifié par le relecteur).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (charte visuelle).

**Statut** : ✅ validée par Manu le 2026-12-08 (fond de nuit et texte du thème sur son téléphone). Fond nuit `#071226`, cyan holographique `#3EF0E0`, texte principal `#F2F7FA` (contraste ≈ 17,3:1). `npm test` : 21 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20.

---

### Tâche 6 — Polices

**Bloquée par Q2.** Si Manu choisit la police du système, la tâche se réduit à déclarer cette police dans le thème.

**Objectif** : charger et déclarer les polices de l'appli dans le thème.

**Déroulé prévu** : installer les polices choisies (paquets `@expo-google-fonts/...` et `expo-font` via `npx expo install`), les charger au démarrage en gardant l'écran de lancement affiché pendant le chargement (`expo-splash-screen`), les déclarer dans `src/theme/typography.ts`.

**Fichiers concernés** : `package.json`, `src/theme/typography.ts`, `App.tsx`.

**Critères de fin** :
- sur le téléphone, le titre « Spin Up » s'affiche dans la police choisie, sans clignotement d'une police par défaut au démarrage ;
- les textes restent lisibles à bout de bras.

**Agents** : relecteur, gardien-charte. **Interface / Gwen** : oui.

**Statut** : ✅ validée par Manu le 2026-12-08 (titre en Rajdhani sur son téléphone). Rajdhani (600, 700) et Inter (400, 600) déclarées dans `src/theme/typography.ts` ; écran de lancement maintenu pendant le chargement. `expo-asset` ajouté (requis par `expo-font`). `npm test` : 25 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20. Relecteur : accepté. Gardien-charte : conforme (Rajdhani jamais sous 20 pt ; prévoir plus tard une taille ≥ 48 pour les chiffres vus pendant l'effort).

---

### Tâche 7 — Navigation de base

**Concerne Q4** (la proposition ci-dessous est appliquée si Manu l'accepte).

**Objectif** : mettre en place la navigation avec expo-router, avec deux écrans : Accueil et À propos.

**Déroulé prévu** : installer expo-router et ses dépendances via `npx expo install`, changer le point d'entrée, créer la mise en page racine (thème sombre de navigation tiré de `src/theme/`), l'écran Accueil (provisoire, avec un bouton « À propos ») et l'écran À propos (nom et version de l'appli). Supprimer l'ancien `App.tsx`.

**Fichiers concernés** : `package.json` (point d'entrée), `app.json` (schéma d'URL), `app/_layout.tsx`, `app/index.tsx`, `app/a-propos.tsx`.

**Critères de fin** :
- sur le téléphone : depuis l'Accueil, le bouton « À propos » ouvre l'écran À propos ; le bouton retour d'Android et la flèche de l'en-tête ramènent à l'Accueil ;
- la barre d'en-tête et le fond suivent les couleurs du thème (pas de bandeau blanc) ;
- l'écran À propos affiche la version de l'appli.

**Agents** : relecteur, gardien-charte. **Interface / Gwen** : oui.

**Statut** : ✅ validée par Manu le 2026-12-08 (Accueil → À propos → retour fonctionnent sur son téléphone, sans bandeau blanc). expo-router 58.0.34 ; écrans `app/index.tsx` (Accueil) et `app/a-propos.tsx` (nom et version lus dans `app.json`) ; habillage sombre dans `src/theme/navigation.ts` ; bouton réutilisable `src/components/BoutonHolo.tsx`. `App.tsx` et `index.ts` supprimés (point d'entrée `expo-router/entry`). `npm test` : 30 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20 ; bundle Android compilé. Relecteur : accepté. Gardien-charte : conforme. Remarques reportées à la tâche 12 : `userInterfaceStyle` encore à `light` dans `app.json` (à passer en `dark`), fond de l'icône adaptative à prendre dans le thème.

---

### Tâche 8 — Base SQLite et migrations

**Objectif** : ouvrir une base SQLite locale au démarrage et la faire évoluer par migrations numérotées, pour que les étapes suivantes puissent ajouter des tables sans jamais effacer les données de Manu.

**Déroulé prévu** :
- installer `expo-sqlite` via `npx expo install` ;
- `src/db/migrations.ts` : liste ordonnée de migrations (numéro + instructions SQL) ; la migration 1 crée une petite table `meta` (clé, valeur) et y enregistre la date de première ouverture ;
- `src/db/database.ts` : ouverture de la base, lecture du numéro de version (`PRAGMA user_version`), application des seules migrations manquantes, chacune dans une transaction ;
- le moteur de migrations reçoit la base en paramètre pour pouvoir être testé avec une fausse base ;
- brancher l'initialisation dans `app/_layout.tsx` (par exemple avec `SQLiteProvider`).

**Fichiers concernés** : `src/db/database.ts`, `src/db/migrations.ts`, `src/db/__tests__/migrations.test.ts`, `app/_layout.tsx`.

**Critères de fin** :
- les tests prouvent : base neuve → toutes les migrations appliquées dans l'ordre ; base déjà à jour → rien n'est rejoué ; base en version 1 avec une migration 2 ajoutée → seule la 2 est appliquée ; une migration en erreur ne laisse pas la base à moitié modifiée ;
- l'appli s'ouvre toujours dans Expo Go sans erreur.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

**Statut** : ✅ validée par Manu le 2026-12-08 (l'appli s'ouvre sans erreur dans Expo Go). expo-sqlite 58.0.18 ; base `spinup.db` ouverte par `SQLiteProvider` dans `app/_layout.tsx` (écran de lancement gardé jusqu'à ce que polices et base soient prêtes) ; moteur `appliquerMigrations` testé sur une vraie base SQLite en mémoire (`node:sqlite`). `npm test` : 40 tests verts ; `npm run typecheck` : sans erreur ; `expo-doctor` : 20/20 ; bundle Android compilé. Note : `npx expo install` échoue sur un conflit de pairs déjà présent (react-dom 19.3.1, web facultatif) ; installer avec `npm install <paquet>@<version proposée> --force` (et non `--legacy-peer-deps`, qui retire des paquets du verrou).

---

### Tâche 9 — Afficher l'état de la base dans « À propos »

**Objectif** : permettre à Manu de constater sur son téléphone que la base existe et garde ses données.

**Déroulé prévu** : une petite fonction de lecture dans `src/db/` (version de la base, date de première ouverture), affichée sur l'écran À propos.

**Fichiers concernés** : `src/db/meta.ts`, `app/a-propos.tsx`.

**Critères de fin** :
- l'écran À propos affiche « Base de données : version 1 » et la date de première ouverture ;
- après avoir fermé complètement Expo Go et rouvert l'appli, la date de première ouverture **n'a pas changé** (la donnée est bien conservée).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (texte affiché).

**Statut** : ✅ validée par Manu le 2026-12-08 (la date de première ouverture reste la même après fermeture complète d'Expo Go). Lecture dans `src/db/meta.ts` (`lireEtatBase`, `formaterDateFr` écrit à la main, heure locale) ; écran découpé en `EcranAPropos` (lecture) et `FicheAPropos` (affichage, testé sans rendu). `npm test` : 51 tests verts ; `npm run typecheck` : sans erreur ; bundle Android compilé. Relecteur : accepté ; gardien-charte : conforme (suggestion pour plus tard : panneau holographique autour du bloc base).

---

### Tâche 10 — Composant d'affichage de Gwen

**Objectif** : un composant réutilisable qui affiche Gwen selon l'expression, le cadrage (en pied ou buste) et le côté de l'écran, avec l'effet miroir fait en code.

**Déroulé prévu** :
- `src/components/gwen/sprites.ts` : correspondance entre expression + cadrage et l'image (les `require` doivent être écrits en dur pour le bundler) ; à l'étape 1, seules les images « normal » sont référencées (voir `assets/gwen/LISEZMOI.md`) ;
- `src/components/gwen/GwenSprite.tsx` : reçoit l'expression, le cadrage et le côté ; retourne l'image horizontalement (`scaleX: -1`) selon le côté, sans dupliquer d'image ; respecte les proportions (400 × 1024 en pied, 400 × 420 en buste) ;
- ne jamais ouvrir les images : les noms de fichiers et le LISEZMOI suffisent.

**Fichiers concernés** : `src/components/gwen/sprites.ts`, `src/components/gwen/GwenSprite.tsx`, `src/components/gwen/__tests__/GwenSprite.test.tsx`.

**Critères de fin** :
- les tests prouvent : chaque expression a une image en pied et en buste ; le miroir est appliqué d'un côté et pas de l'autre ;
- affichage temporaire sur l'écran À propos ou l'Accueil : Gwen apparaît sans être déformée ni coupée.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

**Statut** : ✅ validée par Manu le 2026-12-08 (sur l'Accueil, Gwen en pied à droite, bien proportionnée, tournée vers le titre). `sprites.ts` (7 expressions × pied/buste, images « normal ») ; `GwenSprite.tsx` avec deux réglages : `COTE_GWEN_PAR_DEFAUT = 'droite'` et `REGARD_NATUREL = 'droite'` (vérifié à l'œil : dans les images, Gwen regarde à droite). Piège Android : une image `require` reçoit la hauteur du fichier (1024 px) ; `height: 'auto'` est nécessaire pour qu'`aspectRatio` s'applique. Dimensions des PNG vérifiées par leur en-tête (400 × 1024, 400 × 420). `npm test` : 77 tests verts ; `npm run typecheck` : sans erreur. Relecteur : accepté ; gardien-charte : conforme. Affichage temporaire sur l'Accueil (largeur 35 %, en dur dans l'écran) : à remplacer à la tâche 11, en sortant la largeur de Gwen dans `src/theme/` si elle sert ailleurs.

---

### Tâche 11 — Écran d'accueil avec Gwen

**Bloquée par Q3.**

**Objectif** : composer l'écran d'accueil de l'étape 1 : fond de nuit du thème, Gwen « neutre » en image fixe, titre « Spin Up », accès à l'écran À propos.

**Déroulé prévu** : un composant de fond (bleu nuit uni tiré du thème, d'après Q3c : pas de dégradé, pas de dépendance ajoutée), mise en page de l'Accueil avec `GwenSprite`, sans phrase d'accueil de Gwen (Q3d). Tenir compte des encoches et de la barre de navigation Android (zones sûres).

**Fichiers concernés** : `src/components/FondNuit.tsx`, `app/index.tsx`, éventuellement `src/theme/colors.ts` (couleurs du dégradé).

**Critères de fin** :
- sur le téléphone, à l'ouverture : fond de nuit bleu-vert, Gwen neutre bien proportionnée du côté choisi, titre lisible ;
- rien n'est caché par l'encoche ni par la barre de navigation ;
- le bouton vers À propos fonctionne toujours ;
- aucune couleur écrite à la main dans l'écran.

**Agents** : testeur (rendu sans erreur), relecteur, gardien-charte. **Interface / Gwen** : oui.

**Statut** : ✅ validée par Manu le 2026-12-08 (Gwen à 55 %, titre lisible, zones sûres respectées, aller-retour vers À propos). `FondNuit` (bleu nuit uni `colors.fond.nuit`), Accueil en deux colonnes dans `SafeAreaView` : titre « Spin Up » et bouton À propos d'un côté, Gwen neutre en pied de l'autre. Largeur de Gwen sortie dans `src/theme/miseEnPage.ts` (`LARGEUR_GWEN_ACCUEIL = '55%'`, contre 35 % à la tâche 10 ; 45 % essayé puis jugé trop petit par Manu) ; la colonne de texte suit `COTE_GWEN_PAR_DEFAUT` (`sensRangeeAvecGwen`). Relecteur : accepté ; gardien-charte : conforme. À vérifier sur le téléphone : proportions de Gwen à 55 %, rien sous l'encoche ni la barre de navigation, aller-retour vers À propos.

---

### Tâche 12 — Configuration de l'appli : nom, icône, identifiant Android

**Bloquée par Q5, Q6, Q7 (et Q8 pour l'orientation).**

**Objectif** : donner à l'appli son identité définitive avant le premier APK.

**Déroulé prévu** : dans `app.json` : nom affiché, `slug`, version `0.1.0`, `android.package` (identifiant définitif), `android.versionCode` à 1, icône et icône adaptative Android, écran de lancement aux couleurs du thème, orientation portrait, thème sombre. Préparer les images d'icône selon la réponse à Q7 (dans `assets/app/`, sans toucher `assets/gwen/`). Supprimer les images par défaut du modèle Expo devenues inutiles.

**Fichiers concernés** : `app.json`, `assets/app/icon.png`, `assets/app/adaptive-icon.png`, `assets/app/splash.png`.

**Critères de fin** :
- dans Expo Go, l'écran de lancement a les couleurs du thème ;
- le relecteur confirme que l'identifiant Android est celui choisi par Manu (il ne devra plus jamais changer) ;
- le nom et l'icône réels se vérifient à la tâche 15 (Expo Go affiche sa propre icône).

**Agents** : relecteur, gardien-charte. **Interface / Gwen** : oui (icône, écran de lancement).

**Statut** : ✅ validée par Manu le 2026-12-08 (lancement bleu nuit dans Expo Go, « comme depuis le début » : Expo Go montre sa propre attente de chargement, le vrai écran de lancement, l'icône et le nom se vérifieront sur l'APK à la tâche 15). `app.json` remplacé par `app.config.ts` (nom « SpinUp », `com.manu.spinup`, version 0.1.0, versionCode 1, portrait, thème sombre, slug `spinup` à confirmer à `eas init`). Le bleu nuit est lu dans `src/theme/colors.ts` (Expo ne sait pas importer un fichier TS depuis sa config sans la dépendance `tsx`). Icônes : visage de Gwen dans un médaillon cerclé de cyan, fabriquées par `scripts/generer-icones-appli.py`. Images par défaut d'Expo supprimées. 97 tests OK. Relecteur : accepté (identifiant confirmé) ; gardien-charte : conforme (remarques mineures : sprite un peu doux en 1024 px, queue de cheval coupée par le cercle sur l'icône classique). À vérifier dans Expo Go : écran de lancement bleu nuit.

---

### Tâche 13 — [MANU] Créer le compte Expo et installer EAS

**Objectif** : préparer la compilation de l'APK dans le cloud.

**À faire par Manu** :
- créer un compte gratuit sur expo.dev ;
- dans le terminal : `npm install -g eas-cli`, puis `eas login` ;
- vérifier avec `eas whoami`.

**Fichiers concernés** : aucun.

**Critères de fin** : `eas whoami` affiche le nom du compte Expo de Manu.

**Agents** : aucun. **Interface / Gwen** : non.

**Statut** : ✅ faite le 2026-12-08. eas-cli 28.2.0 installé dans `C:\Users\ecuza\AppData\Roaming\npm\` ; `eas whoami` affiche le compte `mionyxx` (Manu est aussi propriétaire de l'équipe `mionyxxs-team` : vérifier à la tâche 14 sous quel compte se trouve le projet « SpinUp » déjà créé sur expo.dev). Lancer `eas.cmd` (et non `eas`) dans PowerShell, qui bloque les scripts `.ps1`.

---

### Tâche 14 — Configurer EAS Build (profil « preview » en APK)

**Objectif** : préparer le projet pour qu'EAS produise un fichier APK installable directement.

**Déroulé prévu** :
- **[MANU]** lancer `eas init` dans `D:\SpinUpV2` pour relier le projet à son compte (commande interactive) ; cela ajoute l'identifiant du projet dans `app.json` ;
- créer `eas.json` avec un profil `preview` : `distribution: "internal"`, `android.buildType: "apk"` ; garder un profil `production` pour plus tard ;
- vérifier qu'aucune clé ni aucun secret n'est ajouté au dépôt.

**Fichiers concernés** : `eas.json`, `app.json`, `CHANGELOG.md`.

**Critères de fin** :
- `eas.json` contient le profil `preview` en `apk` ;
- `app.json` contient l'identifiant du projet EAS ;
- l'appli s'ouvre toujours dans Expo Go.

**Agents** : relecteur. **Interface / Gwen** : non.

**Statut** : ✅ validée par Manu le 2026-12-08 (l'appli s'ouvre toujours dans Expo Go). `eas init` a créé le projet `@mionyxx/spinup` (ID `26318585-d2f5-421e-aa88-d69af82284d5`, non secret) : l'ancien projet « SpinUp » créé à la main sur expo.dev n'a pas été retrouvé sous ce nom et reste à part. Comme la config est en TypeScript (`app.config.ts`), l'ID et `owner: 'mionyxx'` y ont été ajoutés à la main. `eas.json` (le JSON n'accepte pas de commentaires, d'où cette note) : `cli.appVersionSource: "local"` pour que la version et le `versionCode` restent ceux d'`app.config.ts` ; profil `preview` en `distribution: "internal"` et `android.buildType: "apk"` ; profil `production` vide pour plus tard. `eas project:info` reconnaît le projet ; `npm test` : 97 tests verts ; `npm run typecheck` : sans erreur.

---

### Tâche 15 — [MANU] Premier APK et installation sur le téléphone

**Objectif** : compiler le premier APK dans le cloud, l'installer, et valider toute l'étape 1 sur le téléphone.

**À faire par Manu** :
- lancer `eas build --profile preview --platform android` ;
- à la question sur la clé de signature Android, laisser EAS en générer une et la conserver sur les serveurs Expo (**la même clé sera nécessaire pour toutes les mises à jour** : sans elle, impossible de mettre à jour l'appli sans la désinstaller et perdre les données) ;
- attendre la fin du build (quelques minutes à plus d'une demi-heure selon la file d'attente gratuite), ouvrir le lien ou le QR code fourni sur le téléphone, télécharger l'APK ;
- autoriser l'installation depuis cette source quand Android le demande, installer.

**Fichiers concernés** : `CHANGELOG.md` (entrée de fin d'étape), étiquette git `v0.1.0` (faites par l'agent après validation).

**Critères de fin (liste de vérification de l'étape 1)** :
- l'appli « Spin Up » apparaît dans le tiroir d'applications avec la bonne icône et le bon nom ;
- elle s'ouvre **sans le PC allumé** et sans Expo Go ;
- écran d'accueil : Gwen en image fixe, fond de nuit holographique bleu-vert, textes lisibles ;
- le bouton « À propos » et le retour fonctionnent ;
- À propos affiche la version 0.1.0, la base en version 1 et une date de première ouverture qui reste la même après fermeture et réouverture de l'appli ;
- l'appli V1 n'a pas été touchée.

**Agents** : relecteur (vérifie le journal et l'étiquette git). **Interface / Gwen** : non (déjà vérifié aux tâches précédentes).

**Statut** : ✅ validée par Manu le 2026-12-08 : APK installé sur son téléphone, l'appli fonctionne correctement (liste de vérification de l'étape 1). Premier build EAS en échec à l'installation des dépendances (`react-dom` 19.3.1 tiré en dépendance indirecte, incompatible avec `react` 19.3.0 sous le `npm ci` strict d'EAS) ; corrigé en déclarant `react-dom` 19.3.0. Build réussi : https://expo.dev/accounts/mionyxx/projects/spinup/builds/839721b1-6fad-4e9b-ba9e-fdbfd18ef822. Clé de signature Android générée par EAS et conservée sur les serveurs Expo. Étiquette git `v0.1.0`.

**Étape 1 terminée.**
