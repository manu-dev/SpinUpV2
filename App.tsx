// App.tsx : composant racine de Spin Up V2.
// C'est le premier écran affiché au lancement de l'appli. Pour l'instant il
// reste l'écran vierge du modèle Expo (tâche 2) ; la navigation et l'accueil
// avec Gwen viendront dans les tâches suivantes.
// La couleur de fond écrite ici est celle du modèle Expo : elle est tolérée
// provisoirement et sera remplacée par les couleurs de src/theme/ (tâche 5).

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

/**
 * Composant racine affiché au lancement.
 * Reçoit : rien (aucune propriété).
 * Renvoie : l'écran vierge du modèle Expo, un texte centré et la barre d'état.
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

// Styles de l'écran provisoire : un conteneur plein écran qui centre son contenu.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
