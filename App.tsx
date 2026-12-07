// App.tsx : composant racine de Spin Up V2.
// C'est le premier écran affiché au lancement de l'appli. Pour l'instant c'est
// un écran provisoire : le titre « Spin Up » centré sur le fond de nuit du thème.
// Toutes les couleurs et tailles viennent de src/theme/ (règle 5 de CLAUDE.md) :
// aucune valeur n'est écrite ici. La navigation et l'accueil avec Gwen viendront
// dans les tâches suivantes.

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, lineHeight } from './src/theme';

/**
 * Composant racine affiché au lancement.
 * Reçoit : rien (aucune propriété).
 * Renvoie : un écran provisoire avec « Spin Up » centré sur le fond de nuit,
 * et la barre d'état en clair (icônes blanches) pour rester lisible sur fond sombre.
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Spin Up</Text>
      {/* « light » : l'appli est toujours en thème sombre (réponse de Manu à Q8). */}
      <StatusBar style="light" />
    </View>
  );
}

// Styles de l'écran provisoire : fond de nuit plein écran, titre centré en texte principal.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.fond.nuit,
  },
  titre: {
    color: colors.texte.principal,
    fontSize: fontSize.titre,
    lineHeight: lineHeight.titre,
  },
});
