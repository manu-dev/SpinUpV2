# Sprites de Gwen

19 images en pied, détourées (fond transparent), toutes au même format (400 x 1024 px), avec les pieds sur la même ligne de sol.
Le dossier `buste/` contient les mêmes images recadrées en buste (400 x 420 px), pour les dialogues.

Nom des fichiers : `gwen_<expression>_<variante>.png`

| Expression | Usage dans le jeu |
| --- | --- |
| neutre | Accueil, quotidien |
| fiere | Record, niveau, Fit Test réussi |
| moqueuse | Vannes, humour noir |
| serieuse | Consignes de séance, avertissements |
| tendre | Moments difficiles (chaleur, jamais de pitié) |
| surprise | Quand le joueur dépasse les attentes |
| surprise-joie | Bonus : surprise joyeuse (une seule image, « normal ») |

| Variante | Usage |
| --- | --- |
| normal | Image de base |
| clin | Yeux fermés, pour le clignement (environ 120 ms, à intervalles aléatoires de 3 à 6 s). Pour « surprise », c'est volontairement la même image que « normal » : elle ne cligne pas. |
| parle | Bouche ouverte, à alterner avec « normal » pendant une réplique (environ 140 ms) |

Dans chaque expression, les variantes « clin » et « parle » ont exactement le même corps que « normal » : seule la tête change. On peut donc alterner les images sans que le personnage tremble.

**Effet miroir** : selon le côté de l'écran où Gwen est placée, la retourner horizontalement en code (par exemple `transform: [{ scaleX: -1 }]`), sans créer de nouvelles images.

Étape 1 : seules les images « normal » sont utilisées (images fixes).
Étape 4 : les variantes « clin » et « parle » servent à l'animation.

## notifs/ — relance de Gwen en escalade
Bustes carrés détourés (fond transparent), utilisés pour les notifications de relance :
- `gwen_notif_1_rappel.png` : sourire faussement gentil, elle tapote sa montre (1re notif)
- `gwen_notif_2_megaphone.png` : elle hurle au mégaphone (2e notif)
- `gwen_notif_3_rage.png` : colère comique, mégaphone écrasé, aura de flammes (3e notif)
`planche_source.png` est la planche d'origine sur fond fuchsia.
Règles : 3 notifs/jour max, jamais pendant les heures de sommeil, les jours de repos, en juillet ou en cas de blessure déclarée.
