// src/theme/navigation.ts : habillage de la navigation (expo-router) aux couleurs de la charte.
// Sans ce fichier, la navigation utiliserait son thème clair par défaut : bandeau d'en-tête
// blanc et fond blanc entre deux écrans, en rupture totale avec le refuge de nuit.
// Tout est construit à partir de colors.ts et typography.ts : aucune valeur nouvelle ici,
// seulement la traduction de la charte dans le format attendu par la navigation.

import { DarkTheme, type NativeStackNavigationOptions, type Theme } from 'expo-router';
import { colors } from './colors';
import { fontFamily, fontSize } from './typography';

/**
 * Thème de navigation sombre de Spin Up (passé au ThemeProvider de app/_layout.tsx).
 * On part de DarkTheme pour hériter des réglages que la charte ne précise pas, puis on
 * remplace chaque couleur et chaque police par celles du thème.
 * `fontWeight: 'normal'` partout : avec une police chargée, la graisse est portée par la
 * famille elle-même ; une autre graisse ferait retomber Android sur la police du système.
 */
export const themeNavigation: Theme = {
  ...DarkTheme,
  dark: true,
  colors: {
    // Couleur d'action (bouton retour, éléments actifs) : le cyan holographique.
    primary: colors.holo.vif,
    // Fond des écrans et des transitions : la nuit, pour qu'aucun éclair blanc n'apparaisse.
    background: colors.fond.nuit,
    // Fond de l'en-tête : la même nuit, pour que l'en-tête se fonde dans l'écran.
    card: colors.fond.nuit,
    text: colors.texte.principal,
    border: colors.bordure.discrete,
    // Pastilles de notification : l'accent chaud, réservé aux moments rares.
    notification: colors.accent.chaud,
  },
  fonts: {
    regular: { fontFamily: fontFamily.texte, fontWeight: 'normal' },
    medium: { fontFamily: fontFamily.texteFort, fontWeight: 'normal' },
    bold: { fontFamily: fontFamily.sousTitre, fontWeight: 'normal' },
    heavy: { fontFamily: fontFamily.titre, fontWeight: 'normal' },
  },
};

/**
 * Options communes à tous les écrans de la pile de navigation (`screenOptions` du Stack).
 * En-tête sur fond de nuit, sans ombre (l'ombre grise ferait une ligne sale sur le fond
 * sombre), titre en Rajdhani demi-gras à 20 (jamais en dessous, voir typography.ts),
 * flèche de retour en cyan holographique.
 */
export const optionsEcrans: NativeStackNavigationOptions = {
  headerStyle: { backgroundColor: colors.fond.nuit },
  headerShadowVisible: false,
  headerTintColor: colors.holo.vif,
  headerTitleStyle: { fontFamily: fontFamily.sousTitre, fontSize: fontSize.lg },
  contentStyle: { backgroundColor: colors.fond.nuit },
};
