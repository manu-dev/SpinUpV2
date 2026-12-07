# Journal des mises à jour — Spin Up V2

Chaque tâche terminée ajoute une entrée ici, la plus récente en haut.
Format : date, puis ce qui a été ajouté, modifié ou corrigé, en langage simple.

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
