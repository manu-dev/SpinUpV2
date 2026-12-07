# Spin Up V2 — Cahier des charges

Dec 7, 2026 · @Mionyxx

## Vision et positionnement

Spin Up V2 est un **jeu mobile de type RPG** dont l'action principale est l'entraînement physique réel du pongiste, et non une appli de renforcement habillée en jeu. On conçoit d'abord le jeu (personnage, voies, constellation de compétences, économie), et les séances en sont le gameplay. Le garde-fou : chaque mécanique doit ramener à la séance réelle.

L'appli est conçue avant tout pour son créateur. Une diffusion à d'autres joueurs est possible un jour mais pas certaine : elle ne guide pas les choix. La perte de poids n'est plus l'objectif affiché : c'est un effet secondaire.

- **Utilisateur** : le créateur lui-même, pongiste en compétition qui veut être plus explosif, moins fatigué en fin de tournoi et moins exposé aux blessures.
- **Nom** : Spin Up, pour le spin de la balle et l'idée de monter en puissance (level up).
- **Différenciation** : les applis fitness inspirées de Solo Leveling sont généralistes et orientées salle de sport. Spin Up suit le calendrier de la saison de ping et gère les rechutes sans punition.

Si une diffusion se fait un jour : la FFTT compte un peu plus de 3 200 clubs et environ 210 000 licenciés, une niche où le créateur est crédible (entraîneur diplômé, 14 ans de compétition, dirigeant de club, contenu depuis 2014). Il faudrait alors vérifier la disponibilité du nom (INPI, stores).

## Décisions actées

| Sujet | Décision |
| --- | --- |
| Nature | Un jeu mobile de type RPG dont le gameplay est l'entraînement réel, pas une appli de renfo habillée en jeu |
| Utilisateur | L'appli est faite avant tout pour son créateur ; la diffusion est une possibilité lointaine |
| Positionnement | Prépa physique long terme pour pongiste, pas une appli de perte de poids |
| Inspiration | La logique du Système de Solo Leveling, dans un univers propre (ni le nom ni les termes du manga) |
| Progression | Caractéristiques réparties à chaque niveau comme dans Dofus, avec paliers |
| Constellation | Orientation à long terme de l'IA, nœuds à prérequis, chemins non exclusifs, vitrine visuelle |
| Classes | Tout le monde commence apprenti, éveil à l'une des 4 voies, classes cachées générées par l'IA |
| Nom | Spin Up |
| Technique | Nouvelle appli codée de zéro, pas une évolution de la V1 |
| V1 | Conservée et utilisée jusqu'à la sortie de la V2 |
| Rythme | Aucune échéance ni obligation |

## Boucle de jeu

Spin Up reprend la logique du Système de Solo Leveling, appliquée au vrai entraînement : chaque séance rapporte de l'XP, chaque niveau donne des points à répartir dans les caractéristiques physiques, et le personnage s'éveille un jour à une voie de pongiste. Le joueur progresse dans le jeu parce qu'il progresse en vrai.

### Ce qui motive le créateur

- Voir ce qui s'est accumulé depuis la dernière ouverture.
- Choisir comment dépenser ce qu'il a gagné.
- Toujours chercher à avoir plus.
- Des petites victoires fréquentes plutôt qu'un gros déblocage de temps en temps.

### Principes

- **La progression ne se perd jamais.** La streak n'est qu'un bonus.
- **Tricher ne rapporte rien.** Le niveau réel d'une qualité physique ne monte qu'avec des tests mesurés.
- **Une mini-quête honnête** (10 minutes) existe pour les mauvais jours.
- **Chaque mécanique ramène à la séance réelle**, pas au temps passé sur l'appli.
- **Aucun choix irréversible.** Le joueur ne doit jamais regretter un investissement.
- **Les surprises sont générées par l'IA et cachées au créateur** (classes cachées, évolutions visuelles, récompenses surprises), puisqu'il conçoit le jeu.

### Ressources

| Ressource | Comment on la gagne | À quoi elle sert |
| --- | --- | --- |
| XP | À chaque séance ; un peu les jours de repos (récupération), avec la mini-quête, à chaque entraînement au club et à chaque match joué | Monter de niveau |
| Points de caractéristique | À chaque niveau gagné | Renforcer les caractéristiques physiques |
| Streak hebdomadaire | Une semaine validée avec 3 séances | Multiplicateur d'XP ; la perdre ne détruit rien |

Pas de monnaie rare : le Fit Test donne déjà des résultats visibles, qui suffisent comme récompense. L'XP récompense l'effort, le niveau réel mesuré au Fit Test reflète le résultat.

### Caractéristiques : le physique

Quatre caractéristiques : **Jambes et déplacements, Explosivité, Gainage et rotation, Endurance**. Elles se répartissent comme dans Dofus.

