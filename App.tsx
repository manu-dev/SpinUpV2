// App.tsx : composant racine de Spin Up V2.
// C'est le premier écran affiché au lancement de l'appli. Pour l'instant il
// reste l'écran vierge du modèle Expo (tâche 2) ; la navigation et l'accueil
// avec Gwen viendront dans les tâches suivantes.

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
