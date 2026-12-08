# Journal des mises à jour — Spin Up V2

Chaque tâche terminée ajoute une entrée ici, la plus récente en haut.
Format : date, puis ce qui a été ajouté, modifié ou corrigé, en langage simple.

## 2026-12-08 (tâche 15) — fin de l'étape 1, version 0.1.0
### Ajouté
- **Premier APK** de SpinUp, compilé dans le cloud par Expo et installé sur le téléphone de Manu. L'appli s'ouvre sans le PC ni Expo Go : accueil avec Gwen, page « À propos », base de données. La clé de signature Android est gardée chez Expo pour toutes les mises à jour.
- Étiquette git **v0.1.0** : l'étape 1 (fondations) est terminée.

### Corrigé
- La première compilation de l'APK échouait chez Expo dès l'installation des dépendances : une bibliothèque tirée par la navigation (`react-dom`) arrivait dans une version plus récente que `react`, ce que l'installateur du cloud refuse. `react-dom` est maintenant déclaré dans la même version que `react` (19.3.0).

## 2026-12-08 (tâche 14)
### Ajouté
- Le projet est relié au projet Expo **@mionyxx/spinup** (créé par `eas init`) : son identifiant et le compte propriétaire sont inscrits dans `app.config.ts`.
- `eas.json` : un profil **« preview »** qui fabrique un fichier APK à installer directement sur le téléphone, et un profil « production » gardé pour plus tard. Aucune clé ni aucun secret n'est ajouté au dépôt.

## 2026-12-08 (tâche 13)
### Ajouté
- L'outil de compilation d'Expo (**eas-cli**) est installé sur le PC, et Manu y est connecté avec son compte Expo. Le projet est prêt pour la configuration du premier APK.

## 2026-12-08 (conception, hors tâche)
### Modifié
- **Refonte du cœur du jeu**, décidée avec Claude dans le chat : le jeu part maintenant d'objectifs fixés avec Gwen (programme, séances, Bilan, quêtes de chapitre). Huit qualités du pongiste à la place des quatre caractéristiques ; points de caractéristique, constellations fixes et titres supprimés ; nouveau barème d'XP ; Bilan à sept tests ; consigne du club ; ciel de carrière.
- `CLAUDE.md` : sections « Mécaniques principales » et « Étapes de développement » réécrites ; Gwen devient la « grande sœur du club ».
- `docs/cahier-des-charges.md` remplacé par la dernière version du cahier des charges.
- `docs/taches.md` : avertissement sur la refonte avant de planifier l'étape 2.

## 2026-12-08 (tâche 12)
### Ajouté
- L'**icône de l'appli** : le visage de Gwen (buste « neutre ») dans un médaillon rond bordé de cyan, sur le bleu nuit du thème. Une version adaptée aux icônes rondes ou carrées d'Android, et une image pour l'écran de lancement. Elles sont rangées dans `assets/app/` (les images de Gwen ne sont pas touchées).
- Le script `scripts/generer-icones-appli.py` qui fabrique ces trois images. Il lit les couleurs dans la charte : si la palette change, il suffit de le relancer.
- 6 tests qui vérifient la configuration (97 au total), dont un verrou sur l'identifiant Android.
### Modifié
- L'appli a son identité définitive : nom **SpinUp** sous l'icône, identifiant Android **com.manu.spinup** (à ne plus jamais changer), version **0.1.0**, portrait uniquement, thème sombre permanent.
- L'écran de lancement est maintenant bleu nuit, avec le médaillon de Gwen au centre (au lieu du blanc par défaut).
- `app.json` est remplacé par `app.config.ts`, commenté, qui prend le bleu nuit directement dans la charte au lieu de le recopier.
- Le nom technique du projet Expo devient `spinup`, pour correspondre au projet « SpinUp » déjà créé sur expo.dev (à vérifier lors de la liaison avec EAS).
### Supprimé
- Les icônes et images par défaut du modèle Expo, devenues inutiles.

