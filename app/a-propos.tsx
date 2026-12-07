// app/a-propos.tsx : écran « À propos » (nom et version de l'appli).
// Choisi par Manu (Q4) comme unique deuxième écran de l'étape 1 : il prouve que la
// navigation marche sans créer d'onglets vides. L'état de la base de données s'y
// ajoutera à la tâche 9. Le retour vers l'Accueil est géré par l'en-tête (flèche) et
// par le bouton retour d'Android, sans code ici.

import Constants from 'expo-constants';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontFamily, fontSize, lineHeight, spacing } from '../src/theme';

/**
 * Lit le nom et la version de l'appli dans sa configuration (app.json).
 * Pourquoi app.json plutôt qu'une valeur écrite ici ? La version y est déjà déclarée pour
 * l'APK (tâche 12) : la lire évite d'avoir deux numéros qui finiraient par diverger.
 * Reçoit : rien.
 * Renvoie : `{ nom, version }` ; « inconnue » si la configuration n'est pas lisible
 * (cas qui ne devrait pas arriver, mais l'écran ne doit jamais planter pour ça).
 */
export function lireInfosAppli(): { nom: string; version: string } {
  const config = Constants.expoConfig;
  return {
    nom: config?.name ?? 'Spin Up',
    version: config?.version ?? 'inconnue',
  };
}

/**
 * Écran À propos.
 * Reçoit : rien (expo-router l'affiche pour l'adresse « /a-propos »).
 * Renvoie : le nom de l'appli et sa version, sur le fond de nuit.
 */
export default function EcranAPropos() {
  const { nom, version } = lireInfosAppli();
  return (
    <View style={styles.container}>
      <Text style={styles.nom}>{nom}</Text>
      <Text style={styles.ligne}>Version {version}</Text>
    </View>
  );
}

// Contenu aligné en haut à gauche, comme une fiche : l'en-tête porte déjà le titre de l'écran.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.sm,
    backgroundColor: colors.fond.nuit,
  },
  nom: {
    color: colors.texte.principal,
    fontFamily: fontFamily.titre,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
  },
  ligne: {
    color: colors.texte.secondaire,
    fontFamily: fontFamily.texte,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
});
