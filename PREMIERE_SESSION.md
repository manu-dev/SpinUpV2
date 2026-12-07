# Démarrer Spin Up V2 avec Claude Code

## 1. Installer le kit

1. Crée un nouveau dossier, par exemple `D:\SpinUpV2`, **séparé** du dossier de la V1 (`D:\PingCoach`), auquel on ne touche pas.
2. Dézippe le kit dedans : tu dois voir `CLAUDE.md`, `CHANGELOG.md`, et les dossiers `.claude`, `docs` et `assets` directement à la racine.
3. Ouvre un terminal dans ce dossier et lance `claude`.

## 2. Message de la première session

Copie-colle ce message tel quel :

```
Bonjour. Lis CLAUDE.md pour comprendre le projet.

Pour cette première session, on ne code rien. Utilise l'agent architecte pour découper l'étape 1 (Fondations) en petites tâches dans docs/taches.md.

Avant de découper, explique-moi en français :
1. ce que je dois installer sur mon PC Windows pour développer avec Expo (versions conseillées) ;
2. la façon la plus simple de produire un APK pour l'installer sur mon téléphone Android (compilation dans le cloud avec un compte Expo, ou compilation locale), avec les avantages et inconvénients de chacune.

Le projet doit vivre dans ce dossier uniquement : ne touche jamais au dossier de la V1 (D:\PingCoach). Le projet Expo sera initialisé à la racine de ce dossier en gardant les fichiers du kit, et versionné avec git.

Je veux pouvoir installer un premier APK sur mon téléphone dès la fin de l'étape 1, avec Gwen en image fixe sur l'écran d'accueil (les sprites sont dans assets/gwen/).
```

## 3. Les sessions suivantes

Une tâche par session. Ferme Claude Code (ou lance `/clear`) entre deux tâches, puis envoie :

```
Réalise la tâche N de docs/taches.md.
Déroulé : agent developpeur, puis agent testeur, puis agent relecteur, puis agent gardien-charte si la tâche touche l'interface ou les textes de Gwen.
Fais-moi un résumé en français à la fin, avec ce que je dois vérifier sur mon téléphone.
```

(remplace N par le numéro de la tâche)

## 4. Au début de chaque nouvelle étape

```
L'étape N est terminée et validée sur mon téléphone. Utilise l'agent architecte pour découper l'étape N+1 dans docs/taches.md. Ne code rien.
```

## À savoir

- Le cahier des charges de référence est `docs/cahier-des-charges.md`. Si tu le modifies dans le document en ligne, remplace ce fichier par un nouvel export.
- Les images définitives de Gwen (planche d'expressions) seront ajoutées plus tard dans `assets/`.
