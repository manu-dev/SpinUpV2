// App.tsx : composant racine de Spin Up V2.
// C'est le premier écran affiché au lancement de l'appli. Pour l'instant c'est
// un écran provisoire minimal : le mot « Spin Up » en texte brut, centré.
// Aucune couleur n'est écrite ici (règle 5 de CLAUDE.md) : le fond et le texte
// gardent leurs valeurs par défaut, la charte de src/theme/ s'appliquera à la
// tâche 5. La navigation et l'accueil avec Gwen viendront dans les tâches suivantes.

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

/**
 * Composant racine affiché au lancement.
 * Reçoit : rien (aucune propriété).
 * Renvoie : un écran provisoire avec « Spin Up » centré et la barre d'état.
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text>Spin Up</Text>
      <StatusBar style="auto" />
    </View>
  );
}

// Styles de l'écran provisoire : un conteneur plein écran qui centre son contenu.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