## 2026-12-08 (tâche 11)
### Ajouté
- Le composant **FondNuit** (`src/components/FondNuit.tsx`) : fond bleu nuit uni, tiré de la palette du thème (pas de dégradé, donc aucune nouvelle dépendance), partagé par les écrans.
- Un réglage de mise en page dans `src/theme/miseEnPage.ts` : la largeur de Gwen sur l'Accueil (55 % de l'écran, agrandie après un premier essai à 45 % sur le téléphone), au lieu de l'écrire dans l'écran.
### Modifié
- L'écran **Accueil** a sa composition définitive : fond de nuit, titre « Spin Up » et bouton « À propos » à gauche, Gwen en pied (neutre) à droite, bien proportionnée. Le contenu s'écarte de l'encoche et de la barre de navigation Android. Pas de phrase d'accueil de Gwen à cette étape.
- Le côté de Gwen reste un seul réglage (`COTE_GWEN_PAR_DEFAUT`) : si on la passe à gauche, le titre et le bouton passent à droite d'eux-mêmes.
- Le titre « Spin Up » est annoncé comme titre de page par le lecteur d'écran.
- 14 nouveaux tests pour l'Accueil (91 au total).

## 2026-12-08 (tâche 10, corrections après essai sur le téléphone)
### Corrigé
- Gwen apparaissait immense et cachait le titre : sur Android, une image chargée depuis l'appli prend sa hauteur réelle (1024 px) si on ne lui dit rien. Sa hauteur suit maintenant ses proportions.
- Gwen tournait le dos au texte : dans les images d'origine, elle regarde vers la droite (`REGARD_NATUREL` passé à « droite »). À droite de l'écran, elle est donc retournée en miroir.

## 2026-12-08 (tâche 10)
### Ajouté
- Le composant **GwenSprite** (`src/components/gwen/`) : il affiche Gwen selon l'expression (neutre, fière, moqueuse, sérieuse, tendre, surprise, surprise-joie), le cadrage (en pied ou en buste) et le côté de l'écran. Elle est retournée en miroir par le code quand il le faut, pour regarder vers le texte, sans aucune image en double. Les proportions sont respectées (400 x 1024 en pied, 400 x 420 en buste) : jamais déformée ni coupée.
- `sprites.ts` : la liste des images « normal » (une en pied, une en buste par expression). Les variantes « clin » et « parle » viendront à l'étape 4.
- Deux réglages faciles à changer dans `GwenSprite.tsx` : `COTE_GWEN_PAR_DEFAUT` (à droite, provisoirement) et `REGARD_NATUREL` (vers où elle regarde dans les images ; à inverser si elle tourne le dos au texte sur le téléphone).
- 25 nouveaux tests (76 au total) : chaque expression a son image en pied et en buste, le miroir n'est appliqué que d'un côté, les proportions sont bonnes.
### Modifié
- L'écran **Accueil** affiche provisoirement Gwen en pied sous le titre, collée à droite, pour vérifier sur le téléphone le sens de son regard et qu'elle n'est ni déformée ni coupée. La vraie composition de l'accueil viendra à la tâche 11.

## 2026-12-08 (tâche 9)
### Ajouté
- L'écran **À propos** affiche maintenant l'état de la base : « Base de données : version 1 » et la **date de première ouverture** de l'appli (par exemple « Première ouverture : 8 décembre 2026 à 14 h 05 », à l'heure du téléphone). Si cette date ne change pas après avoir fermé complètement l'appli puis l'avoir rouverte, c'est la preuve que la base garde bien ses données.
- `src/db/meta.ts` : la lecture de ces informations (`lireEtatBase`) et la mise en forme de la date en français (`formaterDateFr`, écrite à la main pour donner le même résultat sur tous les téléphones).
- Si la base ne peut pas être lue, l'écran affiche « illisible » au lieu de planter ; pendant la lecture, il affiche « lecture… ».
- 12 nouveaux tests (51 au total), dont un qui vérifie que la date de première ouverture ne bouge pas quand l'appli redémarre.
### Modifié
- L'écran À propos est coupé en deux : une partie qui lit la base et une partie qui affiche, pour pouvoir tester l'affichage sans téléphone.

