// Configuration de Jest (le lanceur de tests).
// Le preset « jest-expo » prépare l'environnement React Native/Expo.
// On cible uniquement les fichiers *.test.ts(x) du dossier src/ pour ne pas
// scanner node_modules ni les dossiers générés.
module.exports = {
  preset: 'jest-expo',
  testMatch: ['<rootDir>/src/**/*.test.ts', '<rootDir>/src/**/*.test.tsx'],
};
