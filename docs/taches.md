# Tâches en cours

Ce fichier est tenu par l'agent architecte. Une tâche = une session. Les tâches se font dans l'ordre : après chacune, l'appli reste lançable (Expo Go) puis installable (APK, à partir de la tâche 13).

Légende :

- **[MANU]** : action manuelle de Manu (installation, compte, téléphone). Aucun agent ne peut la faire à sa place.
- **Agents** : qui intervient après le développeur. Le gardien-charte n'intervient que si la tâche touche l'interface ou les textes de Gwen.
- **Bloquée par Qn** : la tâche attend la réponse de Manu à la question n ci-dessous.

## ⚠️ Refonte du cœur du jeu (8 déc. 2026)

Le cœur du jeu a été repensé (voir `CLAUDE.md`, « Mécaniques principales », et `docs/cahier-des-charges.md`). Les points de caractéristique, les quatre caractéristiques, les huit constellations fixes et les titres sont **supprimés** : ils sont remplacés par les huit qualités, les objectifs fixés avec Gwen et le ciel de carrière. L'étape 1 n'est pas concernée et se termine normalement (tâches 13 à 15). **Avant d'écrire les tâches de l'étape 2, l'architecte relit le nouveau plan dans `CLAUDE.md`** et ne planifie rien qui dépende des mécaniques supprimées. **Fait le 2026-12-08** : l'étape 2 est découpée ci-dessous (tâches 16 à 58), avec les questions 10 à 23.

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

### Questions de l'étape 2 (posées le 2026-12-08)

10. **Point de départ et plafond avant le premier Bilan** (bloque les tâches 16, 17, 29 et 30). On part de zéro et le Bilan n'arrive qu'à l'étape 3.
    a) **Valeurs de départ des exercices** : (i) l'agent propose des valeurs prudentes pour chaque exercice (par exemple chaise 30 s, 2 séries), écrites dans un seul fichier, et tu les corriges après tes premières séances ; ou (ii) la première fois qu'un exercice apparaît, il n'y a pas d'objectif : tu fais ce que tu peux confortablement, et ce chiffre devient ton point de départ ?
       **Réponse de Manu (2026-12-08) : (ii).** La première fois qu'un exercice apparaît, pas d'objectif : Manu fait ce qu'il peut confortablement, et ce chiffre devient son point de départ.
    b) **Plafond provisoire des micro-progressions** tant qu'aucun Bilan n'existe : (i) aucun plafond, seulement la limite de deux micro-progressions par exercice et par semaine ; (ii) l'objectif ne dépasse jamais ta meilleure valeur réellement réalisée plus une petite marge (à fixer) ; (iii) autre règle ?
11. **Quand une micro-progression se déclenche, et ce qu'est un record** (bloque les tâches 29 à 31). L'ancienne règle (les points de caractéristique) est supprimée et rien ne la remplace dans le cahier.
    a) Proposition : objectif atteint sur toutes les séries, note d'effort de la séance à 8 ou moins et aucune douleur signalée → la fois suivante, l'objectif monte d'un cran (+1 s, +2 pas…), dans la limite de deux par semaine. D'accord, ou autre condition ?
    b) Objectif raté : il reste le même, ou il redescend d'un cran après deux échecs d'affilée ?
    c) Un « record battu » (+20 XP) = dépasser ta meilleure valeur déjà enregistrée sur un exercice (la toute première fois ne compte pas) ? Faut-il limiter ce bonus (par exemple un seul +20 par séance) pour qu'on ne puisse pas « farmer » des records en faisant exprès un peu plus chaque fois ?
12. **Catalogue des six autres qualités** (bloque les tâches 36 à 39). Le socle demande les huit qualités chaque semaine, mais seuls Rester bas et Se placer sont validés. Le cahier a un premier jet pour les six autres, sans jeux (sauf en partie pour Réagir).
    a) L'agent reprend ce premier jet, ajoute un ou deux jeux par qualité, et tu valides sur ton téléphone ; ou b) l'étape 2 se limite à Rester bas, Se placer (et le Toucher en échauffement), le socle complet venant plus tard ?
    c) Confirmation : à l'étape 2, les fiches d'exercices sont en texte seulement (à quoi ça sert, consignes, erreurs, plus facile, plus dur, conseil de Gwen) ; la silhouette d'étoiles animée viendra dans une étape ultérieure ?
13. **Jeux et voix pendant l'effort** (bloque les tâches 52 à 55). La boucle minimale utilise d'abord des jeux qui n'ont besoin que du chrono (le déménageur, le ramasseur).
    a) Pour les annonces (« Coup droit ! », début et fin d'exercice) : la voix de synthèse du téléphone (une voix française d'Android, qui n'est pas « la voix de Gwen »), ou seulement des sons et des vibrations ?
    b) Quels jeux veux-tu à l'étape 2, et dans quel ordre : Coup droit ! Revers ! (voix), le Simon du ping, la course contre ton fantôme (vibrations), Un, deux, trois… Gwen ! (accéléromètre) ?
    c) As-tu un brassard de course ? Sans brassard, les jeux à capteur sont repoussés.
14. **Découpage par jour** (bloque les tâches 38 et 39). Le cahier propose : lundi léger (Se protéger, souplesse de Rester bas) ; mardi Se placer et Exploser ; mercredi Transmettre et Tenir la distance ; jeudi club, ou séance lourde les semaines d'après-midi (Rester bas cuisses, Réagir) ; vendredi repos ; week-end club, match ou repos ; Toucher en échauffement.
    a) On l'adopte tel quel comme règle de départ ?
    b) Les semaines où le jeudi est un jour de club : où vont Rester bas (cuisses) et Réagir pour que le socle reste complet ?
    c) Si une séance est sautée ou décalée (mardi manqué, fait le mercredi) : la séance du mercredi reste celle du mercredi, ou l'appli reprend celle qui manque, en respectant « jamais deux jours de suite la même zone » ?
    d) Un jour sans séance prévue (vendredi, dimanche libre) : peux-tu quand même lancer une séance si tu en as envie, ou seulement la mini-quête ?
15. **Douleurs et blessures** (bloque les tâches 16, 24, 44 et 45 ; concerne la 48).
    a) Liste des zones proposée : épaule, coude, poignet et avant-bras, haut du dos, bas du dos, hanche, cuisse, genou, mollet, cheville, autre. À compléter ou corriger ?
       **Réponse de Manu (2026-12-08) : liste adoptée telle quelle.**
    b) Une douleur signalée en fin de séance ou le mardi, sans déclarer de blessure : quel effet ? Proposition : les exercices qui sollicitent cette zone sont retirés des séances pendant quelques jours (combien ?), et Gwen propose le bouton blessure si la douleur revient.
    c) Blessure déclarée : les séances continuent sans la zone touchée, ou elles s'arrêtent jusqu'à ce que tu déclares la blessure guérie ?
    d) Au retour : reprise aux objectifs d'avant, ou objectifs baissés quelque temps ?
