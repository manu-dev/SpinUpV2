// App.tsx : composant racine de Spin Up V2.
// Il charge d'abord les polices du thème (Rajdhani, Inter) en gardant l'écran de
// lancement affiché, puis montre l'écran provisoire : le titre « Spin Up » centré
// sur le fond de nuit. Pourquoi attendre ? Sans cela, le texte apparaîtrait une
// fraction de seconde dans la police du système avant de « sauter » vers la bonne
// police (critère de la tâche 6 : aucun clignotement au démarrage).
// Toutes les couleurs, tailles et polices viennent de src/theme/ (règle 5 de CLAUDE.md).
// La navigation et l'accueil avec Gwen viendront dans les tâches suivantes.

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fichiersPolices, fontFamily, fontSize, lineHeight } from './src/theme';

// Appelé au chargement du module, donc avant le premier rendu : l'écran de lancement
// ne doit pas se fermer tout seul tant que les polices ne sont pas prêtes.
// Le `.catch` évite une erreur non gérée si l'écran de lancement est déjà fermé
// (rechargement à chaud pendant le développement) : ce n'est pas grave, on ignore.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * Composant racine affiché au lancement.
 * Reçoit : rien (aucune propriété).
 * Renvoie : rien tant que les polices chargent (l'écran de lancement reste visible),
 * puis l'écran provisoire.
 * Si le chargement des polices échoue, on affiche quand même l'écran avec la police
 * du système : mieux vaut une police de secours qu'une appli bloquée au démarrage.
 */
export default function App() {
  const [policesChargees, erreurPolices] = useFonts(fichiersPolices);
  const pret = policesChargees || erreurPolices !== null;

  // Dès que l'écran peut s'afficher, on ferme l'écran de lancement.
  useEffect(() => {
    if (pret) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [pret]);

  if (!pret) {
    return null;
  }
  return <EcranProvisoire />;
}

/**
 * Écran provisoire, séparé d'App pour pouvoir être testé sans charger de polices.
 * Reçoit : rien (aucune propriété).
 * Renvoie : « Spin Up » centré sur le fond de nuit, dans la police des titres,
 * et la barre d'état en clair (icônes blanches) pour rester lisible sur fond sombre.
 */
export function EcranProvisoire() {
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
    fontFamily: fontFamily.titre,
    fontSize: fontSize.titre,
    lineHeight: lineHeight.titre,
  },
});
