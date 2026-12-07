// src/components/BoutonHolo.tsx : bouton de l'interface holographique, réutilisable partout.
// Contour cyan lumineux sur fond de panneau, coins à peine arrondis, comme les boutons de la
// maquette. Il est défini une seule fois ici pour que tous les boutons de l'appli se
// ressemblent, et il n'utilise que les valeurs de src/theme/ (règle 5 de CLAUDE.md).

import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import { colors, fontFamily, fontSize, lineHeight, radius, spacing } from '../theme';

/** Propriétés du bouton : celles d'un Pressable, plus le texte affiché. */
export type BoutonHoloProps = Omit<PressableProps, 'children' | 'style'> & {
  /** Texte du bouton (ex. « À propos »). */
  libelle: string;
};

/**
 * Bouton holographique.
 * Reçoit : `libelle` (texte affiché) et les propriétés habituelles d'un Pressable
 * (`onPress`, etc.), transmises telles quelles. Cela permet de l'envelopper dans un
 * `<Link asChild>` d'expo-router, qui lui injecte son propre `onPress`.
 * Renvoie : le bouton. Quand on appuie, le fond s'éclaire de la lueur cyan : un retour
 * visuel net, utile quand on touche l'écran avec des mains moites après l'effort.
 */
export function BoutonHolo({ libelle, ...props }: BoutonHoloProps) {
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={({ pressed }) => [styles.bouton, pressed && styles.boutonAppuye]}
    >
      <Text style={styles.libelle}>{libelle}</Text>
    </Pressable>
  );
}

// Zone tactile d'au moins 48 points de haut (recommandation Android) grâce aux retraits.
const styles = StyleSheet.create({
  bouton: {
    minHeight: spacing.xxxl,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.bordure.lumineuse,
    borderRadius: radius.lg,
    backgroundColor: colors.fond.panneau,
  },
  boutonAppuye: {
    backgroundColor: colors.holo.lueur,
  },
  libelle: {
    color: colors.holo.vif,
    fontFamily: fontFamily.sousTitre,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    textAlign: 'center',
  },
});
