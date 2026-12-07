# Journal des mises à jour — Spin Up V2

Chaque tâche terminée ajoute une entrée ici, la plus récente en haut.
Format : date, puis ce qui a été ajouté, modifié ou corrigé, en langage simple.

## 2026-12-08 (tâche 6)
### Ajouté
- Les polices de l'appli, choix provisoire de Manu : **Rajdhani** pour les titres (style futuriste, anguleux) et **Inter** pour les textes (très lisible). Seules quatre graisses sont embarquées (Rajdhani demi-gras et gras, Inter normal et demi-gras) pour garder l'appli légère.
- Les polices sont déclarées à un seul endroit, `src/theme/typography.ts` (`fontFamily` par usage : titre, sous-titre, texte, texte fort). Pour en changer plus tard, il suffit de modifier ce fichier.
- Des tests vérifient que chaque usage pointe vers une police réellement chargée, et qu'aucun nom de police n'est écrit à la main en dehors du thème.
### Modifié
- Au démarrage, l'écran de lancement reste affiché le temps de charger les polices : le titre « Spin Up » apparaît directement dans la bonne police, sans clignotement. Si le chargement échouait, l'appli s'ouvrirait quand même avec la police du système.
- Le titre « Spin Up » s'affiche en Rajdhani gras.
- Ajout des modules Expo `expo-font`, `expo-splash-screen` et `expo-asset` (versions compatibles avec Expo SDK 58).

## 2026-12-08 (tâche 5)
### Ajouté
- La charte visuelle est inscrite dans le code, dans `src/theme/` : la palette de couleurs (`colors.ts`), les espacements et arrondis (`spacing.ts`) et les tailles de texte (`typography.ts`). Les couleurs viennent de l'écran de gauche de la maquette, ouverte une seule fois avec l'accord de Manu : fond bleu nuit, lumière holographique cyan, textes presque blancs, une touche chaude (la lanterne) pour les moments rares.
- Un petit outil de calcul du contraste (`contraste.ts`) et des tests qui prouvent que chaque texte reste lisible sur son fond (au moins 4,5 pour 1), et qu'aucune couleur n'est écrite à la main en dehors de `src/theme/`.
### Modifié
- L'écran provisoire affiche maintenant « Spin Up » en grand, en texte clair sur le fond de nuit, avec la barre d'état en clair.
- Après contrôle de la charte : texte atténué un peu éclairci (plus de marge de lisibilité) et arrondis réduits pour garder l’aspect anguleux des panneaux holographiques.
- Ajout des types Node.js (`@types/node`, outil de développement seulement) pour le test qui parcourt les fichiers du projet.

## 2026-12-07 (tâche 4)
### Ajouté
- Le dossier `src/` est rangé en trois sous-dossiers, chacun avec un fichier `index.ts` commenté qui explique son rôle : `src/theme/` (la charte visuelle), `src/components/` (les composants réutilisables) et `src/db/` (la base de données). Ils sont vides pour l'instant, ils se rempliront dans les tâches suivantes.
- Un test (`src/__tests__/app.test.tsx`) vérifie que l'écran d'accueil affiche « Spin Up » et ne fixe aucune couleur à la main. Il n'ajoute aucune dépendance : il inspecte l'écran sans le dessiner.
### Modifié
- `App.tsx` : l'écran de démonstration du modèle Expo est remplacé par un écran minimal qui affiche « Spin Up » en texte brut, centré, sans aucune couleur écrite à la main (la charte viendra à la tâche 5).
- `index.ts` reste le point d'entrée de l'appli, sans changement.

## 2026-12-07 (tâche 3)
### Ajouté
- Les outils de vérification : `npm test` lance les tests (Jest avec `jest-expo`) et `npm run typecheck` contrôle le code TypeScript sans rien produire.
- Un fichier `jest.config.js` annoté, qui indique à Jest où chercher les tests (dossier `src/`).
- Un tout petit test d'exemple (`src/__tests__/exemple.test.ts`) qui sert de modèle pour les futurs tests.
### Modifié
- `tsconfig.json` : le mode strict de TypeScript est confirmé, et on déclare les types de Jest (`"types": ["jest"]`) pour que `describe`, `it` et `expect` soient reconnus.
- `package.json` : ajout de `jest`, `jest-expo` et `@types/jest` (versions compatibles avec Expo SDK 58), rangés parmi les dépendances de développement car ils ne servent pas à l'appli installée sur le téléphone ; l'appli elle-même (`App.tsx`, `index.ts`) n'est pas touchée.

## 2026-12-07 (tâche 2)
### Ajouté
- Le projet Expo en TypeScript (Expo SDK 58) est créé à la racine du dossier, avec l'écran vierge par défaut d'Expo.
- Le suivi de version avec git est en place (branche principale `main`, premier commit).
- Le fichier `.gitignore` écarte les dossiers lourds ou générés (node_modules, android, ios), les APK et les fichiers de secrets.
- Les icônes par défaut d'Expo sont rangées dans `assets/`, à côté des images de Gwen (rien n'a été écrasé).
- Un fichier `AGENTS.md` fourni par le modèle Expo (rappels sur les versions d'Expo).
### Modifié
- `App.tsx` et `index.ts` portent maintenant un commentaire en français expliquant leur rôle.
- Le projet s'appelle « Spin Up V2 » (identifiant `spin-up-v2`).
- Après relecture : commentaires d'`App.tsx` et `index.ts` complétés et entièrement en français, les fichiers de signature Android (`*.keystore`) sont exclus de git, et `AGENTS.md` précise que CLAUDE.md prime en cas de contradiction.

## 2026-12-07
### Ajouté
- Kit de démarrage du projet : cahier des charges, instructions pour Claude Code (CLAUDE.md), équipe de cinq agents, maquette de référence du style visuel.
