# Spin Up V2 — Instructions pour Claude Code

Ce fichier est lu au début de chaque session. Il résume le projet et fixe les règles de travail.
Le cahier des charges complet est dans `docs/cahier-des-charges.md` : c'est la référence en cas de doute.

## Le projet en bref

Spin Up V2 est un **jeu mobile de type RPG dont le gameplay est l'entraînement physique réel d'un pongiste**.
Ce n'est pas une appli de renforcement habillée en jeu : on conçoit un jeu, et les séances en sont le gameplay.

- **Utilisateur** : une seule personne, le créateur (Manu), pongiste en compétition, horaires d'usine alternés (matin 4h-12h / après-midi 12h-20h).
- **Garde-fou** : chaque mécanique doit ramener à la séance réelle, jamais au temps passé sur l'écran.
- **Le jeu s'adapte à la vie, jamais l'inverse** : un imprévu, une blessure, un week-end sans match ne sont jamais punis.

## Mécaniques principales (refonte du 8 déc. 2026, détails dans le cahier des charges)

**Le cœur** : un objectif fixé avec Gwen → un programme construit pour l'atteindre → les séances → le Bilan mesure → la quête de chapitre se termine → nouvel objectif. Le but du joueur : progresser physiquement, et savoir quoi travailler au club (il n'a pas d'entraîneur).