16. **Streak hebdomadaire** (bloque les tâches 41 et 42).
    a) Une semaine va du lundi au dimanche ?
    b) Le multiplicateur s'applique à tout l'XP de la semaine suivante (séances, club, match, mini-quête, repos) ou seulement aux séances ?
    c) Une semaine déclarée « congés » ou « pas de club » au point du lundi gèle-t-elle aussi la streak, comme juillet et les blessures ? Juillet = le mois entier ?
    d) Le cahier n'a pas encore de nom pour la streak (vocabulaire « à trouver ») : quel mot affiche-t-on ? Proposition provisoire : « semaines tenues ».
17. **Club, match et repos** (bloque la tâche 40).
    a) Comment les déclarer ? Proposition : le jour de club ou de match, une carte sur l'accueil « Club aujourd'hui ? » / « Match ? », validée en un tap (le résultat du match n'est jamais demandé), possible jusqu'au lendemain.
    b) XP de repos (10) : donnée automatiquement les jours de repos prévus, ou seulement si tu ouvres l'appli ce jour-là ?
    c) Confirmation : la consigne du club arrive avec l'IA (étape 5), rien à l'étape 2 ?
18. **Mini-quête** (bloque la tâche 49).
    a) Contenu de la mini-quête de 10 minutes : du Toucher (jongles) et de la mobilité, ou autre ?
    b) Si tu fais la mini-quête un jour de séance, peux-tu encore faire la séance le même jour ?
    c) Disponible tous les jours (repos, dimanche compris), une fois par jour au plus ?
19. **Déblocages par niveau** (bloque la tâche 56).
    a) Au niveau 1, tout le catalogue de Rester bas et Se placer est disponible, ou une partie est verrouillée et se débloque niveau après niveau ? Proposition : l'agent prépare un tableau (niveau → exercice, jeu ou variante plus dure) que tu valides.
    b) « Gwen ne donne une variante plus dure que si les performances suivent » : quelle condition, avant le Bilan ? Proposition : l'objectif de la version normale atteint sur trois séances.
    c) Un déblocage s'annonce-t-il (« nouvel exercice débloqué ») ou se découvre-t-il sans annonce, comme le refuge ?
20. **Séance interrompue** (concerne les tâches 20 et 27). Si tu arrêtes une séance en cours (imprévu, fatigue) : ce qui a été fait est enregistré, mais combien d'XP, et compte-t-elle pour la streak ? Proposition : 100 XP et compte pour la streak si au moins la moitié est faite, sinon l'XP de la mini-quête (20) sans compter pour la streak.
21. **Point du lundi** (bloque la tâche 47 ; concerne la 46).
    a) Effet de chaque réponse : « match ce week-end » → pas de séance lourde ni explosive la veille (règle du cahier) ; « pas de club » → le jour de club devient-il un jour de séance ? « congés » → plus de jours de séance possibles, ou la semaine reste la même ? « douleur » → comme une douleur signalée (Q15b) ; « changement de matériel » → simplement enregistré pour Gwen (utilisé à l'étape 5) ?
    b) Si tu n'ouvres l'appli que le mardi, la question est-elle posée à la première ouverture de la semaine ?
22. **Répliques de Gwen écrites à la main** (bloque la tâche 50). Proposition : l'agent écrit trois à cinq répliques par moment (accueil, début de séance, fin de séance selon l'effort, record, micro-progression, niveau, mini-quête, blessure, retour de blessure, point du lundi, état du mardi), le gardien-charte vérifie le ton, et tu les lis dans l'appli pour corriger ce qui sonne faux. D'accord, ou préfères-tu en écrire toi-même une partie ? Des moments à ajouter ?
23. **Première rencontre avec Gwen** (bloque la tâche 34). Proposition pour l'étape 2 : un questionnaire court où Gwen pose ses questions à sa façon (« Montre-moi ta raquette », « Tu bosses quand ? ») pour remplir le profil (club et couleurs, main, matériel, rythme de travail, jours de club et de match, équipement à la maison, douleurs du moment). La scène du prologue (les gradins, puis le refuge) serait faite plus tard. D'accord ? Faut-il demander le prénom du joueur ?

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

## Étape 2 — Boucle de base jouable, sans IA

Découpée le 2026-12-08 à partir du plan à jour de `CLAUDE.md` (refonte du cœur) et des sections utiles du cahier des charges.

**Objectif de fin d'étape** : sur l'APK, sans le PC, Manu fait ses vraies séances de la semaine. L'appli connaît son profil et son cycle de travail, génère par règles la séance du jour (socle des huit qualités, découpage par jour, au moins un jeu, 40 minutes au plus), guide l'effort avec le chrono et le « combien ? » pré-rempli, recueille la note d'effort et les douleurs, applique les micro-progressions, compte l'XP, les niveaux et la streak, accepte club, match, repos et mini-quête, gère le bouton blessure, le point du lundi et l'état du mardi, fait parler Gwen avec des répliques écrites à la main, et exporte les données à la main.

**Ordre choisi** : d'abord une boucle minimale (une séance de Rester bas ou Se placer faisable de bout en bout, tâches 16 à 25), puis la progression (XP, micro-progressions), puis le profil et la semaine complète, puis les extras.

**Hors de l'étape 2** (ne rien planifier ni coder) : Bilan de Gwen et statistiques, sauvegarde Google Drive (étape 3) ; Gwen animée, notifications et relances, refuge qui change (étape 4) ; objectifs, quêtes de chapitre, consigne du club, programme par l'IA (étape 5) ; ciel de carrière, voies et éveil (étape 6) ; saison, vacances scolaires (étape 7). Rien qui dépende des mécaniques supprimées : pas de points de caractéristique, pas de quatre caractéristiques, pas de paliers de coût, pas de constellations fixes ni de rangs, pas de titres, pas de « Fit Test ».

**Données préparées pour le Bilan de l'étape 3** : chaque série garde l'objectif et la valeur réalisée, avec la date (base des futures courbes) ; l'état de chaque exercice a une colonne « plafond » vide, que le Bilan remplira ; le profil enregistre l'équipement (vélo pour le test des 10 minutes, brassard pour les capteurs). On part de zéro : aucune donnée de la V1.

**Contenu secret** : aucune tâche de l'étape 2 n'en relève. Les répliques écrites à la main restent des répliques ordinaires.

