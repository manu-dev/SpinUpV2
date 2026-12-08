<!-- Copie du cahier des charges tenu par Claude dans le chat (Claude Doc), exportée le 8 déc. 2026. En cas de doute, la section « Refonte du cœur » et les mentions « supprimés » priment sur les idées plus anciennes. -->

# Spin Up V2 — Cahier des charges

Dec 7, 2026 · @Mionyxx

## Vision et positionnement

Spin Up V2 est un **jeu mobile de type RPG** dont l'action principale est l'entraînement physique réel du pongiste, et non une appli de renforcement habillée en jeu. On conçoit d'abord le jeu (personnage, voies, constellation de compétences, économie), et les séances en sont le gameplay. Le garde-fou : chaque mécanique doit ramener à la séance réelle.

L'appli est conçue avant tout pour son créateur. Une diffusion à d'autres joueurs est possible un jour mais pas certaine : elle ne guide pas les choix. La perte de poids n'est plus l'objectif affiché : c'est un effet secondaire.

- **Utilisateur** : le créateur lui-même, pongiste en compétition qui veut être plus explosif, moins fatigué en fin de tournoi et moins exposé aux blessures.
- **Nom** : Spin Up, pour le spin de la balle et l'idée de monter en puissance (level up).
- **Différenciation** : les applis fitness inspirées de Solo Leveling sont généralistes et orientées salle de sport. Spin Up suit le calendrier de la saison de ping et gère les rechutes sans punition.

Si une diffusion se fait un jour : la FFTT compte un peu plus de 3 200 clubs et environ 210 000 licenciés, une niche où le créateur est crédible (entraîneur diplômé, 14 ans de compétition, dirigeant de club, contenu depuis 2014). Il faudrait alors vérifier la disponibilité du nom (INPI, stores). Piste pour une version distribuable : adapter Gwen à chaque joueur grâce à un questionnaire indirect à l'inscription (comme celui qui a servi à créer sa personnalité) : niveau d'humour, franchise, tenue. Pour les mineurs, version « tout public » imposée (tenue de sport classique, humour léger), en gardant son caractère. Protection des secrets contre la décompilation : aucun secret dans l'appli installée ; chaque joueur a ses propres secrets, générés côté serveur à partir de son profil, donc rien d'universel à découvrir en fouillant le code ; un secret n'est envoyé au téléphone qu'une fois sa condition vérifiée par le serveur ; code obscurci, chiffrement par joueur, vérification d'intégrité de l'appli.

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

**Refonte du cœur (décidée le 8 déc. 2026)** : la couche RPG a été construite avant le cœur du jeu. On repart de la base pour le cœur de l'appli, et on la gamifie ensuite.

**Le cœur, validé** : un objectif fixé avec Gwen → l'IA construit un programme pour l'atteindre → les séances (jeux et renfo) → le Bilan mesure → la quête se termine → nouvel objectif.

**Rôle de Gwen dans le cœur (validé)** : Gwen est à la fois l'entraîneuse et la préparatrice physique du joueur, son mentor. Elle travaille à partir de la liste des huit qualités à développer pour le ping.