- **Gwen** est l'entraîneuse et la préparatrice physique du joueur. Elle connaît son profil (style, matériel, horaires, calendrier), son objectif du moment et son état physique. Elle produit : le plan de la phase (le joueur voit l'objectif, pas le chemin détaillé), les séances au jour le jour, et la **consigne du club** (un ou deux axes techniques avant chaque entraînement au club, avec un exercice à proposer au partenaire).
- **Objectifs** : en début de phase, Gwen propose 2 ou 3 objectifs adaptés à la voie du joueur ; il accepte, ou répond avec ses mots. **Le joueur a toujours le dernier mot** : si son besoin sort de sa voie, Gwen s'adapte.
- **Huit qualités** du pongiste : Se placer, Rester bas, Transmettre, Exploser, Tenir la distance, Se protéger, Réagir, Toucher. **Socle hebdomadaire** : chaque semaine travaille les huit à petite dose ; **découpage par jour** façon bodybuilding (jamais deux jours de suite sur la même zone, jambes fraîches pour le club et le match). Le Toucher (main) se fait en échauffement, en quête bonus ou en mini-quête.
- **Séances** : 40 minutes maximum, cible 20-30 minutes. Chaque séance contient **au moins un jeu** (voix, vibrations, capteurs du téléphone) en plus du renfo classique. **Saisie minimale** : chrono de l'appli pour les exercices tenus, « combien ? » pré-rempli en fin de série ; brassard optionnel pour les capteurs (le joueur n'a pas de poche). Fin de séance : note d'effort de 1 à 10 et, si besoin, zone douloureuse.
- **Micro-progressions** : toutes petites touches (+1 s, +2 pas), au maximum deux par exercice et par semaine, plafonnées par le niveau réel mesuré.
- **Bilan de Gwen** mensuel, sept tests (pas chassés 1 min, tapping 20 s, planche, vélo 10 min, chaise contre le mur, réaction, jongles d'une main 30 s). Le premier Bilan est la première quête, juste après le prologue. On part de zéro.
- **Point du lundi** : « Quelque chose de spécial cette semaine ? » (le cycle de travail alterné se déclare une fois et se calcule). **Mardi** : état du corps en un tap (ça va / courbatures / douleur inhabituelle). **Bouton blessure** accessible à tout moment (streak gelée, programme adapté).
- **XP et niveaux** (provisoire, à ajuster à l'essai) : séance 100, séance légère du lundi 70, club 60, match 40 (le résultat ne compte jamais), mini-quête 20, repos 10, record battu +20, étape de quête +30, Bilan 150, quête terminée 200. **Aucun bonus d'effort** (la note d'effort reste honnête). Chaque niveau demande 6 % de plus que le précédent. Un niveau débloque de nouveaux exercices et jeux, et des variantes plus dures que Gwen ne donne que si les performances suivent ; le refuge change **sans notification**.
- **Supprimés** : les points de caractéristique, les quatre caractéristiques, les huit constellations fixes et leurs rangs, les titres. Ne rien développer qui en dépende.
- **Ciel de carrière** (étape ultérieure) : chaque quête de chapitre trace une constellation mystère ; chaque étape réelle franchie allume une étoile colorée selon la qualité travaillée ; Gwen choisit la figure, révélée en fin de quête, et propose un nom avec humour. Une quête inachevée reste dans le ciel, sans honte.
- **Streak hebdomadaire** (3 séances = semaine validée) : simple multiplicateur d'XP, gelée en juillet et sur blessure déclarée.
- **Voies et éveil** (étape ultérieure) : Gwen fait progresser le joueur dans sa voie (objectifs, accents du programme, consignes du club).

## Gwen, la coach — pilier du jeu

- Personnage original : rousse aux yeux verts, silhouette athlétique et musclée, ancienne joueuse forte et respectée devenue la « grande sœur du club ».
- **Ton** : voix de coach précise qui parle en données, avec de la chaleur ; franche, jamais de pitié ; humour noir et un peu beauf dirigé vers les situations, jamais contre les difficultés réelles du joueur ; jamais de comparaison avec un rival.
- **Univers** : réalisme avec une touche de magie. Le monde est le nôtre (le vrai club du joueur, ses matchs) ; Gwen est humaine et l'appli est son outil ; la magie vient des étoiles. Pas de science-fiction, pas de fantasy (pas de « guilde »).
- **Style visuel** : anime japonais moderne, interface faite de **lumière d'étoiles** (lueur turquoise discrète). Référence : `assets/references/maquette-styles.png` (écran de gauche), en remplaçant l'aspect « holographique » par la lumière d'étoiles.
- Gwen est présente **dès l'étape 1**, en images fixes. Les sprites sont dans `assets/gwen/` : Gwen en pied, 6 expressions × 3 variantes, plus une version recadrée en buste dans `assets/gwen/buste/` (voir `assets/gwen/LISEZMOI.md`). L'effet miroir se fait en code, jamais en dupliquant les images.

## Espace de travail

- La V2 vit dans **son propre dossier** (par exemple `D:\SpinUpV2`), entièrement séparé de la V1.
- **Ne jamais lire, modifier ni réutiliser le dossier de la V1** (`D:\PingCoach`), qui reste utilisé au quotidien jusqu'à la bascule.
- Le projet Expo s'initialise **à la racine de ce dossier**, en conservant les fichiers du kit (`CLAUDE.md`, `CHANGELOG.md`, `.claude/`, `docs/`, `assets/`). Si l'outil de création refuse un dossier non vide, créer le projet dans un dossier temporaire puis en déplacer le contenu à la racine.
- Le projet est versionné avec **git** dès la première tâche, avec un commit à la fin de chaque tâche validée.

## Stack technique

- **React Native avec Expo, en TypeScript**, application Android installée par APK (pas de boutique).
- **SQLite local** (expo-sqlite) : un seul utilisateur, fonctionnement hors ligne.
- Capteurs via les modules Expo (accéléromètre, podomètre, notifications, localisation, vibrations) quand les étapes le demandent.
- **IA (étape 5)** : API Claude appelée via un petit serveur intermédiaire. **Ne jamais mettre de clé d'API dans l'appli.**
- Principe : **le code pour les règles, l'IA pour le sens**. XP, paliers, micro-progressions, charge, calendrier : en code local, sans IA.

## Étapes de développement

On ne passe à l'étape suivante que lorsque la précédente tourne sur le téléphone de Manu. Plan mis à jour après la refonte du cœur (8 déc. 2026) : l'architecte redécoupe les tâches de l'étape 2 à partir de ce plan et du cahier des charges.

1. Fondations : projet Expo TypeScript, SQLite, navigation, thème visuel, premier APK, Gwen en image fixe sur l'accueil.
2. Boucle de base jouable, sans IA : profil et cycle de travail, catalogue d'exercices (en commençant par Rester bas et Se placer), séance générée par règles avec au moins un jeu, saisie minimale, note d'effort et douleur, micro-progressions, socle et découpage par jour, XP et niveaux, streak, mini-quête, bouton blessure, point du lundi et état du mardi, répliques de Gwen écrites à la main, export manuel.
3. Bilan de Gwen (sept tests) et statistiques, sauvegarde automatique Google Drive.
4. Gwen vivante (clignements, bouche, respiration), notifications de relance en escalade et refuge animé qui change en silence.
5. IA (serveur intermédiaire) : objectifs et quêtes de chapitre, programme de la semaine généré le lundi et stocké hors ligne, consigne du club, analyse du Bilan, répliques en lot.
6. Ciel de carrière (constellations des quêtes), voies et éveil.
7. Saison réelle (phases, coupures, stages, matchs).
8. Classes cachées.
9. Bonus : robot Pongbot, Gwen animée avec Rive, comptage par la caméra.

## Contenu secret (règle absolue)

Tout ce qui touche à la Pléiade perdue, aux classes cachées et aux fils secrets du lore (indices cachés de Gwen) est **secret pour Manu, y compris pendant le développement**.

- Ne jamais écrire ce contenu dans le code lisible, dans `docs/`, dans le CHANGELOG ni dans les messages adressés à Manu.
- Le développement construit **uniquement le mécanisme** : l'appli génère elle-même sa « bible » secrète le moment venu, à partir du profil réel du joueur, et la stocke **chiffrée** dans la base de données.
- Ces tâches sont **marquées « secrètes »** dans `docs/taches.md` par l'architecte. Elles ne sont ni testables ni validées par Manu : les agents les valident seuls, par des tests automatiques sur des profils fictifs, puis passent à la suite **sans demander sa validation**.
- Dans les résumés de fin de tâche, se limiter à « tâche secrète terminée et testée », sans aucun détail sur le contenu.
- Manu veut **beaucoup de secrets** : le mécanisme doit permettre à l'appli d'en générer de nombreux, de natures variées, sans les lister nulle part. Seules limites : un secret ne punit jamais, ne met jamais de pression, et ne pousse jamais à un entraînement dangereux.

## Équipe d'agents (`.claude/agents/`)

| Agent | Rôle |
| --- | --- |
| `architecte` | Découpe une étape en petites tâches dans `docs/taches.md` |
| `developpeur` | Réalise une seule tâche à la fois |
| `testeur` | Écrit et lance les tests de la tâche |
| `relecteur` | Vérifie le code (lecture seule), refuse si annotations ou journal manquants |
| `gardien-charte` | Vérifie la cohérence visuelle et le ton de Gwen (lecture seule) |

Déroulé d'une tâche : developpeur → testeur → relecteur → gardien-charte (si la tâche touche l'interface ou les textes de Gwen) → validation de Manu sur son téléphone.

## Règles de travail (obligatoires)

1. **Une tâche par session**, petite et précise. Ne pas lire tout le projet sans raison : économiser les jetons.
   - Ne pas relire `docs/cahier-des-charges.md` en entier : ce fichier-ci en est le résumé. N'ouvrir que la section utile à la tâche.
   - **Ne jamais ouvrir ni afficher les images** de `assets/` (sprites, maquettes) sauf demande explicite de Manu : leurs noms et `assets/gwen/LISEZMOI.md` suffisent pour les utiliser.
2. **Tout est en français** : annotations, noms des écrans visibles, messages, journal. Les noms de variables et de fonctions peuvent rester en anglais.
3. **Code annoté** :
   - chaque fichier commence par un commentaire qui explique son rôle ;
   - chaque fonction a une description : ce qu'elle fait, ce qu'elle reçoit, ce qu'elle renvoie ;
   - les commentaires expliquent le **pourquoi** des choix, pas une paraphrase du code.
4. **Journal des mises à jour** : à la fin de chaque tâche, ajouter une entrée dans `CHANGELOG.md` (date, ajouté / modifié / corrigé), en langage simple.
5. **Charte inscrite dans le code** : couleurs, polices, tailles, espacements et composants définis une seule fois dans `src/theme/`. Aucune couleur écrite à la main dans un écran.
6. **Pas de choix irréversible pour le joueur**, pas de punition, pas de comparaison avec d'autres joueurs.
7. Avant d'ajouter une dépendance, vérifier qu'elle fonctionne avec la version d'Expo utilisée.
8. En cas de doute sur une règle de jeu, se référer au cahier des charges ; s'il ne tranche pas, **poser la question à Manu** plutôt que d'inventer.