**Conventions de l'étape** :
- le catalogue d'exercices et les règles de jeu sont du **code et des données TypeScript** (faciles à relire et à corriger) ; la base SQLite ne garde que ce que fait le joueur ;
- toute règle (générateur, XP, micro-progressions, streak, plan de la semaine) est une **fonction pure testée**, dans `src/` ; les écrans de `app/` restent minces ;
- dossiers nouveaux : `src/catalogue/`, `src/seance/`, `src/progression/`, `src/profil/`, `src/semaine/`, `src/gwen/`, `src/jeux/`, `src/components/seance/`, `app/seance/` ;
- toute nouvelle table passe par une **migration ajoutée à la fin** de `src/db/migrations.ts` (jamais de modification d'une migration livrée) ; chaque tâche qui touche la base vérifie que les données des versions précédentes sont conservées ;
- dépendances : vérifier la compatibilité avec Expo SDK 58 ; `npx expo install` échoue sur le conflit `react-dom` : installer avec `npm install <paquet>@<version proposée> --force` (voir tâche 8), et garder `react-dom` aligné sur `react` (voir tâche 15) ;
- les chiffres vus pendant l'effort font **au moins 48 pt** (remarque du gardien-charte, tâche 6) ;
- APK intermédiaires : versions 0.1.1, 0.1.2, 0.1.3 (versionCode 2, 3, 4 dans `app.config.ts`), APK de fin d'étape 0.2.0 (versionCode 5). Une mise à jour s'installe par-dessus l'ancienne version (même clé de signature EAS) et **garde les données**.

---

### Tâche 16 — Catalogue : format des exercices, huit qualités et Rester bas

**Bloquée par Q10a (valeurs de départ) et Q15a (liste des zones).**

**Objectif** : décrire un exercice sous forme de données, avec sa fiche, et saisir le catalogue validé de Rester bas (renfo et jeux).

**Déroulé prévu** :
- `src/catalogue/types.ts` : qualité, type de mesure (tenu au chrono, compté, distance en cm, jeu contre la montre), unité, valeur de départ (selon Q10a), pas de micro-progression (+1 s, +1 rép., +1 cm, +5 s…), séries et repos par défaut, zones du corps sollicitées, matériel requis, rôle possible (échauffement, bloc principal, retour au calme), drapeau « jeu », technique requise (aucune, voix, vibrations, capteur), fiche (à quoi ça sert à la table, 3 consignes clés, erreurs fréquentes, version plus facile, version plus dure, conseil de Gwen) ;
- `src/catalogue/qualites.ts` : les huit qualités (identifiant, nom affiché), sans couleur (les couleurs d'étoiles viendront avec le ciel de carrière) ;
- `src/catalogue/resterBas.ts` : les sept exercices de renfo et les quatre jeux du cahier (le ramasseur, le plafond, Un, deux, trois… Gwen !, bas et adroit), avec leurs micro-progressions du cahier ; séries, repos et valeurs de départ en premier jet de l'agent, regroupés pour être corrigés facilement par Manu.

**Fichiers concernés** : `src/catalogue/types.ts`, `src/catalogue/qualites.ts`, `src/catalogue/resterBas.ts`, `src/catalogue/__tests__/catalogue.test.ts`.

**Critères de fin** :
- les tests prouvent : identifiants uniques ; chaque exercice a une fiche complète (3 consignes) et au moins une zone ; les pas de micro-progression sont ceux du cahier ; aucun exercice avec saut ou impact ; les huit qualités existent, sans aucune trace de caractéristique ni de point ;
- rien de visible sur le téléphone (la fiche apparaît à la tâche 23).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (textes des fiches et conseils de Gwen).

---

### Tâche 17 — Catalogue : Se placer, et accès au catalogue

**Bloquée par Q10a.**

**Objectif** : saisir le catalogue validé de Se placer et offrir un point d'accès unique au catalogue.

**Déroulé prévu** : `src/catalogue/sePlacer.ts` (cinq exercices et quatre jeux du cahier : Coup droit ! Revers !, le Simon du ping, la course contre ton fantôme, le déménageur ; les jeux qui demandent la voix, les vibrations ou un capteur sont marqués comme tels pour que le générateur les ignore tant qu'ils ne sont pas faits) ; `src/catalogue/index.ts` (catalogue complet, recherche par identifiant, par qualité, par rôle, filtrage par technique disponible et par matériel).

**Fichiers concernés** : `src/catalogue/sePlacer.ts`, `src/catalogue/index.ts`, `src/catalogue/__tests__/catalogue.test.ts`.

**Critères de fin** :
- les tests prouvent : mêmes garanties qu'à la tâche 16 pour Se placer ; le filtrage « aucune technique » renvoie au moins un jeu (le déménageur ou le ramasseur), ce qui permet d'avoir un jeu dans chaque séance dès la boucle minimale.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (fiches).

---

### Tâche 18 — Base : séances, séries et douleurs (migration 2)

**Objectif** : enregistrer ce que le joueur fait réellement, de façon durable.

**Déroulé prévu** : migration 2 avec trois tables : `seance` (début, fin, type : normale, légère, mini-quête ; statut : terminée, interrompue ; qualités travaillées ; note d'effort ; durée réelle), `serie` (séance, exercice, ordre, numéro de série, objectif, valeur réalisée, unité), `douleur` (date, zone, origine : fin de séance, état du mardi, point du lundi ; séance facultative). `src/db/seances.ts` : créer une séance, ajouter une série, terminer, lire les dernières séances.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/seances.ts`, `src/db/__tests__/seances.test.ts`.

**Critères de fin** :
- les tests (base SQLite en mémoire, comme à la tâche 8) prouvent : une base en version 1 passe en version 2 sans perdre la date de première ouverture ; une séance et ses séries s'enregistrent et se relisent ;
- l'appli s'ouvre toujours dans Expo Go ; À propos affiche « version 2 ».

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 19 — Générateur de séance, version 1

**Objectif** : produire par règles une séance complète, courte, avec au moins un jeu, à partir du catalogue de Rester bas et Se placer.

**Déroulé prévu** : `src/seance/types.ts` (séance prévue : blocs, exercices, séries, objectifs, repos, durée estimée) ; `src/seance/generateur.ts`, fonction pure qui reçoit la date, les dernières séances, le catalogue et les techniques disponibles, et renvoie : échauffement d'environ 5 minutes, bloc principal sur une qualité, au moins un jeu, retour au calme d'environ 3 minutes. **Règle provisoire** jusqu'à la tâche 39 : le bloc principal alterne Rester bas et Se placer d'une séance à l'autre, pour ne jamais charger la même zone deux fois de suite. Tirage reproductible (graine) pour les tests.

**Fichiers concernés** : `src/seance/types.ts`, `src/seance/generateur.ts`, `src/seance/__tests__/generateur.test.ts`.

**Critères de fin** :
- les tests prouvent : au moins un jeu par séance ; durée estimée de 40 minutes au plus et entre 20 et 30 minutes quand le catalogue le permet ; ordre échauffement → bloc → retour au calme ; jamais d'exercice qui demande une technique ou un matériel absents ; alternance des qualités.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 20 — Déroulé de séance (machine d'états)

**Concerne Q20** (la machine enregistre seulement qu'une séance est interrompue ; l'XP correspondante est décidée à la tâche 27).

**Objectif** : décrire, sans écran, l'enchaînement d'une séance pour que les écrans restent simples et que la logique soit testée.

**Déroulé prévu** : `src/seance/deroule.ts`, états (exercice à démarrer, chrono en cours, saisie du « combien ? », repos, exercice suivant, fin) et actions (démarrer, arrêter le chrono, valider ou corriger la valeur, passer l'exercice, arrêter la séance). Un exercice passé ou une séance arrêtée ne déclenchent aucune pénalité.

**Fichiers concernés** : `src/seance/deroule.ts`, `src/seance/__tests__/deroule.test.ts`.

**Critères de fin** :
- les tests prouvent : une séance se déroule jusqu'à la fin dans l'ordre prévu ; le « combien ? » est pré-rempli avec l'objectif ; un exercice tenu prend la valeur du chrono ; passer un exercice et arrêter la séance sont possibles à tout moment et le résultat le dit.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 21 — Écran « Séance du jour » depuis l'accueil

**Objectif** : depuis l'accueil, voir la séance prévue avant de la lancer.

**Déroulé prévu** : bouton « Séance du jour » sur l'accueil ; écran d'aperçu : qualité travaillée, liste des exercices (le jeu mis en avant), durée estimée, bouton pour commencer. Pas de couleur en dur, composants de `src/theme/` et `src/components/`.

**Fichiers concernés** : `app/index.tsx`, `app/seance/index.tsx`, `src/components/seance/LigneExercice.tsx`.

**Critères de fin** :
- sur le téléphone : Accueil → « Séance du jour » → aperçu lisible à bout de bras, avec au moins un jeu et une durée de 40 minutes au plus ; le retour ramène à l'accueil ;
- Gwen et le titre restent bien placés sur l'accueil.

**Agents** : testeur (rendu sans erreur), relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 22 — Écran d'exercice : chrono et « combien ? »

**Objectif** : faire l'effort avec presque aucune saisie.

**Déroulé prévu** : écran de séance en cours branché sur `deroule.ts` : nom de l'exercice, objectif en gros chiffres, **gros bouton** pour lancer et arrêter le chrono (exercices tenus et jeux contre la montre), « combien ? » pré-rempli avec boutons + et − (exercices comptés), décompte du repos, passage à l'exercice suivant ; écran maintenu allumé pendant la séance (vérifier la dépendance `expo-keep-awake` pour le SDK 58) ; chaque série est enregistrée en base au fil de l'eau (une fermeture de l'appli ne fait pas tout perdre).

**Fichiers concernés** : `app/seance/en-cours.tsx`, `src/components/seance/Chrono.tsx`, `src/components/seance/SaisieCombien.tsx`, `package.json`.

**Critères de fin** :
- sur le téléphone : un exercice tenu se fait avec deux taps (lancer, arrêter) ; un exercice compté se valide en un tap si l'objectif est atteint ; le repos se décompte ; l'écran ne s'éteint pas ; les chiffres font au moins 48 pt ;
- les séries apparaissent en base (vérifié par le testeur).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 23 — Fiche d'exercice pendant la séance

**Concerne Q12c** (fiche en texte seulement).

**Objectif** : expliquer chaque exercice d'un geste, sans perdre le fil de la séance (leçon de la V1).

**Déroulé prévu** : composant de fiche (à quoi ça sert à la table, 3 consignes, erreurs fréquentes, plus facile, plus dur, conseil de Gwen avec son buste « sérieuse ») ouvert par un bouton bien visible sur l'écran d'exercice et sur l'aperçu ; le chrono continue s'il tourne.

**Fichiers concernés** : `src/components/seance/FicheExercice.tsx`, `app/seance/en-cours.tsx`, `app/seance/index.tsx`.

**Critères de fin** :
- sur le téléphone : la fiche s'ouvre et se ferme d'un tap, elle est lisible, et le chrono n'est ni remis à zéro ni arrêté.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 24 — Fin de séance : note d'effort et douleur

**Bloquée par Q15a (liste des zones).**

**Objectif** : clore la séance avec la note d'effort de 1 à 10 et, si besoin, la zone douloureuse.

**Déroulé prévu** : écran de fin : note d'effort en gros boutons 1 à 10 (échelle RPE, avec une phrase courte par repère), question « Quelque chose t'a fait mal ? » (« Non » par défaut, sinon choix de la zone), enregistrement, retour à l'accueil. La note d'effort ne rapporte rien (elle doit rester honnête). À propos affiche le nombre de séances enregistrées, pour vérifier la persistance.

**Fichiers concernés** : `app/seance/fin.tsx`, `src/components/seance/EvaluationFin.tsx`, `src/db/seances.ts`, `app/a-propos.tsx`.

**Critères de fin** :
- sur le téléphone : une séance complète se termine en deux taps (note, « Non ») ; une douleur se déclare en un tap de plus ;
- après fermeture complète de l'appli, À propos affiche toujours le bon nombre de séances.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 25 — [MANU] Boucle minimale : première vraie séance sur l'APK 0.1.1

**Objectif** : faire une vraie séance de bout en bout sur le téléphone, sans le PC.

**À faire par l'agent** : version 0.1.1 et `versionCode` 2 dans `app.config.ts`, entrée du CHANGELOG.

**À faire par Manu** : `eas.cmd build --profile preview --platform android`, installer l'APK **par-dessus** la version 0.1.0 (sans désinstaller), faire une séance réelle.

**Fichiers concernés** : `app.config.ts`, `CHANGELOG.md` ; étiquette git `v0.1.1` après validation.

**Critères de fin** :
- la mise à jour s'installe sans désinstaller ; la date de première ouverture n'a pas changé ;
- une séance réelle se fait du début à la fin sans le PC, en 40 minutes au plus, avec au moins un jeu ;
- À propos compte la séance ;
- les retours de Manu sur les valeurs du catalogue (départ, séries, repos) sont notés dans le statut de cette tâche, pour être appliqués avant la tâche 29.

**Agents** : relecteur. **Interface / Gwen** : non (déjà vérifié).

---

### Tâche 26 — XP et niveaux : barème et courbe

**Objectif** : inscrire le barème d'XP et la courbe de niveaux, en un seul endroit, comme règles pures.

**Déroulé prévu** : `src/progression/xp.ts` : barème provisoire de `CLAUDE.md` (séance 100, séance légère du lundi 70, club 60, match 40, mini-quête 20, repos 10, record +20 ; Bilan, étape et quête de chapitre déclarés pour plus tard), **aucun bonus d'effort** ; `src/progression/niveaux.ts` : 400 XP pour passer au niveau 2, puis 6 % de plus à chaque niveau ; niveau à partir de l'XP totale, XP dans le niveau en cours, XP restante. Arrondi choisi et expliqué en commentaire.

**Fichiers concernés** : `src/progression/xp.ts`, `src/progression/niveaux.ts`, `src/progression/__tests__/xp-niveaux.test.ts`.

**Critères de fin** :
- les tests prouvent : 0 XP → niveau 1 ; 399 → niveau 1 ; 400 → niveau 2 ; le passage 2→3 demande 6 % de plus que le 1→2 ; la note d'effort ne change jamais l'XP ; pas de niveau maximum.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 27 — Journal d'XP en base (migration 3)

**Concerne Q20** (XP d'une séance interrompue ; tant que Q20 n'est pas tranchée, une séance interrompue ne rapporte rien et le cas est signalé dans le code).

**Objectif** : enregistrer chaque gain d'XP, avec sa source, pour pouvoir calculer niveau et streak et garder l'historique.

**Déroulé prévu** : migration 3, table `gain_xp` (date, source, XP de base, multiplicateur — 1 en attendant la streak —, XP finale, référence à la séance) ; `src/db/xp.ts` (ajouter un gain, XP totale) ; la fin de séance enregistre 100 XP.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/xp.ts`, `app/seance/fin.tsx`, `src/db/__tests__/xp.test.ts`.

**Critères de fin** :
- les tests prouvent : migration 2 → 3 sans perte de séances ; une séance terminée ajoute un seul gain de 100 XP, même si l'écran de fin est rouvert.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 28 — Afficher l'XP et le niveau

**Objectif** : voir l'XP gagnée en fin de séance et son niveau sur l'accueil.

**Déroulé prévu** : composant de barre d'XP en lumière d'étoiles qui se remplit ; récapitulatif de fin (+100 XP, barre, passage de niveau signalé simplement) ; niveau et barre discrète sur l'accueil.

**Fichiers concernés** : `src/components/BarreXp.tsx`, `app/seance/fin.tsx`, `app/index.tsx`.

**Critères de fin** :
- sur le téléphone : après une séance, « +100 XP » et la barre qui avance ; l'accueil affiche le niveau et la barre ; aucune couleur en dur.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 29 — Micro-progressions : règles

**Bloquée par Q10b et Q11.**

**Objectif** : calculer, par règles, le nouvel objectif d'un exercice après une séance.

**Déroulé prévu** : `src/progression/microProgressions.ts`, fonction pure : reçoit l'exercice (pas de progression), son état (objectif, record, plafond), les séries de la séance, la note d'effort, les douleurs et les micro-progressions déjà appliquées dans la semaine ; renvoie le nouvel objectif, la micro-progression éventuelle et le record éventuel. Au plus deux micro-progressions par exercice et par semaine ; plafond provisoire selon Q10b ; plafond du Bilan pris en compte s'il existe (préparé pour l'étape 3, vide pour l'instant).

**Fichiers concernés** : `src/progression/microProgressions.ts`, `src/progression/__tests__/microProgressions.test.ts`.

**Critères de fin** :
- les tests prouvent : jamais plus de deux micro-progressions par exercice et par semaine ; jamais au-delà du plafond ; le pas est celui du catalogue ; les cas de Q11 (déclenchement, échec, record).

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 30 — État des exercices en base (migration 4) et application

**Bloquée par Q10 et Q11.**

**Objectif** : retenir l'objectif courant et le record de chaque exercice, et appliquer les micro-progressions en fin de séance.

**Déroulé prévu** : migration 4, tables `etat_exercice` (exercice, objectif courant, record, plafond — vide jusqu'au premier Bilan —) et `micro_progression` (date, exercice, ancien et nouvel objectif) ; `src/db/exercices.ts` ; le générateur lit l'objectif courant (sinon la valeur de départ, selon Q10a) ; la fin de séance applique les règles de la tâche 29.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/exercices.ts`, `src/seance/generateur.ts`, `app/seance/fin.tsx`.

**Critères de fin** :
- les tests prouvent : migration 3 → 4 sans perte ; après une séance réussie, la séance suivante propose le nouvel objectif ; l'historique des micro-progressions est conservé.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 31 — Fin de séance : micro-progressions et records

**Bloquée par Q11.**

**Objectif** : montrer les petites victoires de la séance et créditer les records.

**Déroulé prévu** : sur l'écran de fin, liste courte « Chaise contre le mur : 45 s → 46 s la prochaine fois » et records battus (+20 XP, enregistrés dans le journal d'XP selon Q11c) ; le palier suivant toujours affiché.

**Fichiers concernés** : `app/seance/fin.tsx`, `src/components/seance/RecapProgressions.tsx`, `src/db/xp.ts`.

**Critères de fin** :
- sur le téléphone : après un objectif atteint, la micro-progression s'affiche ; un record ajoute +20 XP (une seule fois) ; une séance sans progrès n'affiche aucun message de reproche.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 32 — [MANU] APK 0.1.2 : XP, niveaux et micro-progressions

**À faire par l'agent** : version 0.1.2, `versionCode` 3, CHANGELOG. **À faire par Manu** : build, installation par-dessus, quelques séances réelles.

**Fichiers concernés** : `app.config.ts`, `CHANGELOG.md` ; étiquette `v0.1.2`.

**Critères de fin** :
- les séances de la 0.1.1 sont toujours comptées ;
- l'XP s'accumule, le niveau s'affiche, les micro-progressions apparaissent et sont reprises à la séance suivante ;
- retours de Manu notés (rythme des micro-progressions, valeurs de départ).

**Agents** : relecteur. **Interface / Gwen** : non.

---

### Tâche 33 — Profil et cycle de travail : données et calcul (migration 5)

**Objectif** : enregistrer le profil du joueur et calculer seul le poste de chaque semaine.

**Déroulé prévu** : migration 5, table `profil` (une ligne : club et couleurs, main, matériel, équipement à la maison — vélo, table, robot, brassard, élastique —, cycle de travail : suite des postes et semaine de référence, jours de club selon le poste, jours de match, douleurs du moment) ; `src/db/profil.ts` ; `src/profil/cycle.ts` : poste d'une semaine donnée.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/profil.ts`, `src/profil/cycle.ts`, `src/profil/__tests__/cycle.test.ts`.

**Critères de fin** :
- les tests prouvent : alternance matin / après-midi correcte avant et après la semaine de référence, y compris au passage d'une année ; jours de club selon le poste ; migration 4 → 5 sans perte.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 34 — Première rencontre : Gwen pose ses questions

**Bloquée par Q23.**

**Objectif** : remplir le profil par une courte conversation avec Gwen, et non par un formulaire.

**Déroulé prévu** : tant que le profil est vide, l'accueil propose la rencontre ; écrans courts : Gwen en buste, sa question, des réponses rapides (club et couleurs, main, matériel, équipement à la maison, douleurs du moment). Le joueur peut s'arrêter et reprendre ; rien n'est définitif.

**Fichiers concernés** : `app/profil/index.tsx`, `src/components/QuestionGwen.tsx`, `src/profil/questions.ts`, `app/index.tsx`.

**Critères de fin** :
- sur le téléphone : la rencontre se fait en quelques minutes, chaque réponse en un ou deux taps (le nom du club au clavier) ; Gwen est bien cadrée ; le profil est conservé après fermeture.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 35 — Profil : cycle de travail, jours de club et de match, modification

**Objectif** : déclarer une fois le cycle de travail et les jours de club et de match, et pouvoir tout modifier ensuite.

**Déroulé prévu** : écran du rythme (poste de cette semaine, alternance, jours de club selon le poste, jours de match) ; écran « Mon profil » récapitulatif, chaque réponse modifiable ; accès depuis l'accueil.

**Fichiers concernés** : `app/profil/rythme.tsx`, `app/profil/modifier.tsx`, `app/index.tsx`.

**Critères de fin** :
- sur le téléphone : Manu déclare son cycle une fois ; l'appli affiche le bon poste pour cette semaine et la suivante ; toute réponse se modifie sans perte des séances.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 36 — Catalogue : Transmettre, Exploser, Tenir la distance

**Bloquée par Q12.**

**Objectif** : compléter le catalogue pour trois qualités, selon la réponse de Manu.

**Déroulé prévu** : premier jet du cahier (planche, dead bug, tapping, démarrages courts, vélo continu et fractionné…), avec fiches, zones, matériel (le vélo n'est proposé que si le profil l'indique) et jeux selon Q12 ; même format qu'aux tâches 16 et 17.

**Fichiers concernés** : `src/catalogue/transmettre.ts`, `src/catalogue/exploser.ts`, `src/catalogue/tenirLaDistance.ts`, `src/catalogue/index.ts`.

**Critères de fin** :
- les tests de catalogue passent pour ces qualités (fiches complètes, aucun saut ni impact, pas de micro-progression du cahier) ;
- Manu valide la liste en lisant les fiches sur son téléphone (tâche 43).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (fiches).

---

### Tâche 37 — Catalogue : Se protéger, Réagir, Toucher

**Bloquée par Q12.**

**Objectif** : compléter le catalogue pour les trois dernières qualités ; le Toucher sert en échauffement et en mini-quête.

**Déroulé prévu** : premier jet du cahier (mobilité des épaules, bird dog, équilibre, réaction à la vibration, jongles…), même format ; les exercices qui demandent vibrations ou capteurs sont marqués comme tels.

**Fichiers concernés** : `src/catalogue/seProteger.ts`, `src/catalogue/reagir.ts`, `src/catalogue/toucher.ts`, `src/catalogue/index.ts`.

**Critères de fin** : comme la tâche 36 ; au moins deux exercices de Toucher utilisables en échauffement sans technique particulière.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (fiches).

---

### Tâche 38 — Plan de la semaine : socle et découpage par jour

**Bloquée par Q14.**

**Objectif** : construire par règles la semaine type : le type de chaque jour et les qualités travaillées.

**Déroulé prévu** : `src/semaine/regles.ts` (table du découpage par jour, en un seul endroit) ; `src/semaine/plan.ts`, fonction pure : reçoit le profil, le poste de la semaine, le lundi, et (pour plus tard) les déclarations du point du lundi et les blessures ; renvoie sept jours (séance légère, séance, club, match, repos, libre) avec leurs qualités.

**Fichiers concernés** : `src/semaine/regles.ts`, `src/semaine/plan.ts`, `src/semaine/__tests__/plan.test.ts`.

**Critères de fin** :
- les tests prouvent, pour une semaine du matin et une semaine d'après-midi : les huit qualités sont travaillées dans la semaine (le Toucher en échauffement compte) ; jamais deux jours de suite sur la même zone ; pas de jambes explosives la veille d'un club ou d'un match ; le jeudi suit le poste ; les cas de Q14.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 39 — Séance du jour branchée sur le plan de la semaine

**Bloquée par Q14 (c et d).**

**Objectif** : remplacer la règle provisoire de la tâche 19 par le plan de la semaine.

**Déroulé prévu** : le générateur prend les qualités du jour, fait une séance légère le lundi (enregistrée comme telle, 70 XP), met le Toucher dans l'échauffement, tient compte du matériel du profil ; l'aperçu indique le type du jour (« Aujourd'hui : club », « repos ») et applique Q14d pour les jours sans séance.

**Fichiers concernés** : `src/seance/generateur.ts`, `src/seance/__tests__/generateur.test.ts`, `app/seance/index.tsx`, `app/seance/fin.tsx`.

**Critères de fin** :
- les tests prouvent : la séance d'un mardi travaille les qualités du mardi ; le lundi est léger et rapporte 70 XP ; toujours au moins un jeu et 40 minutes au plus ;
- sur le téléphone : l'aperçu annonce le bon type de jour.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (aperçu).

---

### Tâche 40 — Club, match et repos

**Bloquée par Q17.**

**Objectif** : créditer le club, le match et le repos sans saisie inutile, sans jamais demander le résultat d'un match.

**Déroulé prévu** : carte sur l'accueil les jours concernés (selon le plan de la semaine), validée en un tap ; gains enregistrés dans le journal d'XP (club 60, match 40, repos 10 selon Q17b) ; une seule déclaration par jour et par type.

**Fichiers concernés** : `src/components/DeclarationJour.tsx`, `app/index.tsx`, `src/db/xp.ts`.

**Critères de fin** :
- sur le téléphone : un jour de club, un tap → +60 XP ; un match → +40 XP, sans aucune question sur le score ; impossible de déclarer deux fois le même jour ;
- les tests vérifient les montants et l'absence de doublon.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 41 — Streak hebdomadaire : calcul et multiplicateur

**Bloquée par Q16.**

**Objectif** : calculer la streak et son multiplicateur d'XP, sans jamais rien retirer de ce qui est acquis.

**Déroulé prévu** : `src/progression/streak.ts`, fonction pure : semaine validée avec trois séances de l'appli (la séance légère compte, ni le club, ni le match, ni la mini-quête) ; multiplicateur ×1,1, ×1,2, puis ×1,3 au plus ; retour à ×1 si une semaine n'est pas validée ; semaines gelées (juillet, périodes de blessure reçues en paramètre, et selon Q16c) ni gagnées ni perdues. Le journal d'XP applique le multiplicateur selon Q16b.

**Fichiers concernés** : `src/progression/streak.ts`, `src/progression/__tests__/streak.test.ts`, `src/db/xp.ts`.

**Critères de fin** :
- les tests prouvent : 3 séances → semaine validée ; plafond ×1,3 ; une semaine manquée ramène à ×1 sans toucher à l'XP ni au niveau ; une semaine de juillet ou de blessure ne casse rien.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 42 — Afficher la streak

**Bloquée par Q16d (nom affiché).**

**Objectif** : montrer la régularité comme un gain, jamais comme une menace (leçon de la V1).

**Déroulé prévu** : composant discret (semaines validées, séances de la semaine sur trois, multiplicateur en cours) sur l'accueil et l'écran de fin ; aucun compte à rebours ni message de perte.

**Fichiers concernés** : `src/components/Streak.tsx`, `app/index.tsx`, `app/seance/fin.tsx`.

**Critères de fin** :
- sur le téléphone : la progression de la semaine (1/3, 2/3, 3/3) et le multiplicateur sont lisibles ; aucune formulation culpabilisante (vérifié par le gardien-charte).

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 43 — [MANU] APK 0.1.3 : profil, semaine complète, streak, club et match

**À faire par l'agent** : version 0.1.3, `versionCode` 4, CHANGELOG. **À faire par Manu** : build, installation par-dessus, une semaine réelle complète.

**Fichiers concernés** : `app.config.ts`, `CHANGELOG.md` ; étiquette `v0.1.3`.

**Critères de fin** :
- données des versions précédentes conservées ;
- la rencontre avec Gwen remplit le profil ; le poste de la semaine est juste ;
- chaque jour propose la bonne séance (ou club, ou repos) ; les huit qualités sont travaillées dans la semaine ;
- trois séances valident la semaine et le multiplicateur s'applique la semaine suivante ;
- Manu valide les fiches des six nouvelles qualités.

**Agents** : relecteur. **Interface / Gwen** : non.

---

### Tâche 44 — Bouton blessure (migration 6)

**Bloquée par Q15 (c et d).**

**Objectif** : pouvoir déclarer une blessure à tout moment, puis sa guérison.

**Déroulé prévu** : migration 6, table `blessure` (zone, début, fin éventuelle, note libre) ; `src/db/blessures.ts` ; écran de déclaration et de guérison ; bouton toujours accessible depuis l'en-tête de tous les écrans.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/blessures.ts`, `app/blessure.tsx`, `app/_layout.tsx`.

**Critères de fin** :
- sur le téléphone : le bouton est visible depuis l'accueil, l'aperçu et la séance en cours ; une blessure se déclare en deux taps (bouton, zone) et se lève en un tap ;
- les tests prouvent la migration 5 → 6 sans perte.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 45 — Programme adapté aux douleurs et blessures, streak gelée

**Bloquée par Q15 (b, c et d).**

**Objectif** : que les douleurs signalées et les blessures déclarées changent réellement les séances, et gèlent la streak.

**Déroulé prévu** : le générateur retire les exercices qui sollicitent une zone douloureuse ou blessée (règles de Q15) ; le plan de la semaine reçoit les blessures ; la streak reçoit les périodes de blessure.

**Fichiers concernés** : `src/seance/generateur.ts`, `src/semaine/plan.ts`, `src/db/xp.ts`, `src/seance/__tests__/adaptation.test.ts`.

**Critères de fin** :
- les tests prouvent : aucun exercice sollicitant une zone blessée ; la séance garde au moins un jeu et reste cohérente ; une semaine de blessure ne fait ni gagner ni perdre la streak.

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 46 — Point du lundi : la question et les réponses rapides (migration 7)

**Concerne Q21b.**

**Objectif** : poser une seule question en début de semaine, « Quelque chose de spécial cette semaine ? », avec des réponses en un tap.

**Déroulé prévu** : migration 7, table `point_semaine` (lundi de la semaine, réponses, zone si douleur) ; `src/db/semaine.ts` ; écran avec Gwen et les réponses rapides (rien — par défaut —, match ce week-end, pas de club, congés, douleur, changement de matériel) ; proposé sur l'accueil à la première ouverture de la semaine, jamais bloquant.

**Fichiers concernés** : `src/db/migrations.ts`, `src/db/semaine.ts`, `app/point-du-lundi.tsx`, `app/index.tsx`.

**Critères de fin** :
- sur le téléphone : le lundi, la question apparaît ; « Rien » se valide en un tap ; elle ne revient pas dans la semaine ; on peut l'ignorer sans conséquence.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 47 — Point du lundi : effets sur la semaine

**Bloquée par Q21a.**

**Objectif** : que les réponses du lundi changent réellement le plan de la semaine.

**Déroulé prévu** : le plan de la semaine lit les réponses (match ce week-end, pas de club, congés, douleur) selon les règles de Q21 ; « changement de matériel » est seulement conservé.

**Fichiers concernés** : `src/semaine/plan.ts`, `src/semaine/__tests__/plan.test.ts`, `src/seance/generateur.ts`.

**Critères de fin** :
- les tests prouvent chaque effet de Q21 (par exemple : match ce week-end → pas de séance lourde ni explosive la veille).

**Agents** : testeur, relecteur. **Interface / Gwen** : non.

---

### Tâche 48 — État du corps du mardi

**Concerne Q15b** (effet d'une douleur inhabituelle, appliqué par la tâche 45).

**Objectif** : avant la première séance chargée de la semaine, demander comment va le corps, en un tap.

**Déroulé prévu** : avant la séance du mardi, écran court avec Gwen : « ça va », « courbatures » (normal, rien ne change), « douleur inhabituelle » (choix de la zone, enregistrée dans la table `douleur` avec l'origine « mardi ») ; puis la séance s'affiche, adaptée si besoin.

**Fichiers concernés** : `app/etat-du-corps.tsx`, `app/seance/index.tsx`, `src/db/seances.ts`.

**Critères de fin** :
- sur le téléphone : le mardi, la question apparaît avant la séance et se règle en un tap ; une douleur inhabituelle modifie la séance proposée ; les autres jours, rien n'apparaît.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 49 — Mini-quête

**Bloquée par Q18.**

**Objectif** : une mini-quête honnête d'environ 10 minutes pour les mauvais jours.

**Déroulé prévu** : `src/seance/miniQuete.ts` (génération selon Q18a, au moins un jeu si possible) ; lancement depuis l'aperçu de la séance du jour ou l'accueil ; réutilise le déroulé et l'écran d'exercice ; 20 XP, type « mini-quête », ne compte pas pour la streak.

**Fichiers concernés** : `src/seance/miniQuete.ts`, `src/seance/__tests__/miniQuete.test.ts`, `app/seance/index.tsx`, `app/seance/fin.tsx`.

**Critères de fin** :
- les tests prouvent : environ 10 minutes, 20 XP, ne valide pas la streak, règles de Q18 (b et c) ;
- sur le téléphone : la mini-quête se lance en deux taps et se termine comme une séance.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 50 — Répliques de Gwen : la banque et le choix

**Bloquée par Q22.**

**Objectif** : écrire à la main les répliques de Gwen par moment, et choisir la bonne sans se répéter.

**Déroulé prévu** : `src/gwen/repliques.ts` : pour chaque moment (liste de Q22), plusieurs répliques avec leur expression (neutre, fière, moqueuse, sérieuse, tendre, surprise) et des emplacements pour les chiffres (« +2 pas », « 46 s ») ; `src/gwen/choisirReplique.ts` : choix selon le moment et le contexte (effort élevé, record…), sans répéter les dernières. Ton : coach qui parle en données, chaleur, humour dirigé vers les situations, jamais de pitié, jamais de rival, jamais contre une difficulté réelle.

**Fichiers concernés** : `src/gwen/repliques.ts`, `src/gwen/choisirReplique.ts`, `src/gwen/__tests__/repliques.test.ts`.

**Critères de fin** :
- les tests prouvent : au moins trois répliques par moment ; chaque expression existe dans les sprites ; aucun emplacement de chiffre laissé vide ; pas de répétition immédiate ;
- le gardien-charte valide le ton.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 51 — Gwen parle dans l'appli

**Objectif** : faire apparaître les répliques de Gwen aux bons moments, avec l'expression qui va avec.

**Déroulé prévu** : composant de bulle de réplique (lumière d'étoiles, lisible) ; sur l'accueil (Gwen en pied change d'expression), l'aperçu de séance et l'écran de fin (micro-progression, record, niveau).

**Fichiers concernés** : `src/components/gwen/BulleGwen.tsx`, `app/index.tsx`, `app/seance/index.tsx`, `app/seance/fin.tsx`.

**Critères de fin** :
- sur le téléphone : Gwen dit une phrase adaptée à chaque moment, avec une expression cohérente ; la bulle ne cache ni les boutons ni Gwen ; aucune couleur en dur.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 52 — Annonces et vibrations pendant l'effort

**Bloquée par Q13a.**

**Objectif** : ne pas avoir à regarder l'écran : début, fin et changement d'exercice annoncés.

**Déroulé prévu** : `src/seance/annonces.ts` (quoi annoncer et quand : 3-2-1, début, fin de série, fin du repos, exercice suivant) ; vibrations (`expo-haptics`) et, selon Q13a, voix de synthèse (`expo-speech`), compatibilité SDK 58 vérifiée ; branchement sur l'écran d'exercice ; réglage pour couper le son.

**Fichiers concernés** : `src/seance/annonces.ts`, `src/seance/__tests__/annonces.test.ts`, `app/seance/en-cours.tsx`, `package.json`.

**Critères de fin** :
- sur le téléphone : on suit une séance sans regarder l'écran, sauf pour le « combien ? » ;
- les tests prouvent l'ordre des annonces.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (textes annoncés).

---

### Tâche 53 — Jeu « Coup droit ! Revers ! »

**Bloquée par Q13 (a et b).** Si Manu choisit un autre jeu en premier, cette tâche l'accueille à la place.

**Objectif** : premier jeu qui utilise la voix : le téléphone annonce le côté, le joueur se déplace et fait le coup à vide.

**Déroulé prévu** : `src/jeux/coupDroitRevers.ts` (suite aléatoire, rythme, durée, mesure du jeu) ; composant de jeu affiché par l'écran d'exercice ; le jeu est marqué disponible dans le catalogue.

**Fichiers concernés** : `src/jeux/coupDroitRevers.ts`, `src/components/jeux/JeuCoupDroitRevers.tsx`, `app/seance/en-cours.tsx`, `src/catalogue/sePlacer.ts`.

**Critères de fin** :
- sur le téléphone : le jeu apparaît dans certaines séances, les annonces sont audibles et imprévisibles ;
- les tests prouvent une suite non répétitive et une durée respectée.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 54 — Jeu par vibrations (selon Q13b, par exemple « la course contre ton fantôme »)

**Bloquée par Q13b.**

**Objectif** : deuxième jeu, sans regarder l'écran : le téléphone vibre au rythme du record.

**Déroulé prévu** : logique du jeu dans `src/jeux/`, composant de jeu, branchement sur l'écran d'exercice, disponibilité dans le catalogue.

**Fichiers concernés** : `src/jeux/fantome.ts`, `src/components/jeux/JeuFantome.tsx`, `app/seance/en-cours.tsx`, `src/catalogue/sePlacer.ts`.

**Critères de fin** : sur le téléphone, le jeu se joue en séance et son résultat devient le nouveau record à battre ; tests de la logique.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 55 — Jeu à capteur « Un, deux, trois… Gwen ! » (avec brassard)

**Bloquée par Q13 (b et c).** Faite seulement si Manu a un brassard ; sinon reportée.

**Objectif** : premier jeu qui utilise l'accéléromètre : se figer en position basse quand le son s'arrête.

**Déroulé prévu** : `expo-sensors` (compatibilité SDK 58 vérifiée), détection de mouvement à seuil réglable, jeu proposé seulement si le profil indique un brassard.

**Fichiers concernés** : `src/jeux/unDeuxTrois.ts`, `src/components/jeux/JeuUnDeuxTrois.tsx`, `src/catalogue/resterBas.ts`, `package.json`.

**Critères de fin** : sur le téléphone, avec le brassard, un mouvement pendant le silence est détecté et un joueur immobile ne l'est pas ; tests de la détection sur des mesures fictives.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 56 — Déblocages par niveau

**Bloquée par Q19.**

**Objectif** : que les niveaux débloquent de nouveaux exercices, jeux et variantes plus dures, données seulement si les performances suivent.

**Déroulé prévu** : `src/progression/deblocages.ts` (tableau niveau → contenu, validé par Manu) ; le générateur n'utilise que le contenu débloqué et n'emploie une variante plus dure que selon Q19b ; annonce ou non selon Q19c.

**Fichiers concernés** : `src/progression/deblocages.ts`, `src/progression/__tests__/deblocages.test.ts`, `src/seance/generateur.ts`, `app/seance/fin.tsx`.

**Critères de fin** :
- les tests prouvent : rien de verrouillé n'apparaît ; une variante plus dure n'arrive qu'avec les performances requises ; monter de niveau ne change jamais un objectif à lui seul.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui.

---

### Tâche 57 — Export manuel des données

**Objectif** : pouvoir sortir toutes ses données du téléphone, à la main, en attendant la sauvegarde automatique de l'étape 3.

**Déroulé prévu** : `src/db/export.ts` (toutes les tables en un fichier JSON daté, avec la version de la base et de l'appli) ; bouton « Exporter mes données » dans À propos, partage par le menu Android (`expo-file-system`, `expo-sharing`, compatibilité SDK 58 vérifiée).

**Fichiers concernés** : `src/db/export.ts`, `src/db/__tests__/export.test.ts`, `app/a-propos.tsx`, `package.json`.

**Critères de fin** :
- sur le téléphone : le bouton ouvre le menu de partage ; le fichier s'enregistre dans Drive ou s'envoie par mail, et contient bien les séances ;
- les tests prouvent que toutes les tables sont exportées.

**Agents** : testeur, relecteur, gardien-charte. **Interface / Gwen** : oui (bouton et texte).

---

### Tâche 58 — [MANU] APK 0.2.0 : fin de l'étape 2

**À faire par l'agent** : version 0.2.0, `versionCode` 5, entrée de fin d'étape dans le CHANGELOG. **À faire par Manu** : build, installation par-dessus, utilisation réelle sur une à deux semaines.

**Fichiers concernés** : `app.config.ts`, `CHANGELOG.md` ; étiquette `v0.2.0`.

**Critères de fin (liste de vérification de l'étape 2)** :
- mise à jour sans perte de données depuis la 0.1.0 ;
- profil et cycle de travail justes ; séance du jour conforme au découpage, au moins un jeu, 40 minutes au plus ;
- chrono, « combien ? », fiches, annonces et vibrations fonctionnent pendant l'effort ;
- note d'effort et douleur en fin de séance ; état du mardi ; point du lundi ; bouton blessure accessible partout, streak gelée ;
- micro-progressions (deux au plus par exercice et par semaine), XP, niveaux, streak, club, match, repos et mini-quête crédités ;
- Gwen parle avec des répliques adaptées au moment ;
- l'export produit un fichier lisible ;
- l'appli V1 n'a pas été touchée.

**Agents** : relecteur (journal et étiquette git). **Interface / Gwen** : non (déjà vérifié).