**But du joueur (validé)** : progresser physiquement, et avoir des axes de travail quand il est au club (pas d'entraîneur sur place).

**La base (validée)** : Gwen connaît (1) le profil du joueur (style, matériel, horaires, calendrier), (2) son objectif du moment, (3) son état physique (Bilan et séances). Elle produit (A) un plan pour la phase, (B) les séances au jour le jour, (C) les axes de travail technique pour le club.

**(A) Le plan de phase (validé)** : le joueur voit l'objectif lointain, mais pas le découpage détaillé. Gwen dessine le chemin au fur et à mesure, en coulisse (blocs de quelques semaines avec chacun son accent), et l'ajuste selon les Bilans et les séances.

**(B) Les séances et le retour du joueur (validé)** : presque aucune saisie pendant l'effort.

- **Base, sans capteur** : le chrono de l'appli mesure les exercices tenus (gros bouton stop quand on lâche). À la fin de chaque série, un « combien ? » avec l'objectif pré-rempli, qu'on valide ou corrige.
- **Option brassard** : le joueur s'entraîne sans poche ; avec un brassard de course, les capteurs du téléphone comptent les déplacements et le tapping, et rendent possibles les jeux basés sur le mouvement (ex. : Un, deux, trois… Gwen !).
- **Fin de séance** : une note d'effort de 1 à 10 (échelle RPE) et, si besoin, « quelque chose t'a fait mal ? » avec la zone (épaule, genou, dos…). Gwen adapte la suite.

Le téléphone posé au sol avec reconnaissance de posture par la caméra est rangé dans les idées en vrac.

**(C) La consigne du club (validé)** : juste avant chaque entraînement au club (jeudi, samedi), Gwen donne la consigne du jour : un ou deux axes maximum, liés à l'objectif de phase, avec un exercice concret à proposer au partenaire. Au retour, le joueur indique en un tap comment ça s'est passé, et Gwen s'en sert pour la consigne suivante.

**Se protéger et blessures (validé)** : Se protéger n'est pas présenté comme mesuré. Le **mardi**, avant la première séance chargée (le lundi, tout le monde a les courbatures du match), Gwen demande comment va le corps, avec trois réponses en un tap : « ça va », « courbatures » (considérées comme normales) et « douleur inhabituelle » (avec la zone). Le point du lundi reste consacré au planning. Comme dans la V1, le joueur peut **déclarer une blessure à tout moment** (bouton toujours accessible) : la streak est gelée et Gwen adapte le programme.

**(1) Comment Gwen connaît le joueur (validé)** :

- **Au démarrage, dans le prologue** : Gwen pose ses questions à sa façon (« Montre-moi ta raquette », « Tu bosses quand ? ») : club (nom, couleurs), main, matériel, rythme de travail, jours de club et de match, équipement à la maison (vélo, table, robot, brassard, élastique), douleurs du moment.
- **Horaires alternés** : le cycle est régulier, donc il se déclare une fois (avec une semaine de référence) et l'appli le calcule ensuite toute seule.
- **Le point du lundi** : une seule question, « Quelque chose de spécial cette semaine ? », avec des réponses rapides : rien, match ce week-end, pas de club, congés, douleur, changement de matériel. « Rien » par défaut. Les vacances scolaires viennent de la zone détectée.

**Ce qui reste tel quel** : Gwen, l'univers, le lore, les étoiles et les voies ; le Bilan à sept tests ; les huit qualités, le socle hebdomadaire et le découpage par jour ; le catalogue d'exercices et ses jeux ; les relances de Gwen.

**En attente, à regamifier une fois le cœur posé** : les points de caractéristiques (utiles ou remplacés ?), le système de constellations et ses rangs, l'XP, les niveaux et la streak. Chaque mécanique devra répondre à la question : « à quoi sert-elle pour atteindre l'objectif ? ». Les sections suivantes qui les décrivent restent comme mémoire des idées, pas comme décisions.

**Gamification, reprise sur la base (8 déc. 2026)** : les **points de caractéristiques sont supprimés** (l'objectif et Gwen décident où mettre l'accent). Proposé : la quête de chapitre = l'objectif ; XP et niveaux = l'assiduité, chaque niveau débloquant du contenu (jeux d'exercices, répliques et lore de Gwen, éléments du refuge) ; la streak = la régularité ; la constellation = le miroir du corps, mais elle doit être ajustée (en cours).

**Nouvelle constellation : le ciel de ta carrière (validé, remplace les huit figures fixes et leurs rangs)** :

- Chaque quête de chapitre (objectif fixé avec Gwen) trace une nouvelle constellation, vide au départ.
- Chaque étape franchie allume une étoile : palier atteint, record battu, consigne du club réussie. Ça s'allume au fil des semaines.
- La couleur de chaque étoile indique la qualité travaillée : les constellations sont créées à partir des qualités que le joueur a lui-même développées.
- Quand la quête se termine, la constellation se fige et reçoit un nom (choisi par le joueur ou proposé par Gwen, ex. : « Le Crabe de l'hiver 2027 »).
- Au fil des saisons, le ciel devient l'histoire de la carrière du joueur, unique puisque personne n'a les mêmes objectifs. Le choix revient par le choix de l'objectif.

**La forme, surprise du chef (validé)** : Gwen choisit la figure selon l'objectif, sans la révéler. Le joueur découvre le dessin étoile par étoile, en remplissant l'objectif, et a envie de savoir quel sera le dessin cette fois. Piste technique : l'IA choisit dans une bibliothèque de figures (ou génère les coordonnées des étoiles) au moment où la quête est créée ; les traits n'apparaissent qu'entre étoiles allumées.

**Le nom (validé)** : à la révélation, Gwen propose un nom avec humour ; le joueur le garde ou le renomme.

**Rôle des voies sans les points (validé)** : le but est que Gwen fasse progresser le joueur dans sa voie. Une fois la voie connue, Gwen adapte ses objectifs au style (elle peut proposer directement l'objectif, que le joueur n'a qu'à accepter s'il lui va), met l'accent sur les qualités de la voie dans le programme sans lâcher le socle, et donne des consignes de club propres au jeu (ex. : picots pour un perturbateur). Les dons des étoiles et le refuge à l'élément de la voie restent.

**Le joueur a le dernier mot (validé)** : lors de la prise d'objectif, si le joueur ressent un besoin qui sort de sa voie (ex. : « je me sens faible en coup droit »), Gwen s'adapte à lui. Elle peut donner franchement son avis, mais c'est le besoin du joueur qui devient l'objectif, et elle construit le programme en conséquence.

**Quête inachevée (validé)** : une quête qui ne se termine pas (blessure, objectif abandonné, saison difficile) fait partie de l'histoire du joueur. Sa constellation reste dans le ciel, inachevée, sans honte ni pénalité, avec un nom proposé par Gwen.

**Coût de l'IA (estimé)** : environ 5 $ par an avec Sonnet (programme hebdomadaire et consignes du club, analyse mensuelle du Bilan, répliques en lot, objectifs et constellations), moins en confiant les tâches simples à Haiku. La semaine est générée d'un coup après le point du lundi et stockée sur le téléphone : les séances tournent hors ligne.

Restent valables : l'accès en scrollant vers le haut depuis le refuge, l'étoile du joueur au centre après l'éveil, l'exception Algol (le ciel dans le reflet du lac).

**XP et niveaux, nouvelle version (provisoire, à valider à l'essai)** : les niveaux reflètent l'effort fourni, pas le temps passé. Faire la séance rapporte l'essentiel, l'effort ajoute un bonus plafonné (se cramer ne rapporte rien de plus).

- Séance terminée : 60 + bonus d'effort jusqu'à +40 (bonus = note d'effort 1–10 × durée en minutes, divisé par 5, plafonné) ; séance légère du lundi : 40 + bonus ; club ou match : 40 + bonus ; mini-quête : 20 ; repos : 10 ; record battu : +20 ; étape de quête : +30 ; Bilan : 150 ; quête de chapitre terminée : 200.
- Semaine type de championnat : environ 525 XP.
- Courbe : chaque niveau demande 6 % de plus que le précédent (400 XP pour passer niveau 2). Niveau 10 vers 2 mois, 20 vers 6 mois, 30 vers 13 mois, 40 vers 2 ans ; un niveau prend moins d'une semaine au début, environ 4 semaines vers le niveau 30. Comme la physiologie : progrès rapides au début, puis de plus en plus lents.
- Les niveaux n'ajoutent pas eux-mêmes de temps ou de répétitions : les augmentations viennent des vraies performances (micro-progressions plafonnées par le Bilan), pour éviter la blessure.
- Récompenses de niveau proposées (à valider) : nouveau jeu d'exercice, confidence ou lore de Gwen, élément du refuge, titre ; une plus grosse récompense tous les 5 niveaux.

**Correction (validée) : pas de bonus d'effort dans l'XP.** La note d'effort ne rapporte rien, ce qui la garde honnête : c'est une donnée pour Gwen, pas un moyen de gagner de l'XP. Barème simplifié : séance terminée 100 ; séance légère du lundi 70 ; club 60 ; match 40 ; mini-quête 20 ; repos 10 ; record battu +20 ; étape de quête +30 ; Bilan 150 ; quête de chapitre terminée 200. Les records et les étapes récompensent l'effort réel. Courbe à recaler sur ce barème à l'essai.

**Récompenses de niveau (validé)** :

- **Nouveaux exercices et jeux** : essentiel, à chaque niveau ou presque.
- **Difficulté qui monte avec les niveaux** : les niveaux débloquent des variantes plus dures ; Gwen ne les donne que quand les performances réelles le permettent (plafond du Bilan), pour éviter la blessure.
- **Le refuge change sans notification** : rien n'est annoncé, c'est au joueur de chercher ce qui a changé (esprit Outer Wilds).

Titres et confidences de Gwen : **pas retenus** comme récompenses de niveau. Le lore de Gwen reste distribué par les quêtes de chapitre et ses phrases cachées.

Spin Up reprend la logique du Système de Solo Leveling, appliquée au vrai entraînement : chaque séance rapporte de l'XP, chaque niveau donne des points à répartir dans les caractéristiques physiques, et le personnage s'éveille un jour à une voie de pongiste. Le joueur progresse dans le jeu parce qu'il progresse en vrai.

**Deux entités distinctes** : le **personnage du joueur** (celui qui a un niveau, des caractéristiques, une voie, une constellation) et **Gwen, la mentor**, qui l'accompagne mais ne progresse pas à sa place. **Personnage du joueur (en cours)** : un avatar à l'image du joueur, créé à partir de sa photo dans le même style anime que Gwen (généré par le créateur avec un outil d'images puis découpé, pas dans l'appli pour l'instant). Il n'apparaît que sur la **fiche personnage**, et en buste si des dialogues sont ajoutés un jour ; l'écran d'accueil reste à Gwen. Avatar fixe (validé) : il ne change pas d'apparence. L'évolution est portée par un emblème de voie affiché sur la fiche, le titre de la voie (par exemple « Contreur »), une couleur propre à chaque voie et la région de constellation qui s'ouvre ; même principe pour une classe cachée. Dans une version distribuable, la génération depuis une photo demanderait un service d'images payant et une protection renforcée des données (photo de visage).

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

### Courbe d'XP, niveaux et paliers (première proposition, à ajuster à l'usage)

**Gains d'XP**

| Source | XP |
| --- | --- |
| Séance normale ou chargée | 100 |
| Séance légère (récupération du lundi) | 70 |
| Mini-quête (10 min) | 30 |
| Jour de repos (récupération) | 15 |
| Entraînement au club | 60 |
| Match joué (quel que soit le résultat) | 40 |
| Fit Test mensuel | 150 |
| Streak hebdomadaire | ×1,1 après 1 semaine validée, ×1,2 après 2, ×1,3 au maximum |

Une semaine type rapporte environ 550 XP avec la streak.

**XP pour passer au niveau suivant** : 500 + 15 × (niveau actuel − 1), soit environ un niveau par semaine au départ. Il faut 500 XP pour passer du niveau 1 au 2, 635 du 10 au 11, 785 du 20 au 21, 1 085 du 40 au 41. Pas de niveau maximum.

| Moment | Niveau atteint (semaine type) |
| --- | --- |
| 1 mois | 5 |
| 2 mois | 8 |
| 3 mois | 13 |
| 6 mois | 22 |
| 1 an | 38 |
| 2 ans | 61 |

Un niveau par semaine pendant les premiers mois (choix du créateur : un rythme plus rapide au début paraissait trop facile), puis un peu moins d'un toutes les deux semaines au bout d'un an. Les petites victoires de chaque séance viennent des micro-progressions, pas des niveaux.

**Mise à jour (validé) : 10 points par niveau.** Avec le passage de quatre caractéristiques à huit qualités, on double les points pour garder le même rythme de progression ; les paliers de coût ne changent pas. Après 3 mois, environ 15 points par qualité si on répartit également ; après un an, environ 33. Les chiffres « 5 points » ci-dessous sont remplacés par celui-ci.

**Points de caractéristique** : 5 points par niveau gagné, comme dans Dofus, soit au moins un par séance de la semaine.

| Valeur de la caractéristique | Coût pour +1 |
| --- | --- |
| 0 à 19 | 1 point |
| 20 à 39 | 2 points |
| 40 à 59 | 3 points |
| 60 et plus | 4 points |

Avec une répartition équilibrée, chaque caractéristique atteint environ 5 au bout d'un mois, 16 vers 3 mois, 25 vers 6 mois et 35 environ au bout d'un an.

**Lien avec les séances** : chaque +1 dans une caractéristique débloque une micro-progression dans cette branche (par exemple +1 s de gainage ou +2 pas chassés). Pour rester réaliste, au plus 2 micro-progressions par exercice et par semaine sont appliquées, et jamais au-delà de ce que le niveau réel mesuré au Fit Test permet ; les points en attente s'appliquent les semaines suivantes. Les 5 points d'un niveau sont appliqués au fil des séances de la semaine, pour que chaque séance apporte une petite victoire visible.

**Streak hebdomadaire (validé)** :

- Une semaine est validée avec **3 séances de l'appli** (la séance légère du lundi compte). Les entraînements au club et les matchs rapportent de l'XP mais ne comptent pas pour la streak. La mini-quête ne compte pas non plus.
- Multiplicateur d'XP : ×1,1 après une semaine validée, ×1,2 après deux, ×1,3 au maximum.
- La perdre ramène seulement le multiplicateur à ×1 ; XP, niveaux et points restent acquis.
- **Gel** pendant la coupure de juillet et en cas de blessure déclarée : la streak ne progresse pas et ne se perd pas.

### Caractéristiques : le physique

Quatre caractéristiques : **Jambes et déplacements, Explosivité, Gainage et rotation, Endurance**. Elles se répartissent comme dans Dofus.

- **Paliers** : plus une caractéristique est haute, plus un point coûte cher, comme dans la réalité physique.
- **Micro-progressions** : les points investis orientent la progression très fine des séances (+1 s de gainage, +2 pas chassés), jamais de grands sauts d'un coup.
- **Charge plafonnée par le niveau réel** : la difficulté suit ce que montrent les tests, pas seulement les points investis. L'IA plafonne aussi la hausse de charge par semaine.
- **Consolidation** : quand une caractéristique devient difficile (échecs, ressenti dur), sa charge se stabilise et le Système suggère d'investir ailleurs le temps que le corps s'adapte.
- **Rotation** : toutes les caractéristiques ne sont pas travaillées tous les jours.
- **Mobilité intégrée** : pas de caractéristique mobilité ; chaque séance commence par 5 min d'échauffement ciblé et finit par 3 min de retour au calme.
- **Réinitialisation** possible à l'intersaison.

### Les huit qualités du pongiste (validé)

Cœur du jeu : **un corps au service de ton ping**. La prépa ne donne pas le niveau (c'est la technique qui décide), elle permet de tenir un match et un tournoi, d'exécuter ce que la technique demande, de durer sans blessure et de s'entraîner davantage. On part donc de ce que le corps doit faire à la table, pas des muscles. Ces qualités valent pour tous les joueurs ; la voie oriente seulement le dosage.

1. **Se placer et se replacer** : pas chassés, freinage, changements de direction.
2. **Rester bas** : souplesse (hanches, chevilles, arrière des cuisses) et cuisses endurantes.
3. **Transmettre** : jambes, tronc, rotation, bras ; dissociation haut et bas du corps.
4. **Exploser** : démarrages et coups rapides.
5. **Tenir la distance** : endurance de match (échanges de 3 à 4 s, récupérations courtes).
6. **Se protéger** : épaule, dos, compensation de l'asymétrie.
7. **Réagir** : équilibre, appuis, regard, vitesse de réaction.
8. **Toucher et relâchement** : dextérité, timing, doigts et poignet (ex. : jongler d'une main).

Le **shadow** (coups à vide avec jeu de jambes) devient un type d'exercice à part entière : le pont entre le physique et la technique, faisable seul et sans table.

Dosage par voie : attaquant → exploser, transmettre ; défenseur → se placer (loin), tenir la distance ; contreur → se placer, réagir ; perturbateur → rester bas, réagir.

**Articulation caractéristiques / constellation (validé, modèle Dofus)** : les points décident où tu mets l'effort, la constellation décide avec quels exercices.

1. **Caractéristiques = ton corps.** Les huit qualités remplacent les quatre caractéristiques. Les points gagnés à chaque niveau s'y répartissent ; un point dans une qualité = plus de charge sur elle dans les séances. Si une qualité devient trop dure, on investit ailleurs le temps que le corps s'adapte.
2. **Constellation = tes « sorts ».** Chaque étoile est un exercice, débloqué quand les caractéristiques atteignent un seuil (ex. : squat sauté = 20 en Exploser). Le joueur choisit les étoiles à mettre en avant, ce qui oriente l'IA. Chaque étoile monte avec ses micro-progressions, comme un sort.
3. **Le Bilan de Gwen = la vérité.** Il vérifie chaque mois que le vrai corps suit les points et plafonne les progressions sinon.

**Socle hebdomadaire et rôle des points (validé)** : contrairement à Dofus, au ping tout compte. Chaque semaine travaille donc les huit qualités à petite dose, quels que soient les points. Les points ne décident pas de ce qu'on travaille, mais de là où on met l'accent : surtout plus de difficulté (variantes plus dures, objectifs plus hauts), et un peu plus de place dans la semaine. La difficulté reste plafonnée par le Bilan. Les paliers de coût croissants et le conseil de Gwen poussent naturellement vers l'équilibre.

**Split par jour, façon bodybuilding (validé dans le principe)** : on ne charge jamais deux jours de suite la même zone, pour éviter la blessure, et on garde les jambes fraîches pour le club et le match. Proposition : lundi léger (Se protéger, souplesse de Rester bas) ; mardi jambes (Se placer, Exploser) ; mercredi tronc (Transmettre, Tenir la distance) ; jeudi club ou séance lourde sans jambes explosives (Rester bas cuisses, Réagir) ; vendredi repos ; week-end club, match ou repos.

**La main (Toucher) (validé)** : jamais un bloc de séance. Elle se travaille en petite dose dans l'échauffement de chaque séance (jongles, etc.) et en quête bonus facultative. Les exercices de main sont aussi parfaits comme mini-quête les mauvais jours.

**Le conseil de Gwen (validé)** : à la fin du Bilan, Gwen pointe une ou deux qualités à renforcer, d'après les tests et les séances du mois. Le joueur reste libre ; ne pas suivre ne coûte rien, suivre rapporte un peu (ex. : le premier point placé dans une qualité conseillée vaut double). Le Bilan ne teste que quatre qualités : pour les autres, Gwen s'appuie sur les séances (échecs, progressions bloquées, ressenti). Tests supplémentaires possibles plus tard.

**Le système de constellations (validé dans le principe, remplaçant « les étoiles sont des exercices »)** : la constellation est un miroir de où en sont tes compétences. Les exercices sont seulement le chemin : ils vivent dans les séances, choisis par l'IA, et n'apparaissent jamais dans le ciel.

- **Une constellation par qualité**, avec une figure propre, reconnaissable au premier coup d'œil (ex. : « le Roc » pour Rester bas).
- **Chaque étoile est un palier de capacité, exprimé en langage de ping**, pas en exercice (ex. pour le Roc : tenir fléchi un échange, puis plusieurs échanges d'affilée, puis un set…). Paliers progressifs et nombreux pour garder des petites victoires.
- **L'allumage** s'appuie sur tout ce que l'appli mesure : test du Bilan, séances, progressions. Un exercice (ex. : la chaise) n'est qu'un moyen de mesurer et d'entraîner la capacité.
- **À l'infini, façon Skyrim** : une figure complète devient « légendaire » (change de couleur) et repart avec des paliers plus exigeants. Le dessin reste lisible pour toujours ; sa couleur raconte combien de fois il a été bouclé.

**Rangs des constellations (validé)** : chaque constellation passe par quatre rangs. À chaque rang, le dessin se refait entièrement, dans une nouvelle couleur et avec des paliers plus exigeants. Couleurs : **Normal = argent**, **Supérieur = turquoise**, **Épique = bleu saphir**, **Légendaire = or** (le violet est réservé à Algol). Après Légendaire, le dessin reste doré et gagne une marque à chaque tour (Légendaire II, III…). Exemple pour le Roc : Normal, d'un échange à un set ; Supérieur, d'un set à un match ; Épique, d'un match à une journée de championnat ; Légendaire, un tournoi entier. L'étoile du joueur prend la couleur de son élément (rouge-orangé pour Antarès, violet pour Algol…), jamais l'or.

**Honnêteté des étoiles (validé)** : chaque étoile a un **critère mesurable et affiché** (ex. : 75 s en position basse), validé par le Bilan ou les séances ; c'est lui seul qui l'allume. La traduction en ping est un **commentaire de Gwen**, présenté comme une estimation de coach (« à peu près de quoi tenir un set »), jamais comme une vérité.

**Méthode (validé)** : pas à pas, sans brûler d'étape. Claude fait le premier jet du contenu, Manu valide les paliers avec son œil de coach. On commence par les deux constellations les plus faciles à mesurer, **Rester bas** et **Se placer**, testées en vrai avant d'écrire les six autres.

À définir : les huit figures et leurs noms, les paliers de chaque constellation, le rôle de l'étoile du joueur dans le ciel, la façon de choisir ce qu'on vise (orientation de l'IA).

### Constellation : l'orientation à long terme

La constellation (style Path of Exile) sert à orienter l'IA sur le long terme, et de vitrine de l'évolution du personnage.

**Place dans l'univers (validé)** : la constellation est le ciel au-dessus du refuge. On y accède depuis l'écran du refuge en scrollant vers le haut, comme si on levait les yeux. Après La Première Étoile, l'étoile du joueur s'allume au centre.

**Exception Algol (validé)** : l'étoile noire ne brille pas, elle se reflète. Le joueur d'Algol scrolle vers le bas, dans le lac : sa constellation est un reflet violet sous la surface. Pour qu'il découvre le geste sans le subir :

- Gwen le glisse le jour de l'éveil (« Ton étoile, tu la trouveras pas en levant la tête. Regarde plutôt l'eau. »).
- Une lueur violette ondule en bas de l'écran du refuge pour inviter à scroller vers le bas.
- S'il scrolle quand même vers le haut, il trouve un ciel sans étoile à lui et Gwen lui lance une pique.

* **Ses nœuds sont des choix d'orientation** : spécialisations, nouveaux exercices, variantes, focus.
* **Chaque nœud a des prérequis en caractéristiques**, par exemple 20 en Jambes et 10 en Explosivité.
* **Les chemins ne s'excluent pas** : tout est débloquable à terme, dans un ordre propre à chacun.
* **Synergies** entre deux branches, qui demandent un niveau réel minimum, mesuré au Fit Test, dans les deux caractéristiques.
* **Affichage** : les étoiles sont les exercices, les nœuds nommés et les synergies. Chaque exercice a un anneau de progression dont un segment s'allume à chaque micro-progression (« Gainage frontal : 34 s »). Deux niveaux de zoom : vue des branches, puis vue détaillée.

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

**Questions sur le style de jeu (proposé)** : Gwen en pose une par semaine pendant l'apprentissage, l'air de rien. Chaque réponse correspond à une voie, dans l'ordre : attaquant, contreur, défenseur, perturbateur.

1. **Quel matériel joues-tu ?** Deux faces lisses offensives · lisses plutôt contrôle · revêtement défensif ou pour couper · picots ou anti.
2. **Où te sens-tu le mieux par rapport à la table ?** Assez près pour attaquer vite · collé à la table · loin, avec de l'espace · peu importe, tant que je dérange.
3. **Comment gagnes-tu la plupart de tes points ?** Je frappe le premier · je contre la frappe adverse · je remets tout jusqu'à la faute · je fais faire des fautes avec mes effets.
4. **Face à un adversaire plus fort, ta tactique ?** Prendre l'initiative · bloquer et attendre son erreur · défendre loin et tenir · casser son rythme.
5. **Le point qui te procure le plus de plaisir ?** Un top gagnant · un contre qui prend à contre-pied · un échange défensif interminable gagné · voir l'adversaire rater sur mon effet.

Le matériel vient en premier : c'est l'indice le plus fort du style. **Réponses doubles autorisées (proposé)** : pour chaque question, le joueur peut choisir une ou deux réponses ; avec deux réponses, chacune compte pour moitié. Les jeux hybrides (par exemple contreur et perturbateur) sont ainsi mesurés fidèlement, et ce sont eux qui peuvent plus tard déclencher une classe cachée. À l'éveil, l'affinité combine le style de jeu (60 %) et les Fit Tests (40 %).

**À revoir (remarque du créateur)** : les réponses ci-dessus sont trop orientées, on voit la voie arriver de loin et on peut tricher sur son propre profil. Principes pour la réécriture :

- des **situations de jeu concrètes** plutôt que des questions sur le style (par exemple : que fais-tu sur un service court coupé dans ton revers ?) ;
- des réponses **techniques et neutres**, qui ne nomment jamais un style ;
- chaque réponse compte **pour plusieurs voies à la fois**, avec des poids cachés ;
- l'ordre des réponses change à chaque fois ;
- pour le matériel, des réponses factuelles (types de revêtements) plutôt que des qualificatifs comme « offensif ».
- **Plus de questions** : avec des situations concrètes, le questionnaire ressemble à un petit cours de tactique. Piste : une banque d'une quinzaine de situations, environ trois par semaine pendant l'apprentissage, puis quelques-unes de temps en temps après l'éveil pour affiner l'affinité et nourrir les classes cachées. Aucune bonne ou mauvaise réponse : Gwen commente sans juger.

#### Banque de situations (16 situations, validées le 8 déc. 2026)

Poids cachés : A = attaquant, C = contreur, D = défenseur, P = perturbateur, de 1 à 2. Le joueur ne voit jamais les poids, et l'ordre des réponses change à chaque affichage.

1. **Ton matériel (validé : trois listes, la combinaison définit le profil)**
   - Coup droit : lisse dur (A2) · lisse tendre (A1, C1) · picots courts (C2, A1) · picots longs (P2, D1) · anti (P2)
   - Revers : même liste, mêmes poids
   - Bois : rapide (A2, C1) · all-round (C1, P1) · défensif (D2, P1)
   - Toutes les combinaisons réelles sont possibles (par exemple anti en coup droit et picots longs en revers)
2. **L'adversaire te sert court et coupé dans le revers. (validé)**
   - Une remise courte (C1, P1)
   - Une poussette longue et appuyée (A1, D1, C1) — validé : un attaquant peut l'utiliser pour déstabiliser et placer son top
   - Un bloc ou une poussette qui change l'effet (P2)
   - Un flip (A2, C1)
3. **Il t'envoie un top lent et très chargé dans le coup droit. (validé)**
   - Tu bloques en fermant la raquette (C2)
   - Tu recules et tu coupes (D2)
   - Tu contre-toppes en montant sur la balle (A2)
   - Tu frappes au sommet du rebond (A1, C1)
   - Tu bloques au picot près de la table et l'effet se retourne (P2, C1)
4. **Il t'envoie un top rapide et appuyé dans le coup droit. (validé)**
   - Tu recules et tu remontes la balle (D2)
   - Tu bloques près de la table, en contre (C2, P1)
   - Tu bloques en relâchant la main pour casser la vitesse (P2, C1)
   - Tu contre-toppes à mi-distance (A2)
5. **Une balle un peu haute arrive sur ton revers. (validé)**
   - Tu la remets en sécurité et tu attends la suivante (D2)
   - Tu la remets basse en jouant sur l'effet (P2, D1)
   - Tu frappes fort (A2)
   - Tu contres au rebond en la plaçant (C2)
6. **Ton service préféré ? (validé)**
   - Un service déguisé, avec ou sans effet (P2)
   - Court coupé (A2, P1)
   - Rapide et long, pour mettre la pression (C1, A1)
   - Long coupé, pour lancer un échange patient (D2)
7. **10-9 pour toi dans la belle. (validé)**
   - Tu remets tout jusqu'à sa faute (D2)
   - Tu sors ton service le plus piégeux (P2)
   - Tu attaques la première balle possible (A2)
   - Tu joues placé et solide près de la table (C2)
8. **Face à un adversaire qui coupe tout, loin de la table. (validé)**
   - Tu toppes avec patience, placé (A1, C1)
   - Tu varies balles molles, sans effet et amortis (P2)
   - Tu coupes avec lui en attendant l'ouverture (D2)
   - Tu toppes fort pour finir vite (A2)
9. **Où perds-tu le plus de points ? (validé)**
   - Sur les balles molles sans effet (P2, A1, C1)
   - Sur tes fautes en attaque (A2)
   - Quand tu n'arrives pas à finir le point (D2, P1)
   - Quand on te fait reculer (C2, P1)
10. **Échange en diagonale revers contre revers. (validé)**
    - Tu bloques et tu changes de ligne (C2)
    - Tu varies le placement et l'effet (D2, P1)
    - Tu accélères dès que possible (A2, C1)
    - Tu changes de face ou d'effet (P2)
11. **L'adversaire te pousse long dans le revers. (validé)**
    - Un top de liaison placé, pour prendre l'initiative (C1, A1)
    - Une remise qui renvoie un effet inattendu (P2)
    - Poussette longue en retour (D2)
    - Un top revers en rotation (A2)
12. **Fin de match, tu es fatigué. (validé, un peu réducteur)**
    - Tu mises sur tes services (P1, A1)
    - Tu raccourcis les points en attaquant tôt (A2)
    - Tu restes collé à la table et tu bloques (C2)
    - Tu joues la sécurité, au milieu de la table (D2)
13. **Ce que ton adversaire dit après le match. (validé)**
    - « Je ne comprenais rien à ses balles. » (P2)
    - « Je ne trouvais aucune ouverture. » (C2, D1)
    - « Tout revenait. » (D2)
    - « Il ne m'a pas laissé respirer. » (A2)
14. **L'adversaire te fait reculer. (validé)**
    - Tu casses le rythme avec une balle molle (P2)
    - Tu défends et tu remontes les balles (D2)
    - Tu contre-toppes à mi-distance (A2)
    - Tu reviens à la table au plus vite (C2)
15. **À l'entraînement, ce que tu répètes le plus volontiers. (validé)**
    - Le bloc et le contre (C2)
    - Le jeu à la table, avec des variations d'effet (P2, C1)
    - Les tops en déplacement (A2)
    - La coupe et la défense (D2)
16. **En regardant un match de haut niveau, tu observes surtout… (validé)**
    - Le placement près de la table (C2)
    - Les services et les variations d'effet (P2)
    - Les échanges longs et la lecture du jeu (D2)
    - La prise d'initiative et l'enchaînement des tops (A2)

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
| Jambes et déplacements | Maximum de pas chassés entre deux repères en 1 min (validé) | Nombre d'allers-retours |
| Explosivité | Tapping sur place (appuis rapides), 20 s (validé) | Nombre d'appuis par jambe |
| Gainage et rotation | Planche tenue au maximum, chronomètre lancé et arrêté par le joueur (validé ; la rotation est travaillée en séance mais pas testée) | Temps |
| Endurance | Vélo d'appartement 10 min à résistance fixe (validé) : niveau de résistance choisi au premier Fit Test et enregistré dans l'appli, puis toujours le même pour que les résultats restent comparables ; distance lue sur l'écran du vélo | Distance |

**Bilan à sept tests (validé, adapté aux huit qualités)** : 1. pas chassés 1 min (Se placer) ; 2. tapping 20 s (Exploser) ; 3. planche chronométrée (Transmettre, tronc seulement) ; 4. vélo 10 min (Tenir la distance) ; 5. chaise contre le mur chronométrée (Rester bas) ; 6. test de réaction à l'écran ou par vibration, environ 1 min (Réagir) ; 7. jongles d'une main en 30 s (Toucher). Environ 30 minutes avec l'échauffement. « Se protéger » n'est pas testable seul : Gwen la juge sur les séances.

**Premier Bilan (validé)** : c'est la première quête d'histoire, juste après le prologue (« je veux voir ce que tu as dans le ventre »), à la première séance et pas le jour de l'installation. Il sert à voir où en est le joueur et de point de comparaison. On part de zéro : aucune donnée de la V1 n'est importée.

**Grille de départ provisoire** : planche < 60 s à travailler, 60–120 s correct, > 120 s solide ; chaise contre le mur < 60 s, 60–90 s, > 90 s. Les cinq autres tests (pas chassés, tapping, vélo, réaction, jongles) n'ont pas de norme utilisable : le premier Bilan fixe le point de départ. La réaction ne se compare qu'à soi-même sur le même téléphone (délai de l'écran tactile). Dès le deuxième ou troisième Bilan, la comparaison avec soi-même prend le dessus.

Contraintes : tests faits seul (horaires décalés), en intérieur, sans saut ni risque de glissade, et en lien direct avec le ping.

Mesure automatique : le téléphone, dans la poche ou attaché à la cuisse, compte les appuis grâce à l'accéléromètre (comme un podomètre). Le joueur n'a rien à compter, et le test devient impossible à tricher. Le même principe peut servir aux pas chassés.

Idée bonus : un mini-jeu de réaction dans l'appli (un signal apparaît à un moment aléatoire, le joueur touche l'écran), qui mesure le temps de réaction en millisecondes pour la sous-branche Réaction.

### Les quêtes (proposé, à valider)

Les quêtes donnent un cadre et une raison à chaque action réelle. Elles ne punissent jamais : ratées, elles ne coûtent rien.

| Type | Quand | À quoi ça sert | Récompense |
| --- | --- | --- | --- |
| Quête du jour | Chaque jour de séance | La séance elle-même | XP, micro-progressions, compte pour la streak |
| Mini-quête | Les mauvais jours, à la place de la séance | Garder l'habitude sans tricher | Un peu d'XP |
| Relance de Gwen | Quand l'heure du rendez-vous passe sans séance | Rattraper la séance du jour | Bonus d'XP si faite dans l'heure |
| Quête de chapitre | Sur une semaine ou une phase (championnat, coupure, stage) | Donner un objectif à moyen terme | Fragment de lore, bonus d'XP |
| Quête d'histoire | Aux grands moments (prologue, Première Étoile, éveil confirmé) | Faire avancer le récit | Déblocages, lore |
| Défi d'ombre | Une fois par semaine, imprévisible (bénédiction d'Algol) | Casser la routine | Bonus d'XP |
| Quêtes secrètes | Jamais annoncées | — | — |

Les « quêtes d'urgence » des premières versions deviennent la **relance de Gwen**, plus cohérente avec un univers réaliste.

Relance de Gwen en escalade, à la Duolingo (validé). Si le joueur ignore une notification, la suivante monte d'un cran :

1. **Gwen normale** : elle rappelle simplement que c'est l'heure de la séance.
2. **Gwen énervée avec un mégaphone**.
3. **Gwen rouge de rage** : colère théâtrale, mytho à fond.

Une planche d'images dédiée aux notifications, séparée de la planche d'expressions : Gwen normale, Gwen énervée avec un mégaphone, Gwen rouge de rage. Les phrases suivent ses règles d'humour : elle se moque de la situation, jamais du joueur.

Garde-fous : jamais pendant les heures de sommeil (calées sur le poste du matin ou de l'après-midi), jamais les jours de repos, en juillet ou en cas de blessure déclarée, et trois notifications par jour au maximum. Faire la séance après le palier 3 déclenche une réaction spéciale de Gwen.

### Catalogue d'exercices (premier jet, à valider qualité par qualité)

Contraintes : seul, en intérieur, sans sauts ni impact, sans risque de glisser. Matériel : vélo d'appartement, table, robot, balles ; l'élastique est optionnel. Entre parenthèses : la micro-progression. Les exercices n'apparaissent jamais dans la constellation ; ils servent à entraîner et à mesurer les qualités.

**Principe (validé) : jeux + renfo.** Chaque qualité mélange des jeux ludiques (qui utilisent la voix, les vibrations et les capteurs du téléphone) et du renfo classique, « bête et méchant ». Chaque séance contient au moins un jeu, pour tout travailler en ayant l'impression de s'amuser. Leçon de la V1 : les jours de calisthénie pure étaient une corvée.

**Se placer** : pas chassés sur place, comptés par le téléphone (+2 pas) ; pas chassés avec freinage net sur un appui (+1 rép.) ; pas croisés (+2 pas) ; déplacements coup droit / revers dans un carré (+1 s) ; déplacements au signal du téléphone (+1 s).

**Rester bas** : mobilité des hanches en 90/90 (+1 rép.) ; mobilité des chevilles, genou vers le mur (+1 cm) ; étirement de l'arrière des cuisses (+5 s) ; chaise contre le mur (+1 s) ; squat lent tenu en bas (+1 s) ; fente latérale (+1 rép.) ; position de jeu tenue (+2 s).

**Exercices ludiques (validés), en plus des listes ci-dessus** :

- Rester bas : **le ramasseur** (balles éparpillées à ramasser sans se redresser) ; **le plafond** (pas chassés sous une ficelle tendue à hauteur d'épaules) ; **Un, deux, trois… Gwen !** (on se fige en position basse quand le son s'arrête, le téléphone dans la poche détecte le mouvement) ; **bas et adroit** (position de jeu tenue en jonglant, étoile pont avec Toucher).
- Se placer : **Coup droit ! Revers !** (Gwen annonce le côté à voix haute, déplacement et coup à vide) ; **le Simon du ping** (suite de directions à mémoriser puis enchainer, qui s'allonge à chaque réussite) ; **course contre ton fantôme** (le téléphone vibre au rythme du record) ; **le déménageur** (transporter des balles une par une entre deux boîtes en pas chassés, contre la montre).

Rester bas et Se placer : catalogue validé par Manu.

**Transmettre** : planche (+1 s) ; planche latérale (+1 s) ; dead bug pour la dissociation (+1 rép.) ; rotations du tronc debout, avec élastique si disponible (+1 rép.) ; coups à vide lents avec rotation marquée (+5 coups).

**Exploser** : tapping des pieds (+1 appui) ; démarrages courts sur 2 m (+1 rép.) ; squat dynamique sans saut (+1 rép.) ; coups à vide à vitesse maximale sur 10 s (+1 coup).

**Tenir la distance** : vélo continu (+1 min) ; vélo fractionné 4 s / 8 s au rythme du ping (+1 série) ; circuit de pas chassés en séries (+1 série).

**Se protéger** : mobilité des épaules (+1 rép.) ; rotation externe de l'épaule à l'élastique (+1 rép.) ; bird dog pour le bas du dos (+1 rép.) ; coups à vide du côté non dominant (+5 coups) ; étirements des avant-bras (+5 s).

**Réagir** : équilibre sur une jambe (+2 s) ; équilibre les yeux fermés (+1 s) ; réaction à la vibration du téléphone (record personnel) ; départ dans la direction annoncée par le téléphone (+1 rép.).

**Toucher** : jongles à deux mains (+2 jongles) ; jongles d'une main (+1) ; jongles en alternant les faces (+1) ; jongles avec deux balles (+1).

**Bonus** : séries au robot Pongbot quand la table est accessible (déplacements sur balles alternées, placements aléatoires, longues séries).

### Fiches d'exercices (décidé)

Retour de la V1 : les exercices n'étaient pas assez bien expliqués. Dans la V2, chaque exercice a une fiche accessible d'un geste pendant la séance :

- à quoi ça sert à la table, en une phrase ;
- les 3 consignes clés (position de départ, mouvement, respiration) ;
- les erreurs fréquentes ;
- une version plus facile et une plus dure ;
- un conseil de Gwen.

**Démonstration visuelle : animations simples en code.** Une silhouette stylisée, aux couleurs holographiques de l'interface, exécute le mouvement en boucle. Chaque exercice est décrit par quelques poses clés (positions des articulations), et un seul moteur d'animation générique les enchaîne : ajouter un exercice revient à ajouter un petit fichier de données, sans image ni vidéo.

**La silhouette d'étoiles (retenu, anciennement « double holographique »)** : la silhouette animée est présentée comme l'hologramme d'entraînement du joueur. Elle prend la couleur de sa voie après l'éveil, porte son emblème et reprend quelques traits de sa silhouette. Plus tard (étape 9, avec Rive), **Gwen fera elle-même la démonstration des gestes**.

Pendant l'effort : vibrations et annonces vocales pour le début, la fin et le changement d'exercice, pour ne pas avoir à regarder l'écran.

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

**Direction de l'univers (validée le 8 déc. 2026) : réalisme avec une touche de magie.** Le monde est le nôtre (le vrai club du joueur, ses matchs, sa semaine de travail). Gwen est humaine : elle parle en chiffres parce que c'est une coach qui mesure tout, et l'appli est simplement son outil pour suivre le joueur. La magie vient du ciel (les étoiles, leurs bénédictions, la constellation, la Pléiade perdue). Le vernis science-fiction est abandonné : l'interface n'est plus holographique mais faite de **lumière d'étoiles** (même lueur turquoise), et le double d'entraînement devient une **silhouette d'étoiles**. Cela remplace toute mention de « futuriste » ou d'« holographique » ailleurs dans ce document.

- Ambiances étudiées : manga sombre et mystérieux, manga sportif, fantasy et RPG classique, futuriste.
- **Fantasy et RPG classique : écarté.**
- Un mélange de plusieurs ambiances reste possible.
- **Textes : ton futuriste retenu.** La voix du jeu est une IA coach précise et analytique, qui parle en données (« fréquence d'appuis : +3,2 % »), avec un peu de la chaleur du manga sportif.
- **Pas de ton mystérieux ou sombre** : jugé trop « dark Sasuke des années 2000 ».
- **Jamais de comparaison à un rival** : le joueur n'est comparé qu'à lui-même.
- Visuel : **style anime retenu**, pour les illustrations comme pour l'interface (holographique bleu-vert), jugé plus vivant que le style épuré. Points d'attention : garder Gwen cohérente d'une image à l'autre (prévoir une fiche de référence du personnage et un jeu limité d'expressions généré une fois pour toutes), et soigner la lisibilité des textes. Idée à garder : la constellation en forme de raquette, reflétée dans l'eau.
- **Repère personnel** : ce qui a fait commencer le ping au créateur, c'est l'aspect famille du sport, avant l'aspect sportif. L'univers doit éviter un archétype tout fait ; il sera construit à partir d'un questionnaire indirect (en cours).

Maquette de travail comparant les deux styles (style anime retenu, à gauche) :

&#91;image: Maquette de l'écran d'accueil avec Gwen, en style anime et en style épuré\]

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
- **Fait (7 déc. 2026)** : planche de travail générée, 6 expressions × 3 variantes, découpées, détourées et recalées (dossier `assets/gwen/` du kit). Puis version en pied (6 planches, 19 images avec un bonus « surprise joyeuse »), recadrage automatique en buste, miroir géré en code. Pour la version finale, Gwen sera retravaillée pour être plus aboutie, en gardant les mêmes noms de fichiers et le rouge de ses cheveux comme référence. Tenue préférée par le créateur : en brassière sans veste, comme sur la maquette, jugée plus « badass ». Piste : la veste comme tenue d'hiver (coupures, Noël) et la brassière le reste du temps.

### Synthèse du questionnaire (proposition à valider)

**La coach : un personnage féminin (décision du créateur).** Une coquille futuriste (précise, qui parle en données) habitée par une vraie personnalité de mentor :

**Inspiration** : Erza Scarlet (Fairy Tail), choisie comme mentor idéale : belle, forte, ferme, mais attachée à sa famille et tendre au fond. Comme dans Fairy Tail, la guilde y est une famille, ce qui rejoint l'aspect famille du ping. La coach sera un personnage original qui reprend ces qualités, avec son propre nom et son propre design, et non le personnage lui-même.

**Rôle (validé)** : une ancienne joueuse forte et respectée, devenue la grande sœur du club, qui pousse fort parce qu'elle tient au joueur. Nom proposé : **Gwen**, un personnage que le créateur dessinait au collège (la période où il a découvert le ping) : rousse aux yeux verts. Gwen signifie « blanche, lumineuse » en breton et en gallois.

**Histoire de Gwen (piste)** : au collège, c'était une héroïne gentille, amenée à se battre de toute façon. La Gwen du jeu en est la suite : la jeune fille douce qui a dû se battre est devenue une joueuse forte et respectée, ferme en surface et tendre au fond. Elle a vécu le chemin qu'elle fait parcourir au joueur.

**Apparence (piste)** : rousse aux yeux verts, avec une silhouette athlétique et musclée. Elle incarne le physique que l'appli aide à construire : forte, protectrice et bienveillante, dans l'esprit d'Erza.

- **Respecté et franc** : il dit les choses difficiles sans détour, mais on peut rigoler avec lui.
- **Jamais de pitié** : face à une séance ratée, ni consolation ni sermon, une vanne et la suite.
- **Humour noir et un peu beauf**, dirigé vers les situations, jamais contre les difficultés réelles du joueur.
- **Un œil technique** : ses remarques portent sur le détail précis qui a progressé, comme un bon entraîneur.
- **Il transmet** : comme le frère qui montrait le samedi à la maison ce qu'il avait vu à l'entraînement.

**Les récompenses** : des cartes de progression faciles à partager pour pouvoir s'en vanter, et toujours le palier suivant affiché tout de suite.

**Le lieu** : l'écran d'accueil est un refuge calme au bord de l'eau, la nuit, qui évolue avec la progression. La constellation est le ciel étoilé au-dessus, qui se reflète dans l'eau.

**Le refuge et Gwen (validé)** : le refuge au bord de l'eau, c'était son coin à elle, là où elle a énormément transpiré pour devenir une grande joueuse. Rien de plus. En l'y emmenant, elle partage avec le joueur son endroit le plus personnel. Petit clin d'œil sans importance pour l'histoire : *gwenn* veut dire « blanc, pur, béni » en breton.

**Lore public (validé)** : on raconte que chaque joueur est béni par une étoile qui définit son style de jeu. Ce n'est pas un secret, mais l'apprenti ne l'apprend qu'à **La Première Étoile** : avant, il ignore tout des étoiles. Après, c'est une croyance que tout le monde connaît.

**Mise en scène de La Première Étoile pour Algol (validé)** : pour les autres voies, une étoile s'allume au-dessus du refuge. Pour Algol, l'étoile noire, rien ne s'allume dans le ciel : on croit d'abord qu'aucune étoile n'a choisi le joueur. Puis une étoile violette apparaît, mais seulement dans le reflet du lac, et la raquette du joueur change. Gros effet manga du héros « raté » qui cache le pouvoir le plus étrange.

**Le fil narratif** : le parcours de celui qui détestait le sport et n'osait pas pousser la porte du club, jusqu'à jouer comme les meilleurs joueurs qui l'avaient fait rêver.

### Vocabulaire (en cours)

**Principe validé : un mélange.** Les mots du quotidien restent simples et clairs (séance, niveau, XP, points). Seuls les moments forts et les éléments du lore ont un nom propre au jeu.

**Pas de guilde** : le mot fait trop fantasy pour l'univers. On parle simplement **du club**, plus réaliste et fidèle à l'aspect famille du ping. Toute mention restante de « guilde » dans ce document doit se lire « club ». Le club du jeu est le vrai club du joueur : il en choisit le nom et les couleurs au début, pour que chacun joue dans son propre club. Les couleurs apparaissent sur l'écusson du club (fiche personnage, écrans de célébration, cartes à partager).

| Élément | Nom dans le jeu |
| --- | --- |
| Séance, niveau, XP, points de caractéristique, mini-quête | Inchangés (mots simples) |
| Fit Test | Le Bilan de Gwen (elle vérifie que le travail a bien été fait) |
| Éveil | La Première Étoile (premier éveil : la voie s'allume dans la constellation) ; le moment est vécu comme la bénédiction d'une des quatre entités célestes ; nom de l'éveil confirmé à trouver |
| Streak hebdomadaire | À trouver |
| Quêtes d'urgence | À trouver |
| Apprenti, voies, classes cachées | À trouver |
| Refuge, constellation, guilde, carnet d'indices, double holographique | À trouver |

### Lore (idée du 8 déc. 2026, à développer)

Le jeu aura son propre lore : l'histoire de Gwen, la guilde, le refuge au bord de l'eau, le mythe de la constellation, l'origine des quatre voies, les voies oubliées derrière les classes cachées.

- **Fragments en récompense** : un morceau d'histoire à un niveau clé, une légende de la voie à l'éveil, un secret après un Fit Test réussi.
- **Indices cachés façon Outer Wilds** : de temps en temps, Gwen glisse une phrase qui a l'air anodine et passe inaperçue, mais que les joueurs attentifs peuvent relier à d'autres pour découvrir un secret (une classe cachée, une quête secrète, un pan de son passé). Le jeu ne les signale jamais ; piste : un carnet où le joueur peut épingler les répliques qui l'intriguent.
- **Partage des rôles** : le créateur écrit le cœur du lore ; les fils secrets et leurs indices sont générés par l'IA à partir d'une « bible » cachée qui garantit leur cohérence, pour qu'il lui reste des choses à découvrir.
- **Validé le 8 déc. 2026 : quatre entités célestes, une par voie (noms à trouver).** À l'éveil, le joueur reçoit la bénédiction de l'une d'elles, comme la compétence unique d'un héros d'isekai ; sa première étoile s'allume dans le ciel. Pour rester cohérent avec le ton futuriste et non fantasy classique, ce seraient des astres ou des constellations plutôt que des dieux de temple. Les classes cachées pourraient venir d'une ou plusieurs entités oubliées, dont Gwen ne parle qu'à demi-mot.
- **Idée pour l'entité du perturbateur** : une étoile noire, détestée de tous et accusée de tricherie, comme les joueurs à picots, mais redoutée et parfaitement légale. Ceux qui reçoivent sa bénédiction en sont plutôt fiers.
- **Éléments des entités (validés)** : attaquant = feu (initiative, puissance) ; défenseur = terre (de vrais murs) ; contreur = eau (fluide, il déborde et déporte l'adversaire à la table) ; perturbateur = ombre (l'étoile noire). La cinquième entité oubliée n'a aucun élément, ou les a tous.
- **Le refuge reflète la voie (validé)** : au départ, un refuge calme au bord de l'eau, la nuit, pour tous. Après la Première Étoile, il prend par petites touches l'élément de la voie : feu de camp et braises (feu) ; rochers, cairn et végétation dense (terre) ; reflets amplifiés, courant et lucioles bleues (eau) ; brume et étoile noire visible seulement dans le reflet (ombre). L'élément se renforce avec la progression ; une classe cachée peut mélanger deux éléments.
- **Les quatre étoiles (validé : Antarès pour le Feu, Polaris pour la Terre, Fomalhaut pour l'Eau, Algol pour l'Étoile Noire, la Pléiade perdue pour l'Oubliée)** :
  - **Étoile de Feu (attaquant)** : flamboyante et impatiente ; admirée de tous. Don : bonus d'XP sur les séances d'explosivité.
  - **Étoile de Terre (défenseur)** : immuable et patiente ; respectée mais un peu oubliée. Don : XP doublée les jours de repos.
  - **Étoile d'Eau (contreur)** : fluide, elle épouse la force adverse et la détourne ; sous-estimée. Don : micro-progressions plus fréquentes en jambes et déplacements.
  - **Étoile Noire (perturbateur)** : trompeuse, elle retourne tout ; détestée mais redoutée. Don (validé) : le Défi d'ombre, une quête surprise par semaine à un moment imprévisible, avec un bonus d'XP ; en petit bonus d'ambiance, Gwen glisse un peu plus de phrases cachées.
  - **Relations** : Feu et Terre rivaux de toujours ; l'Eau déborde le Feu ; toutes méprisent l'Étoile Noire en la craignant.
  - **L'Oubliée** : sans élément, jamais visible dans le ciel ; elle ne bénit que les jeux qui ne rentrent dans aucune case (classes cachées).
- **Règle de secret (décision du créateur)** : tout ce qui touche à la Pléiade perdue, aux classes cachées et aux fils secrets du lore est laissé entièrement à l'IA, et le créateur ne veut rien en savoir. Ce contenu ne doit jamais être écrit dans ce document, ni dans le code lisible, ni montré pendant le développement : l'appli génère elle-même sa « bible » cachée le moment venu (étape 8) et la stocke chiffrée dans la base de données, illisible même en fouillant le téléphone ou la sauvegarde Drive. Elle est générée à partir du profil réel du joueur (réponses aux situations, Bilans de Gwen, évolution du jeu), et non écrite à l'avance. Le développement ne construit que le mécanisme, jamais le contenu. Ces parties ne sont ni testables ni validées par le créateur : Claude Code s'en charge seul, les valide par des tests automatiques sur des profils fictifs, sans jamais afficher de contenu secret dans ses messages, et passe à la suite sans demander de validation. Le créateur veut beaucoup de secrets : leur nombre et leur nature sont laissés libres à l'IA et ne sont documentés nulle part. Seules limites : un secret ne punit jamais, ne met jamais de pression, et ne pousse jamais à un entraînement dangereux.
- **Prologue (validé)** : le personnage regarde les entraînements du club depuis les gradins, sans oser descendre, comme le créateur avant d'oser pousser la porte du club. Gwen le remarque et vient le chercher. Le voyant prometteur, elle l'emmène ensuite au refuge au bord de l'eau, son lieu à elle, pour qu'il pousse son entraînement plus loin.
- **Pourquoi Gwen a arrêté la compétition (validé)** : personne ne le sait vraiment. Au club, tout le monde suppose une blessure au genou, et c'est devenu une blague récurrente (clin d'œil à un célèbre mème de jeu vidéo, par allusion et jamais par citation). Gwen en rit elle-même avec son humour noir, sans jamais confirmer. La vraie raison relève des secrets et n'est écrite nulle part.
- **Gwen la mytho (validé, ressort comique)** : de temps en temps, Gwen raconte des versions complètement fausses et contradictoires de son passé (son genou blessé lors d'expéditions improbables, des exploits inventés), qui étoffent sa légende et son mystère. Ces mensonges se mélangent aux vrais indices cachés : le joueur attentif doit démêler le vrai du faux. Règles : elle ne ment que sur sa propre légende, jamais sur l'entraînement, les chiffres ou la santé du joueur ; les histoires restent dans l'exagération absurde plutôt que de s'appuyer sur des drames réels. Rumeur récurrente au club : elle aurait fait l'armée (discipline, rigueur, regard qui ne lâche rien) ; elle laisse planer le doute, et la vérité relève des secrets. Principe du créateur : Gwen est rendue attachante par son humour et sa personnalité, jamais en la sexualisant.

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
- **Mise à jour (validé) : Gwen, coach perso sans entraîneur au club.** Manu n'a pas d'entraîneur au club. Sans transformer l'appli en coach technique complet, Gwen donne des **axes de travail technique en fonction de l'état physique** (ex. : Rester bas progresse, travaille ton revers bas au picot), et fixe avec le joueur des **objectifs sur une phase, deux phases, une saison ou un an**, comme Manu le fait avec Claude. Ces objectifs nourrissent les quêtes de chapitre. Les séances robot planifiées ne font pas partie de la première version. Limite honnête : l'appli ne voit pas jouer et ne corrige pas le geste.
- **Robot : Pongbot Nova S Pro**, piloté en Bluetooth par une appli. Le protocole n'est pas documenté officiellement, mais des utilisateurs l'ont analysé et ont créé des applis web libres qui pilotent le robot sans l'appli officielle ([fil de discussion TableTennisDaily](https://www.tabletennisdaily.com/forum/goto/post?id=545953)). Un exercice y est une séquence de balles avec, pour chacune, la vitesse des deux roues, la hauteur, le point de chute et la fréquence. Piste pour plus tard, en bonus : Spin Up enverrait directement au robot les exercices de la séance. Risque : un protocole non officiel peut changer avec une mise à jour du robot.

**Fixer les objectifs avec Gwen (validé)** : une discussion courte et guidée, en début de phase (quelques fois par an, donc coût IA négligeable).

1. Gwen ouvre avec 2 ou 3 propositions, d'après le dernier Bilan, la phase qui arrive et ce que le joueur lui a déjà dit.
2. Le joueur choisit, ou répond avec ses mots.
3. Gwen transforme ça en objectif mesurable, le joueur valide, et l'objectif devient une quête de chapitre.

Chaque objectif a un volet physique (qualités, constellations) et un volet technique (axe de travail à la table), à l'échelle d'une phase, d'une saison ou de deux ans. Exemple pour Manu en décembre : coupure de Noël (ne pas rouiller, roder la nouvelle plaque au robot) ; phase 2 (ne plus commencer ses sets en retard : activation d'avant-match, ne plus s'arrêter après le coup de picot) ; saison ou deux ans (1000 points, Toucher et rotation de raquette).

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

**Sauvegarde (décidé)** : sauvegarde automatique vers le Google Drive du joueur, dans un dossier réservé à l'appli, après chaque Fit Test et au moins une fois par semaine. Restauration possible sur un nouveau téléphone. Le code source, lui, est versionné avec git et hébergé sur un dépôt GitHub au nom du créateur (à garder privé, sans aucune clé d'API ni secret).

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
- Les exercices ne sont pas assez bien expliqués.

Conséquence pour la V2 : la boucle de jeu ne doit pas reposer sur la streak seule, et tricher ne doit rien rapporter.

## Idées en vrac (plus tard)

Les bonnes idées qui ne sont pas prioritaires pour la V2 sont rangées ici, pour ne rien perdre sans alourdir le projet. Chaque nouvelle idée passe trois questions : est-ce qu'elle fait s'entraîner (ou revenir dans l'appli) ? est-ce qu'elle colle à l'univers et aux règles de Gwen ? est-ce qu'elle vaut son coût en développement ? Une idée qui coince n'est pas jetée : elle attend ici.

- Dialogues avec Gwen en buste (les images existent déjà).
- Version finale de Gwen plus travaillée (prompt détaillé à faire le moment venu).
- Version distribuable : questionnaire à l'inscription pour ajuster le caractère de Gwen, protection contre la décompilation.
- Fond animé du refuge.

Autre idée en attente : le téléphone posé au sol, caméra vers le joueur, pour compter les mouvements et vérifier la posture (reconnaissance de posture d'Android, sans internet).

Autre idée en attente : un travail mental et de visualisation (hors prépa physique).

## Questions ouvertes et prochaines étapes

- [ ] Fixer les gains d'XP et la courbe de niveaux
- [ ] Fit Test pongiste : exercices validés le 8 déc. 2026
- [ ] Fixer les paliers des caractéristiques (coût des points)
- [ ] Détailler la quête d'éveil (les questions sur le style de jeu sont validées)
- [ ] Fixer les règles des classes cachées (nombre, moment d'apparition)
- [ ] Définir les quêtes des phases championnat, intersaison et reprise
- [ ] Construire l'univers propre de l'appli (vocabulaire, Système, ambiance)
- [ ] Définir l'architecture technique
- [ ] Facultatif : préparer un programme de stage de Noël pour tester sur la V1
- [ ] Générer l'avatar du joueur à partir de sa photo (style anime de Gwen, en pied) et dessiner les quatre emblèmes de voie

## Journal des mises à jour

| Date | Changement |
| --- | --- |
| 7 déc. 2026 | Premier APK installé sur le téléphone : écran d'accueil avec Gwen en pied (étape 1 presque terminée). Kit de démarrage Claude Code préparé (CLAUDE.md, cinq agents, export du cahier des charges, premier message) |
| 7 déc. 2026 | Architecture, IA, sauvegarde, étapes de développement et méthode à agents ; Gwen présente dès l'étape 1 |
| 7 déc. 2026 | Phases de la saison (championnat, intersaison, reprise), robot Pongbot |
| 7 déc. 2026 | Univers : voix de coach, Gwen (inspirée d'Erza, personnage du créateur), style anime |
| 7 déc. 2026 | Fit Test pongiste mensuel, séance type, lien avec la vraie vie, suppression de la monnaie rare |
| 7 déc. 2026 | Nettoyage complet du document ; boucle de jeu consolidée |
| 7 déc. 2026 | Spin Up devient un jeu mobile RPG ; caractéristiques à la Dofus ; constellation ; 4 voies, éveil et classes cachées |
| 7 déc. 2026 | L'appli est d'abord conçue pour son créateur ; plus aucune échéance |
| 7 déc. 2026 | Création du document |
| 26 nov. 2026 | Discussion fondatrice : pivot vers la prépa physique pongiste, choix du thème ping et du nom |