- **Paliers** : plus une caractéristique est haute, plus un point coûte cher, comme dans la réalité physique.
- **Micro-progressions** : les points investis orientent la progression très fine des séances (+1 s de gainage, +2 pas chassés), jamais de grands sauts d'un coup.
- **Charge plafonnée par le niveau réel** : la difficulté suit ce que montrent les tests, pas seulement les points investis. L'IA plafonne aussi la hausse de charge par semaine.
- **Consolidation** : quand une caractéristique devient difficile (échecs, ressenti dur), sa charge se stabilise et le Système suggère d'investir ailleurs le temps que le corps s'adapte.
- **Rotation** : toutes les caractéristiques ne sont pas travaillées tous les jours.
- **Mobilité intégrée** : pas de caractéristique mobilité ; chaque séance commence par 5 min d'échauffement ciblé et finit par 3 min de retour au calme.
- **Réinitialisation** possible à l'intersaison.

### Constellation : l'orientation à long terme

La constellation (style Path of Exile) sert à orienter l'IA sur le long terme, et de vitrine de l'évolution du personnage.

- **Ses nœuds sont des choix d'orientation** : spécialisations, nouveaux exercices, variantes, focus.
- **Chaque nœud a des prérequis en caractéristiques**, par exemple 20 en Jambes et 10 en Explosivité.
- **Les chemins ne s'excluent pas** : tout est débloquable à terme, dans un ordre propre à chacun.
- **Synergies** entre deux branches, qui demandent un niveau réel minimum, mesuré au Fit Test, dans les deux caractéristiques.
- **Affichage** : les étoiles sont les exercices, les nœuds nommés et les synergies. Chaque exercice a un anneau de progression dont un segment s'allume à chaque micro-progression (« Gainage frontal : 34 s »). Deux niveaux de zoom : vue des branches, puis vue détaillée.

Structure de départ, à retravailler après usage :

- **Jambes et déplacements**
  - Pas chassés latéraux : couvrir toute la largeur sans se retourner.
  - Replacement : revenir au centre après chaque frappe et enchaîner les blocs.
  - Pas croisé : aller chercher la balle large en coup droit.
  - Avant-arrière : remettre court puis reculer pour la balle suivante.
  - Position basse : rester fléchi tout le match sans que les cuisses lâchent.
- **Explosivité**
  - Premier pas : partir tout de suite sur une balle inattendue.
  - Détente : plus de puissance d'appui dans le top.
  - Réaction : réagir plus vite au service et aux effets.
  - Changement de direction : ne pas se faire prendre à contre-pied.
- **Gainage et rotation**
  - Gainage : rester stable dans la frappe.
  - Rotation du tronc : un top coup droit plus puissant.
  - Chaîne jambes-bras : frapper fort sans forcer du bras.
  - Équilibre : frapper juste même en déplacement ou en déséquilibre.
- **Endurance**
  - Cardio de base : récupérer plus vite entre les points et les matchs.
  - Efforts répétés : rester lucide dans la 5e manche.
  - Endurance de journée : tenir un tournoi du premier au dernier tour.
  - Récupération active : arriver frais à l'entraînement suivant.

Exemples de synergies : « Déplacement explosif » (jambes + explosivité), « Top puissant » (gainage + explosivité), « Bloc infatigable » (jambes + endurance).

### Voies et éveil

Tout le monde commence apprenti, quel que soit son niveau au ping, et s'éveille plus tard à une voie qu'il choisit.

1. **Apprenti** : le Système observe les tests, les séances et le ressenti.
2. **Éveil**, traité comme une quête à part entière : le Système révèle l'affinité détectée (« profil contreur à 60 % »), comme un entraîneur qui observe avant de définir un style.
3. **Choix d'une seule voie**, suggérée ou non par le Système. Elle rend moins chers les nœuds utiles à son style et débloque ses propres synergies.
4. **Réorientation** possible à l'intersaison.

| Voie | Style au ping | Priorités physiques |
| --- | --- | --- |
| Attaquant | Prend l'initiative au top | Explosivité, rotation du tronc, chaîne jambes-bras |
| Contreur | Bloque et contre près de la table, finit au top | Replacement, réactivité, position basse, top solide |
| Défenseur | Recule, coupe ou lobe loin de la table | Grands déplacements, endurance, équilibre |
| Perturbateur | Picots ou anti, casse le rythme, finit au top | Appuis précis, avant-arrière, lucidité dans la durée, top solide |

**Déroulé de l'éveil (retenu pour commencer, à ajuster à l'usage)** :

