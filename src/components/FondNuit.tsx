// src/components/FondNuit.tsx : fond de nuit plein écran, commun aux écrans de l'appli.
// Décision de Manu (Q3) : un bleu nuit UNI, tiré de la palette du thème, sans dégradé
// (donc pas de dépendance en plus). Le composant existe pour que tous les écrans partagent
// le même fond et qu'un futur dégradé ne demande de retoucher qu'un seul fichier.

import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

/** Paramètres de FondNuit. */
export type FondNuitProps = {
  /** Contenu de l'écran, posé par-dessus le fond. */
  children?: ReactNode;
};

/**
 * Affiche un fond bleu nuit qui remplit tout l'écran, derrière ses enfants.
 * Reçoit : le contenu de l'écran. Renvoie : une vue plein écran sur colors.fond.nuit.
 * Aucun hook, pour pouvoir l'appeler comme une simple fonction dans les tests.
 */
export function FondNuit({ children }: FondNuitProps) {
  return <View style={styles.fond}>{children}</View>;
}

// Le fond couvre aussi les zones des encoches : c'est le contenu qui s'écarte (zones sûres).
const styles = StyleSheet.create({
  fond: {
    flex: 1,
    backgroundColor: colors.fond.nuit,
  },
});
