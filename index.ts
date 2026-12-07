// index.ts : point d'entrée de l'application (déclaré dans "main" de package.json).
// Il enregistre le composant racine auprès d'Expo, qui s'occupe ensuite de le
// lancer aussi bien dans Expo Go que dans un APK.

import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