1. **Jour 1 : Fit Test d'évaluation**, qui pose les valeurs de départ. Les premiers niveaux montent très vite pour accrocher dès la première semaine.
2. **Semaines 1 à 4 : apprenti.** Une jauge d'éveil visible se remplit à chaque séance. Le Système laisse filer des indices (« ton style commence à se dessiner… ») sans rien révéler.
3. **Semaine 4 : deuxième Fit Test.** Avec deux mesures, le Système voit une tendance : c'est le déclencheur.
4. **Quête d'éveil** : une séance spéciale, plus difficile que d'habitude, qui mêle les quatre caractéristiques, annoncée quelques jours à l'avance.
5. **Révélation** : un écran soigné montre l'affinité pour chaque voie en pourcentage, puis le joueur choisit sa voie.

**Éveil en deux temps (retenu pour commencer, à ajuster à l'usage)** : un mois est court pour définir le style d'un débutant, mais il ne faut pas démotiver le joueur.

- **Premier éveil (mois 1)** : révélation de l'affinité et choix d'une voie « pressentie », qui donne déjà ses réductions. Changement de voie libre pendant cette période ; les pourcentages d'affinité se mettent à jour à chaque Fit Test.
- **Éveil confirmé (mois 3, au troisième ou quatrième Fit Test)** : seconde cérémonie, la voie est confirmée et ses synergies propres se débloquent.
- **Limite à garder en tête** : les tests mesurent le physique, pas le style de jeu. Pour s'approcher du regard d'un entraîneur, l'affinité pourrait aussi s'appuyer sur quelques questions sur la façon de gagner ses points.

Principes de game design utilisés : progression rapide au début, anticipation visible (jauge, annonce), mystère entretenu, cérémonie au moment fort. L'objectif reste que l'envie de revenir passe par la séance, pas par le temps d'écran.

### Classes cachées

Comme dans les mangas basés sur un jeu, des classes cachées se débloquent à force de progression et donnent au joueur une région de constellation unique.

- Elles se déclenchent sur une combinaison rare : des caractéristiques, un style, une régularité particulière.
- Elles gèrent les profils hybrides (par exemple contreur et perturbateur), plutôt qu'une voie secondaire à l'éveil.
- L'IA les génère à partir des données réelles du joueur, sans les révéler à l'avance. Le créateur fixe seulement les règles (nombre, moment d'apparition).

### Fit Test pongiste

Les tests réels prennent la forme d'un rituel inspiré du Fit Test d'Insanity : une série d'exercices toujours identique, refaite régulièrement, qui couvre les quatre caractéristiques d'un coup (environ 10 minutes).

- C'est le seul moment où le niveau réel des caractéristiques est mis à jour.
- Le niveau réel mesuré conditionne les synergies et les gros nœuds de la constellation.
- Un écran de résultats compare chaque chiffre avec le test précédent : c'est un moment fort du jeu.
- Fréquence : une fois par mois. Assez espacé pour que les progrès soient visibles et que le test reste un événement ; entre deux tests, les micro-progressions des séances donnent les petites victoires.
- Une page de statistiques affiche des courbes de progression par exercice (Fit Test et séances).

Exercices envisagés, à affiner :

| Caractéristique | Exercice | Mesure |
| --- | --- | --- |
| Jambes et déplacements | Maximum de pas chassés entre deux repères en 1 min (durée proposée, 1 ou 2 min à confirmer) | Nombre d'allers-retours |
| Explosivité | Tapping sur place (appuis rapides), 30 s ; une durée de 10 à 15 s mesurerait une explosivité plus pure | Nombre d'appuis par jambe |
| Gainage et rotation | Planche tenue au maximum | Temps |
| Endurance | Vélo d'appartement 10 min à résistance fixe | Distance |

Contraintes : tests faits seul (horaires décalés), en intérieur, sans saut ni risque de glissade, et en lien direct avec le ping.

Mesure automatique : le téléphone, dans la poche ou attaché à la cuisse, compte les appuis grâce à l'accéléromètre (comme un podomètre). Le joueur n'a rien à compter, et le test devient impossible à tricher. Le même principe peut servir aux pas chassés.

Idée bonus : un mini-jeu de réaction dans l'appli (un signal apparaît à un moment aléatoire, le joueur touche l'écran), qui mesure le temps de réaction en millisecondes pour la sous-branche Réaction.

### Séance type

**Durée : 40 minutes maximum, et plus court est même mieux** (cible 20-30 min). Quel que soit le poste, le créateur dispose d'environ une heure pour la séance, le repas et la douche : après le poste du matin (4h-12h), sous peine de repousser le coucher après 14h30-15h ; avant le poste d'après-midi, en se levant une heure plus tôt.

Structure proposée :

1. Échauffement ciblé (5 min), adapté aux caractéristiques du jour.
2. Bloc principal : une ou deux caractéristiques, choisies par l'IA selon les points investis, la rotation et la phase de la saison.
3. Retour au calme (3 min).
4. Écran de fin : XP, micro-progressions, segments de constellation qui s'allument.

**Adaptation au poste (piste)** : l'appli connaît la semaine de travail (matin ou après-midi) et cale les rappels et le rendez-vous du Système sur le créneau disponible. Les deux rythmes sont aussi contraints l'un que l'autre en durée.

**Semaine type (celle de la V1, qui fonctionne)** :

| Jour | Activité en phase de championnat | Intensité |
| --- | --- | --- |
| Lundi | Séance de récupération après le match | Légère |
| Mardi | Séance | Chargée |
| Mercredi | Séance | Chargée |
| Jeudi | Entraînement au club ; séance lourde les semaines d'après-midi, sans entraînement | Chargée |
| Vendredi | Repos | — |
| Samedi et dimanche | Club, match ou repos | Selon le programme du club |

**Pistes** : une streak hebdomadaire (une semaine validée avec 3 séances) plutôt que quotidienne, pour coller à ce rythme et supprimer la tentation de tricher les jours off ; le dimanche sans match reste libre, avec au plus une petite quête bonus facultative, sans aucune pénalité.

### Lien entre le jeu et la vraie vie

C'est la principale difficulté de conception : faire correspondre le jeu et la vie réelle. Règle de base : **le jeu s'adapte à la vie, jamais l'inverse**, et un événement de la vie réelle n'est jamais puni.

Pistes :

- **Entraînement au club** : rapporte de l'XP, et compte comme une charge dont l'IA tient compte pour la séance suivante.
- **Match** : rapporte de l'XP pour la participation. L'IA évite les séances explosives ou lourdes la veille d'un match.
- **Points de classement** : la progression des points officiels, mesurée et impossible à tricher, s'affiche dans la page de statistiques.
- **Calendrier réel** : les dates d'entraînements, de matchs, de fermetures du club et les semaines de poste alimentent le jeu.
- **Résultat des matchs : il ne compte pas, seule la participation rapporte de l'XP. Au ping, les victoires viennent après une vraie progression, et un changement de jeu fait perdre beaucoup de matchs au début : l'appli ne doit jamais miner le moral.**

## Univers (en cours)

L'univers donne son identité au jeu et le distingue de Solo Leveling : vocabulaire, nom du Système, ambiance visuelle.

- Ambiances étudiées : manga sombre et mystérieux, manga sportif, fantasy et RPG classique, futuriste.
- **Fantasy et RPG classique : écarté.**
- Un mélange de plusieurs ambiances reste possible.
- **Textes : ton futuriste retenu.** La voix du jeu est une IA coach précise et analytique, qui parle en données (« fréquence d'appuis : +3,2 % »), avec un peu de la chaleur du manga sportif.
- **Pas de ton mystérieux ou sombre** : jugé trop « dark Sasuke des années 2000 ».
- **Jamais de comparaison à un rival** : le joueur n'est comparé qu'à lui-même.
- Visuel : **style anime retenu**, pour les illustrations comme pour l'interface (holographique bleu-vert), jugé plus vivant que le style épuré. Points d'attention : garder Gwen cohérente d'une image à l'autre (prévoir une fiche de référence du personnage et un jeu limité d'expressions généré une fois pour toutes), et soigner la lisibilité des textes. Idée à garder : la constellation en forme de raquette, reflétée dans l'eau.
- **Repère personnel** : ce qui a fait commencer le ping au créateur, c'est l'aspect famille du sport, avant l'aspect sportif. L'univers doit éviter un archétype tout fait ; il sera construit à partir d'un questionnaire indirect (en cours).

Maquette de travail comparant les deux styles (style anime retenu, à gauche) :

![Maquette de l'écran d'accueil avec Gwen, en style anime et en style épuré](../assets/references/maquette-styles.png)

**Rendre l'appli vivante sans animation coûteuse (proposé)** : des images fixes risquent de faire une appli figée. Niveaux possibles, du plus simple au plus ambitieux :

1. **Décor en couches avec parallaxe** : ciel, arbres, eau et personnage séparés, qui bougent légèrement quand on incline le téléphone (gyroscope).
2. **Animations d'ambiance en code** : reflets sur l'eau, étoiles qui scintillent, lanterne qui vacille, lucioles.
3. **Décor qui vit avec le temps** : jour et nuit selon l'heure réelle, saisons selon la phase (été en juillet, hiver à Noël), décor qui s'enrichit avec la progression.
4. **Gwen expressive** : plusieurs expressions qui changent selon le contexte, un léger mouvement de respiration au repos, un clignement d'yeux.
5. **Micro-interactions** : barre d'XP qui se remplit, constellation qui s'allume, vibrations et sons.
6. **Plus tard, Gwen animée** avec un outil d'animation de personnages comme Rive, qui fonctionne avec React Native, à condition de découper l'illustration en parties séparées.

**Décision : Gwen légèrement animée dès le départ**, à partir d'une grille d'expressions générée une fois pour toutes (même méthode que les sprites de mascotte de la V1 : planche sur fond uni, découpe automatique, détourage).

- Chaque expression existe en plusieurs variantes : normale, yeux fermés (clignement), bouche ouverte (quand elle parle).
- L'animation se fait en code : clignements aléatoires, bouche qui s'anime pendant ses répliques comme dans un visual novel, légère respiration, fondu entre deux expressions.
- Point d'attention : la pose et le cadrage doivent être strictement identiques d'une case à l'autre pour éviter que l'image saute au changement.

### Synthèse du questionnaire (proposition à valider)

**La coach : un personnage féminin (décision du créateur).** Une coquille futuriste (précise, qui parle en données) habitée par une vraie personnalité de mentor :

**Inspiration** : Erza Scarlet (Fairy Tail), choisie comme mentor idéale : belle, forte, ferme, mais attachée à sa famille et tendre au fond. Comme dans Fairy Tail, la guilde y est une famille, ce qui rejoint l'aspect famille du ping. La coach sera un personnage original qui reprend ces qualités, avec son propre nom et son propre design, et non le personnage lui-même.

**Rôle (validé)** : une ancienne joueuse forte et respectée, devenue la grande sœur de la « guilde », qui pousse fort parce qu'elle tient au joueur. Nom proposé : **Gwen**, un personnage que le créateur dessinait au collège (la période où il a découvert le ping) : rousse aux yeux verts. Gwen signifie « blanche, lumineuse » en breton et en gallois.

**Histoire de Gwen (piste)** : au collège, c'était une héroïne gentille, amenée à se battre de toute façon. La Gwen du jeu en est la suite : la jeune fille douce qui a dû se battre est devenue une joueuse forte et respectée, ferme en surface et tendre au fond. Elle a vécu le chemin qu'elle fait parcourir au joueur.

**Apparence (piste)** : rousse aux yeux verts, avec une silhouette athlétique et musclée. Elle incarne le physique que l'appli aide à construire : forte, protectrice et bienveillante, dans l'esprit d'Erza.

- **Respecté et franc** : il dit les choses difficiles sans détour, mais on peut rigoler avec lui.
- **Jamais de pitié** : face à une séance ratée, ni consolation ni sermon, une vanne et la suite.
- **Humour noir et un peu beauf**, dirigé vers les situations, jamais contre les difficultés réelles du joueur.
- **Un œil technique** : ses remarques portent sur le détail précis qui a progressé, comme un bon entraîneur.
- **Il transmet** : comme le frère qui montrait le samedi à la maison ce qu'il avait vu à l'entraînement.

**Les récompenses** : des cartes de progression faciles à partager pour pouvoir s'en vanter, et toujours le palier suivant affiché tout de suite.

**Le lieu** : l'écran d'accueil est un refuge calme au bord de l'eau, la nuit, qui évolue avec la progression. La constellation est le ciel étoilé au-dessus, qui se reflète dans l'eau.

**Le fil narratif** : le parcours de celui qui détestait le sport et n'osait pas pousser la porte du club, jusqu'à jouer comme les meilleurs joueurs qui l'avaient fait rêver.

## Saison et calendrier (pistes à valider)

Le calendrier de la saison de ping adapte les quêtes et les séances autour de la boucle de progression. Ces mécaniques sont proposées et pas encore validées : elles pourront être testées sur la V1 si l'occasion se présente.

### La saison comme campagne

Chaque saison est une campagne, chaque phase un chapitre. Les quêtes s'adaptent à la phase en cours.

- **Championnat** : entretenir sans se fatiguer avant les matchs.
- **Coupures** : garder la forme quand le club ferme.
- **Intersaison (été)** : développer le physique (explosivité, gainage, déplacements).
- **Reprise** : remonter en charge sans se blesser.

Les quêtes du championnat, de l'intersaison et de la reprise restent à définir.

**Intersaison (validé)** : elle se découpe en deux temps.

- **Juillet, la coupure** : le créateur coupe totalement, il a besoin de repos et l'objectif est de profiter. Uniquement des quêtes ludiques et légères, facultatives (activités en plein air, balades), sans streak ni pression.
- **Août, le stage d'été** : pendant les congés, une vraie prépa physique reprend, construite comme un stage (Fit Test au début et à la fin, montée en charge progressive) pour arriver en forme à la reprise de septembre.

**Reprise (septembre)** : contrainte réelle, le club ne reprend souvent qu'une à deux semaines avant le premier match (actions du club, disponibilité des salles). Le stage d'été d'août devient donc décisif : le physique doit être prêt avant le retour à la table.

- Pendant les une à deux semaines de reprise : on entretient le physique sans le charger, on privilégie la vivacité, la réaction et les appuis pour compenser le manque de table.
- La semaine du premier match : charge allégée, l'IA évite toute séance lourde.

**Matériel à la maison** : une table de ping et un robot lance-balles. Pistes :

- Le robot permet des séances spécifiques ping en solo, compatibles avec les horaires décalés, toute l'année et surtout pendant le stage d'août.
- Des exercices au robot peuvent nourrir les caractéristiques : déplacements sur balles alternées (jambes), placements aléatoires (explosivité, réaction), longues séries (endurance).
- Garde-fou : Spin Up reste une appli de prépa physique ; le robot sert à rendre le physique plus spécifique au ping, pas à transformer l'appli en coach technique.
- **Robot : Pongbot Nova S Pro**, piloté en Bluetooth par une appli. Le protocole n'est pas documenté officiellement, mais des utilisateurs l'ont analysé et ont créé des applis web libres qui pilotent le robot sans l'appli officielle ([fil de discussion TableTennisDaily](https://www.tabletennisdaily.com/forum/goto/post?id=545953)). Un exercice y est une séquence de balles avec, pour chacune, la vitesse des deux roues, la hauteur, le point de chute et la fréquence. Piste pour plus tard, en bonus : Spin Up enverrait directement au robot les exercices de la séance. Risque : un protocole non officiel peut changer avec une mise à jour du robot.

### Coupures

Beaucoup de clubs ferment pendant toutes les vacances scolaires, ce qui crée des trous d'environ deux semaines sans ping, quatre fois par saison (Toussaint, Noël, hiver, printemps). La coupure est donc un événement récurrent, pas une phase unique.

- Message type : « le club ferme, le Système prend le relais ».
- Les séances de ping disparaissent du calendrier et sont remplacées par des quêtes en solo.
- Dates automatiques : la zone de vacances scolaires est déduite de la localisation du téléphone (une seule fois, sans suivi continu), le calendrier vient des données publiques de l'Éducation nationale, puis le joueur ajuste selon son club.
- Objectif : revenir au club sans avoir perdu en forme. Une épreuve de reprise sert de boss de fin de coupure.

### Stage

Variante de la coupure quand l'utilisateur est aussi en congé. Il a plus de temps libre : l'objectif devient de progresser, pas seulement de tenir.

- Plus de séances, pas forcément plus longues, avec des jours plus légers autour des repas de fêtes.
- Travail spécifique ping sans table : déplacements latéraux, explosivité des appuis, gainage, cardio.
- Un test au début et à la fin du stage (par exemple un circuit de déplacements chronométré) pour mesurer le résultat.
- Un minimum garanti : une mini-quête de 10 minutes suffit à valider une journée difficile.

### Rendez-vous du Système

Sans horaires de travail, rien ne fixe le moment de la séance. L'appli prend ce rôle.

- La veille au soir, l'utilisateur choisit l'heure de sa séance du lendemain, en un clic.
- À l'heure dite, une notification de quête arrive.
- Si l'heure passe sans séance, une **quête d'urgence** se déclenche : courte, à faire dans l'heure, avec un bonus si elle est validée.

### Rechutes sans punition

La pénalité est la mécanique la plus appréciée des applis de type Solo Leveling, mais elle pousse à l'abandon après un écart (fêtes, blessure, pause). Spin Up gère les rechutes au lieu de les punir.

- Des quêtes de retour après une pause, dans la lignée du jeton de streak de la V1.
- Une remontée de poids après les fêtes est prévue d'avance et ne casse pas la progression.

## Technique et calendrier

La V2 repart de zéro pour mettre le système de saison et de phases au cœur du modèle de données dès le départ. Comme l'appli vise d'abord un seul utilisateur, elle n'a pas besoin au départ de comptes multiples ni de boutique d'applis.

- **Indispensable** : une vraie version mobile, accessible partout (pas seulement en local sur le PC).
- **À prévoir sans le construire** : une structure qui permettrait d'ajouter des comptes utilisateurs plus tard, si la diffusion se fait un jour.

**Exploiter le téléphone** : contrairement à la V1 (appli web), la V2 est une vraie appli mobile et peut utiliser les capteurs et fonctions du téléphone : accéléromètre (comptage des appuis, détection de mouvement pendant la planche), notifications (rendez-vous du Système, quêtes d'urgence), vibrations, chronomètre, mini-jeu de réaction à l'écran. Ce besoin pèsera dans le choix de la technologie : une appli native ou multiplateforme y accède plus facilement et plus fiablement qu'une appli web.

**Plateforme : Android.** Pour un usage personnel, l'appli peut s'installer directement sur le téléphone (fichier APK), sans passer par une boutique ni payer de compte développeur. Piste technique à étudier : un framework multiplateforme en JavaScript/TypeScript comme React Native avec Expo, proche des compétences web du créateur, qui donne accès à l'accéléromètre, au podomètre et aux notifications.

### Architecture proposée (à valider)

| Brique | Choix proposé | Pourquoi |
| --- | --- | --- |
| Framework | React Native avec Expo, en TypeScript | Proche du web, une seule base de code, accès aux capteurs |
| Capteurs | Modules Expo : accéléromètre, podomètre, notifications, localisation, vibrations | Fit Test mesuré, rendez-vous du Système, zone scolaire |
| Données | Base SQLite locale sur le téléphone, avec export de sauvegarde | Un seul utilisateur, fonctionne hors ligne |
| IA | Appels à une API d'IA via un petit serveur intermédiaire qui garde la clé secrète | Ne jamais mettre la clé d'API dans l'appli |
| Images | Illustrations de Gwen et du décor générées à l'avance et intégrées à l'appli | Cohérence du style anime |
| Robot (bonus) | Bluetooth Low Energy, nécessite une version de développement d'Expo | Piloter le Pongbot Nova S Pro |
| Installation | Fichier APK compilé et installé directement sur le téléphone Android | Pas de boutique ni de compte développeur |

**Rôle de l'IA (proposé)** : la V1 utilise l'API Claude, avec un appel par mois, pour un coût quasi nul. Principe pour la V2 : **le code pour les règles, l'IA pour le sens.**

- **Sans IA, en code local** : micro-progressions, paliers, charge, rotation, consolidation, calendrier, Fit Test, XP. C'est déterministe, gratuit et fiable hors ligne.
- **Avec l'IA, quelques appels par mois** : bloc de programme mensuel (comme la V1), bilan de Gwen après chaque Fit Test, analyse d'affinité à l'éveil, génération des classes cachées.
- **Les répliques quotidiennes de Gwen** sont générées en lot une fois par mois et stockées dans l'appli, pour fonctionner hors ligne sans appel à chaque séance.
- Un modèle léger pour les lots de répliques, un modèle plus puissant pour les analyses rares.
- Le coût reste de l'ordre de quelques appels par mois, comme la V1.

**Historique de la V1 (décidé)** : la V2 repart de zéro, sans import ; le joueur commence apprenti comme tout le monde. La base de la V1 reste conservée telle quelle de son côté.

**Sauvegarde (décidé)** : sauvegarde automatique vers le Google Drive du joueur, dans un dossier réservé à l'appli, après chaque Fit Test et au moins une fois par semaine. Restauration possible sur un nouveau téléphone.

### Étapes de développement (proposé)

Chaque étape donne une appli installable et utilisable. On ne passe à la suivante que lorsque la précédente tourne sur le téléphone.

1. **Fondations** : projet Expo en TypeScript, base SQLite, navigation, thème visuel, premier APK installé sur le téléphone. **Gwen présente dès le départ en images fixes** sur l'écran d'accueil.
2. **Boucle de base jouable** : profil, quatre caractéristiques, catalogue d'exercices, séance type générée par règles (échauffement, bloc principal, retour au calme), validation, XP, niveaux, répartition des points avec paliers, micro-progressions, semaine type, streak hebdomadaire, mini-quête, export manuel des données. Gwen commente avec quelques répliques écrites à la main et ses expressions fixes.
3. **Fit Test et statistiques** : Fit Test mensuel avec mesure par le téléphone (accéléromètre, chronomètre), niveau réel, page de statistiques avec courbes, sauvegarde automatique sur Google Drive. **Bascule possible de la V1 vers la V2 à partir d'ici.**
4. **Gwen vivante et le refuge** : écran d'accueil en couches avec parallaxe, animations d'ambiance, Gwen animée (clignements, bouche, respiration, fondus), notifications et rendez-vous du Système.
5. **IA** : serveur intermédiaire pour la clé d'API, programme mensuel, répliques de Gwen générées en lot, bilan après chaque Fit Test.
6. **Constellation, voies et éveil** : constellation visuelle avec prérequis, premier éveil et éveil confirmé, quatre voies.
7. **Saison réelle** : calendrier, phases, coupures et stages (zone scolaire par localisation), entraînements et matchs, adaptation au poste.
8. **Classes cachées** générées par l'IA.
9. **Bonus** : pilotage du robot Pongbot, Gwen animée avec Rive.

### Méthode de développement (même méthode que l'appli ASGTT)

Le développement se fait avec Claude Code et une équipe de sous-agents définis dans le dossier `.claude/agents/` du projet, en économisant les jetons.

| Agent | Rôle | Modèle et droits |
| --- | --- | --- |
| Architecte | Lit le cahier des charges et découpe chaque étape en petites tâches | Modèle puissant |
| Développeur | Code une tâche à la fois en suivant la charte, annote le code, met à jour le journal | Modèle standard |
| Testeur | Écrit et lance les tests (calculs d'XP, paliers, micro-progressions, Fit Test) | Modèle léger |
| Relecteur | Vérifie le code ; refuse une tâche si les annotations ou l'entrée du journal manquent | Lecture seule |
| Gardien de la charte | Vérifie la cohérence visuelle (style anime, interface holographique, lisibilité sur téléphone) et le ton de Gwen | Lecture seule |

Règles :

- **Un fichier CLAUDE.md** à la racine : résumé du cahier des charges, charte, conventions. Claude Code le lit à chaque session.
- **La charte est inscrite dans le code** : couleurs, polices, tailles et composants définis une seule fois, jamais une couleur écrite à la main dans un écran.
- **Une tâche par session**, petite et précise, en repartant de zéro entre deux tâches.
- **Code bien annoté, en français** : chaque fichier commence par son rôle, chaque fonction est décrite (ce qu'elle fait, reçoit, renvoie), les commentaires expliquent le pourquoi des choix.
- **Journal des mises à jour (CHANGELOG) en français** : date, ajouts, modifications, corrections, en langage simple.
- **La validation finale revient au créateur**, sur son téléphone.

Le développement se fera avec Claude Code.

### Ordre de travail

Le projet n'a aucune échéance : seul l'ordre des étapes compte.

1. Boucle de jeu de base : quêtes, XP, niveaux, stats, progression.
2. Quêtes par phase : championnat, coupures, intersaison, reprise.
3. Univers : vocabulaire, Système, identité propre.
4. Architecture technique : stack, modèle de données, hébergement.
5. Développement de la V2 par morceaux avec Claude Code.
6. Tests sur soi-même, puis éventuellement avec quelques joueurs.

La reprise de septembre reste un bon moment pour lancer l'appli, le jour où elle sera prête.

## Tests sur la V1

### Stage de Noël 2026

Test facultatif et non prioritaire des mécaniques de coupure et de stage. Le club ferme pendant les vacances scolaires et le créateur est en congé une semaine et demie : si l'envie est là, c'est l'occasion de pousser la pratique.

- **Outil** : Spin Up V1 tel quel, avec un programme de stage préparé à part.
- **Rendez-vous du Système** : simulé avec un réveil la veille au soir pour fixer l'heure de la séance.
- **Moment de séance envisagé** : fin de matinée, avant le déjeuner, pour éviter les soirées de fêtes.
- **Ce qu'on veut apprendre** : est-ce que le rendez-vous fixé la veille suffit à faire la séance ? Le minimum garanti évite-t-il le tout-ou-rien ? Le test de début et de fin motive-t-il ?

Résultats : à compléter après le stage.

### Retours d'usage de la V1 (après 2 mois)

- Peu de choses donnent envie d'ouvrir l'appli chaque jour.
- La streak est le seul vrai moteur, et elle fonctionne par peur de perdre plutôt que par envie de gagner.
- Les jours sans motivation, la tentation est de valider une quête non faite juste pour garder la streak.
- La streak a quand même été perdue plusieurs fois.
- Les évolutions de la mascotte n'ont aucun effet de surprise, puisque le créateur les a lui-même conçues et connaît tous les stades.

Conséquence pour la V2 : la boucle de jeu ne doit pas reposer sur la streak seule, et tricher ne doit rien rapporter.

## Questions ouvertes et prochaines étapes

- [ ] Fixer les gains d'XP et la courbe de niveaux
- [ ] Fit Test pongiste : affiner les exercices
- [ ] Fixer les paliers des caractéristiques (coût des points)
- [ ] Détailler la quête d'éveil et les questions sur le style de jeu
- [ ] Fixer les règles des classes cachées (nombre, moment d'apparition)
- [ ] Définir les quêtes des phases championnat, intersaison et reprise
- [ ] Construire l'univers propre de l'appli (vocabulaire, Système, ambiance)
- [ ] Définir l'architecture technique
- [ ] Facultatif : préparer un programme de stage de Noël pour tester sur la V1

## Journal des mises à jour

| Date | Changement |
| --- | --- |
| 7 déc. 2026 | Nettoyage complet du document ; boucle de jeu consolidée |
| 7 déc. 2026 | Spin Up devient un jeu mobile RPG ; caractéristiques à la Dofus ; constellation d'orientation ; 4 voies, éveil et classes cachées |
| 7 déc. 2026 | Arbre de compétences choisi comme cœur ; mobilité intégrée aux séances |
| 7 déc. 2026 | L'appli est d'abord conçue pour son créateur |
| 7 déc. 2026 | Retours d'usage de la V1 ajoutés (streak, mascotte) |
| 7 déc. 2026 | Plus aucune échéance ; test du stage de Noël facultatif |
| 7 déc. 2026 | Création du document |
| 26 nov. 2026 | Discussion fondatrice : pivot vers la prépa physique pongiste, choix du thème ping et du nom |
