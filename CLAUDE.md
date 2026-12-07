# Spin Up V2 — Instructions pour Claude Code

Ce fichier est lu au début de chaque session. Il résume le projet et fixe les règles de travail.
Le cahier des charges complet est dans `docs/cahier-des-charges.md` : c'est la référence en cas de doute.

## Le projet en bref

Spin Up V2 est un **jeu mobile de type RPG dont le gameplay est l'entraînement physique réel d'un pongiste**.
Ce n'est pas une appli de renforcement habillée en jeu : on conçoit un jeu, et les séances en sont le gameplay.

- **Utilisateur** : une seule personne, le créateur (Manu), pongiste en compétition, horaires d'usine alternés (matin 4h-12h / après-midi 12h-20h).
- **Garde-fou** : chaque mécanique doit ramener à la séance réelle, jamais au temps passé sur l'écran.
- **Le jeu s'adapte à la vie, jamais l'inverse** : un imprévu, une blessure, un week-end sans match ne sont jamais punis.

## Mécaniques principales (détails dans le cahier des charges)

- **XP** : gagnée à chaque séance, un peu les jours de repos, avec la mini-quête, aux entraînements au club et aux matchs joués (le résultat du match ne compte jamais).
- **Niveaux et points de caractéristique** répartis comme dans Dofus, avec paliers (plus une caractéristique est haute, plus un point coûte cher).
- **Quatre caractéristiques** : Jambes et déplacements, Explosivité, Gainage et rotation, Endurance. La mobilité est intégrée à chaque séance (5 min d'échauffement ciblé, 3 min de retour au calme).
- **Micro-progressions** : les séances évoluent par toutes petites touches (+1 s de gainage, +2 pas chassés), jamais de grands sauts. Charge plafonnée par le niveau réel mesuré, consolidation quand une caractéristique devient difficile, rotation des exercices.
- **Fit Test pongiste** mensuel : seul moment où le niveau réel est mis à jour. Mesuré autant que possible par le téléphone (accéléromètre, chronomètre).
- **Streak hebdomadaire** (3 séances = semaine validée) : simple multiplicateur d'XP, la perdre ne détruit rien.
- **Constellation** (vitrine et orientation long terme), **voies et éveil**, **classes cachées** : étapes ultérieures.
- **Séance** : 40 minutes maximum, cible 20-30 minutes.

## Gwen, la coach — pilier du jeu

- Personnage original : rousse aux yeux verts, silhouette athlétique et musclée, ancienne joueuse forte et respectée devenue la « grande sœur de la guilde ».
- **Ton** : voix de coach précise qui parle en données, avec de la chaleur ; franche, jamais de pitié ; humour noir et un peu beauf dirigé vers les situations, jamais contre les difficultés réelles du joueur ; jamais de comparaison avec un rival.
- **Style visuel** : anime japonais moderne, interface holographique bleu-vert discrète. Référence : `assets/references/maquette-styles.png` (écran de gauche).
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

On ne passe à l'étape suivante que lorsque la précédente tourne sur le téléphone de Manu.

1. Fondations : projet Expo TypeScript, SQLite, navigation, thème visuel, premier APK, Gwen en image fixe sur l'accueil.
2. Boucle de base jouable : profil, caractéristiques, catalogue d'exercices, séance générée par règles, XP, niveaux, points avec paliers, micro-progressions, semaine type, streak hebdomadaire, mini-quête, export manuel, répliques de Gwen écrites à la main.
3. Fit Test et statistiques, sauvegarde automatique Google Drive.
4. Gwen vivante (clignements, bouche, respiration) et refuge animé.
5. IA (serveur intermédiaire, programme mensuel, répliques en lot, bilans).
6. Constellation, voies et éveil.
7. Saison réelle (phases, coupures, stages, matchs, adaptation au poste).
8. Classes cachées.
9. Bonus : robot Pongbot, Gwen animée avec Rive.

La liste des tâches en cours est tenue dans `docs/taches.md` par l'agent architecte.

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