## 2026-12-08 (tâche 8)
### Ajouté
- La **base de données locale** de l'appli (fichier `spinup.db` sur le téléphone, avec expo-sqlite). Elle s'ouvre au démarrage, avant l'affichage des écrans ; l'écran de lancement reste affiché tant que les polices et la base ne sont pas prêtes.
- Un système de **migrations numérotées** (`src/db/migrations.ts`) : chaque étape qui aura besoin d'une nouvelle table ajoutera une migration à la fin de la liste, et l'appli n'appliquera que celles qui manquent. Les données de Manu ne sont jamais effacées.
- La **migration 1** : une petite table `meta` (clé, valeur) qui enregistre la date de première ouverture de l'appli (elle sera affichée dans « À propos » à la tâche 9).
- Le moteur de migrations (`src/db/database.ts`) : chaque migration tourne dans une transaction. Si elle échoue, rien n'en est gardé et elle sera retentée au démarrage suivant : la base n'est jamais à moitié modifiée. Si la base est plus récente que l'appli (ancienne version réinstallée), on n'y touche pas.
- 10 tests sur une vraie base SQLite en mémoire : base neuve, base déjà à jour, ajout d'une migration 2, migration en erreur, numérotation incorrecte (40 tests au total).
### Modifié
- `app/_layout.tsx` : la navigation n'apparaît qu'une fois la base prête. En cas d'erreur de base, un message d'erreur s'affiche au lieu d'une appli qui ferait semblant de marcher.
- Ajout du module `expo-sqlite` (version 58.0.18, compatible avec Expo SDK 58). Installé avec `--force` à cause d'un conflit déjà présent et sans effet sur react-dom (module web facultatif, inutile sur Android).

## 2026-12-08 (tâche 7)
### Ajouté
- La navigation entre écrans, avec **expo-router** (la solution officielle d'Expo, qui marche dans Expo Go). Chaque fichier du dossier `app/` est un écran.
- L'écran **Accueil** (`app/index.tsx`) : le titre « Spin Up » et un bouton « À propos ». Provisoire : Gwen arrivera à la tâche 11.
- L'écran **À propos** (`app/a-propos.tsx`) : le nom et la version de l'appli, lus directement dans `app.json` pour ne jamais avoir deux numéros de version différents. On revient à l'Accueil par la flèche de l'en-tête ou le bouton retour d'Android.
- Un bouton holographique réutilisable (`src/components/BoutonHolo.tsx`) : contour cyan lumineux, s'éclaire quand on appuie.
- L'habillage de la navigation aux couleurs de la charte (`src/theme/navigation.ts`) : en-tête et fond bleu nuit, flèche de retour cyan, titre en Rajdhani. Plus de bandeau blanc.
- Des tests pour les deux écrans et pour l'habillage de la navigation (30 tests au total).
### Modifié
- Le chargement des polices et l'écran de lancement sont passés de `App.tsx` à `app/_layout.tsx` (la mise en page qui entoure tous les écrans). `App.tsx` et `index.ts` sont supprimés : le point d'entrée est maintenant celui d'expo-router.
- `app.json` : ajout du schéma d'adresse `spinup` (demandé par expo-router pour ouvrir l'appli sur un écran précis).
- Le test « aucune couleur écrite à la main » surveille maintenant aussi le dossier `app/`.
- Ajout des modules `expo-router`, `expo-linking`, `expo-constants`, `react-native-screens` et `react-native-safe-area-context` (versions compatibles avec Expo SDK 58).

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
