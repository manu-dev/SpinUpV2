// app/index.tsx : écran d'Accueil (première page affichée à l'ouverture de l'appli).
// Provisoire : titre « Spin Up » et un bouton vers l'écran À propos, pour prouver que la
// navigation marche. Gwen et le fond de nuit en dégradé arrivent à la tâche 11.
// Toutes les couleurs, tailles et polices viennent de src/theme/ (règle 5 de CLAUDE.md).

import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { BoutonHolo } from '../src/components';
import { colors, fontFamily, fontSize, lineHeight, spacing } from '../src/theme';

/**
 * Écran d'Accueil.
 * Reçoit : rien (expo-router l'affiche pour l'adresse « / »).
 * Renvoie : le titre « Spin Up » centré sur le fond de nuit, et le bouton « À propos ».
 * Il n'utilise aucun hook, ce qui permet de le tester sans moteur de rendu.
 */
export default function EcranAccueil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Spin Up</Text>
      {/* asChild : le lien transmet sa navigation au bouton au lieu d'ajouter un texte cliquable. */}
      <Link href="/a-propos" asChild>
        <BoutonHolo libelle="À propos" />
      </Link>
    </View>
  );
}

// Fond de nuit plein écran, titre centré, bouton sous le titre avec une vraie respiration.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxl,
    backgroundColor: colors.fond.nuit,
  },
  titre: {
    color: colors.texte.principal,
    fontFamily: fontFamily.titre,
    fontSize: fontSize.titre,
    lineHeight: lineHeight.titre,
  },
});
