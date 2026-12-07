// app/index.tsx : écran d'Accueil (première page affichée à l'ouverture de l'appli).
// Composition définitive de l'étape 1 (décisions de Manu, Q3) : fond bleu nuit uni, titre
// « Spin Up » et bouton « À propos » à gauche, Gwen en pied (expression neutre) à droite.
// Pas de phrase d'accueil de Gwen à cette étape.
// Toutes les couleurs, tailles et polices viennent de src/theme/ (règle 5 de CLAUDE.md).

import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import {
  BoutonHolo,
  COTE_GWEN_PAR_DEFAUT,
  FondNuit,
  GwenSprite,
  sensRangeeAvecGwen,
} from '../src/components';
import {
  colors,
  fontFamily,
  fontSize,
  lineHeight,
  spacing,
  LARGEUR_GWEN_ACCUEIL,
} from '../src/theme';

/**
 * Écran d'Accueil.
 * Reçoit : rien (expo-router l'affiche pour l'adresse « / »).
 * Renvoie : le fond de nuit, et par-dessus, en zone sûre, le titre et le bouton « À propos »
 * à gauche, Gwen en pied à droite.
 * Pourquoi SafeAreaView (un composant) et pas le hook useSafeAreaInsets ? Il garde l'écran
 * sans hook, donc testable en l'appelant comme une fonction ; il écarte le contenu de
 * l'encoche et de la barre de navigation Android.
 */
export default function EcranAccueil() {
  return (
    <FondNuit>
      <SafeAreaView style={styles.zoneSure}>
        <View style={styles.colonneTexte}>
          {/* accessibilityRole « header » : lu comme titre de page par le lecteur d'écran. */}
          <Text style={styles.titre} accessibilityRole="header">
            Spin Up
          </Text>
          {/* asChild : le lien transmet sa navigation au bouton au lieu d'ajouter un texte cliquable. */}
          <Link href="/a-propos" asChild>
            <BoutonHolo libelle="À propos" />
          </Link>
        </View>
        {/* Gwen est du côté COTE_GWEN_PAR_DEFAUT ; le sens de la rangée (zoneSure) place le texte
            de l'autre côté. Collée en bas (alignSelf) pour qu'elle se tienne debout au bord. */}
        <GwenSprite expression="neutre" cadrage="pied" style={styles.gwen} />
      </SafeAreaView>
    </FondNuit>
  );
}

// Deux colonnes : le texte (centré verticalement) et Gwen (en bas), dans le sens qui met
// Gwen du côté réglé par COTE_GWEN_PAR_DEFAUT.
const styles = StyleSheet.create({
  zoneSure: {
    flex: 1,
    flexDirection: sensRangeeAvecGwen(COTE_GWEN_PAR_DEFAUT),
    paddingHorizontal: spacing.lg,
  },
  colonneTexte: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: spacing.xxl,
  },
  gwen: {
    width: LARGEUR_GWEN_ACCUEIL,
    alignSelf: 'flex-end',
  },
  titre: {
    color: colors.texte.principal,
    fontFamily: fontFamily.titre,
    fontSize: fontSize.titre,
    lineHeight: lineHeight.titre,
  },
});
