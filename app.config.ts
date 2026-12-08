// app.config.ts : identité et réglages de l'appli (nom, identifiant Android, version,
// icônes, écran de lancement, orientation, thème). Remplace l'ancien app.json (tâche 12).
//
// Pourquoi un fichier TypeScript plutôt qu'app.json ? Le JSON ne peut ni porter de
// commentaires ni importer la charte : la couleur du fond de l'icône et de l'écran de
// lancement y aurait été recopiée à la main. Ici elle vient de src/theme/colors.ts,
// définie une seule fois (règle 5 de CLAUDE.md).
//
// Les images de assets/app/ sont fabriquées par scripts/generer-icones-appli.py.

import { readFileSync } from 'fs';
import { join } from 'path';

import type { ExpoConfig } from 'expo/config';

/**
 * Lit un code couleur dans src/theme/colors.ts.
 *
 * Pourquoi lire le fichier au lieu de l'importer ? Expo charge cette configuration
 * hors de l'appli et ne sait pas importer un autre fichier TypeScript sans ajouter
 * une dépendance (tsx). Lire le texte garde la charte comme seule source, et un test
 * (src/__tests__/configAppli.test.ts) vérifie que la valeur lue est bien celle du thème.
 *
 * Reçoit : le nom de la clé dans la palette (par exemple « nuit »).
 * Renvoie : le code hexadécimal (« #071226 »). Lève une erreur si la clé a disparu :
 * mieux vaut une configuration qui refuse de se charger qu'un écran de lancement blanc.
 */
export function lireCouleurCharte(cle: string): string {
  const texte = readFileSync(join(__dirname, 'src', 'theme', 'colors.ts'), 'utf8');
  const trouve = new RegExp(`\\b${cle}:\\s*'(#[0-9A-Fa-f]{6})'`).exec(texte);
  if (!trouve) {
    throw new Error(`Couleur « ${cle} » introuvable dans src/theme/colors.ts`);
  }
  return trouve[1];
}

/** Bleu nuit du thème (colors.fond.nuit) : fond de l'icône adaptative et du lancement. */
const NUIT = lireCouleurCharte('nuit');

/**
 * Identifiant Android choisi par Manu (réponse à Q5, docs/taches.md).
 * DÉFINITIF : le changer crée une autre appli aux yeux d'Android, qui ne pourrait
 * pas mettre à jour celle-ci, et les données enregistrées sur le téléphone seraient perdues.
 * Exporté pour qu'un test vérifie qu'il ne bouge jamais.
 */
export const IDENTIFIANT_ANDROID = 'com.manu.spinup';

/**
 * Configuration lue par Expo (Expo Go, EAS Build, expo-constants dans « À propos »).
 * Ne reçoit rien ; renvoie l'objet de configuration Expo.
 */
const config: ExpoConfig = {
  // Nom affiché sous l'icône du téléphone, en un mot (réponse de Manu à Q6).
  name: 'SpinUp',
  // Nom technique du projet chez Expo : doit rester celui du projet @mionyxx/spinup
  // créé par `eas init` (tâche 14), sinon EAS refuse de compiler.
  slug: 'spinup',
  // Compte Expo propriétaire du projet : le compte personnel de Manu, pas son équipe
  // (mionyxxs-team). Le préciser évite qu'EAS hésite entre les deux comptes.
  owner: 'mionyxx',
  scheme: 'spinup',
  // Première version jouable : 0.1.0 ; la 1.0.0 sera la bascule depuis la V1.
  version: '0.1.0',
  // Portrait uniquement (réponse de Manu à Q8) : l'appli se tient d'une main entre deux exercices.
  orientation: 'portrait',
  icon: './assets/app/icon.png',
  // Thème sombre permanent (Q8) : barres du système et composants natifs restent
  // sombres même si le téléphone est en mode clair, cohérent avec le refuge de nuit.
  userInterfaceStyle: 'dark',
  ios: {
    // L'appli ne vise qu'un téléphone Android ; bloc gardé minimal, sans tablette.
    supportsTablet: false,
  },
  android: {
    package: IDENTIFIANT_ANDROID,
    // Numéro interne de version pour Android : chaque nouvel APK installé par-dessus
    // l'ancien devra avoir un numéro plus grand. Commence à 1.
    versionCode: 1,
    adaptiveIcon: {
      foregroundImage: './assets/app/adaptive-icon.png',
      backgroundColor: NUIT,
    },
    predictiveBackGestureEnabled: false,
  },
  plugins: [
    'expo-font',
    [
      'expo-splash-screen',
      {
        // Écran de lancement aux couleurs du thème : nuit unie, médaillon de Gwen au centre.
        image: './assets/app/splash.png',
        imageWidth: 200,
        resizeMode: 'contain',
        backgroundColor: NUIT,
      },
    ],
    'expo-asset',
    'expo-router',
    'expo-sqlite',
  ],
  extra: {
    eas: {
      // Identifiant du projet EAS donné par `eas init` (tâche 14). Ce n'est pas un secret :
      // il dit seulement à EAS Build à quel projet rattacher les compilations.
      // `eas init` ne peut pas l'écrire lui-même dans un app.config.ts, d'où l'ajout à la main.
      projectId: '26318585-d2f5-421e-aa88-d69af82284d5',
    },
  },
};

export default config;
