// index.ts : point d'entrée de l'application (déclaré dans "main" de package.json).
// Il enregistre le composant racine auprès d'Expo, qui s'occupe ensuite de le
// lancer aussi bien dans Expo Go que dans un APK.

import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent enregistre App sous le nom 'main' (celui qu'attend Expo)
// et prépare l'environnement de la même façon dans Expo Go et dans l'APK :
// on passe par lui plutôt que par AppRegistry pour ne rien avoir à configurer.
registerRootComponent(App);
