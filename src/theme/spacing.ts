// src/theme/spacing.ts : échelle des espacements et des arrondis de Spin Up V2.
// Tous les marges, retraits et arrondis des écrans viennent d'ici (règle 5 de CLAUDE.md),
// pour que l'interface garde le même rythme partout.

/**
 * Échelle des espacements, en points (unité de React Native, indépendante de la
 * densité de l'écran). Base 4 : chaque cran est un multiple de 4 (sauf le plus fin),
 * une convention courante qui donne des alignements réguliers sur Android.
 * On ne met pas d'échelle trop longue : moins de choix = interface plus cohérente.
 */
export const spacing = {
  /** 2 : écart minuscule (entre une icône et son trait lumineux). */
  xxs: 2,
  /** 4 : écart très serré (entre deux lignes d'une même étiquette). */
  xs: 4,
  /** 8 : écart serré (entre éléments d'un même groupe). */
  sm: 8,
  /** 12 : écart intermédiaire (retrait intérieur des petites étiquettes). */
  md: 12,
  /** 16 : écart standard (retrait intérieur des panneaux, marges d'écran). */
  lg: 16,
  /** 24 : séparation entre deux blocs d'un écran. */
  xl: 24,
  /** 32 : grande respiration (au-dessus d'un titre). */
  xxl: 32,
  /** 48 : très grand espace (zone du titre principal). */
  xxxl: 48,
} as const;

/**
 * Rayons d'arrondi des coins. La maquette montre des panneaux aux coins
 * presque nets ou coupés en biseau (style holographique) : les arrondis restent
 * donc petits. « pilule » est réservé aux barres de progression (XP).
 */
export const radius = {
  /** 0 : coin net. */
  aucun: 0,
  /** 2 : à peine adouci (étiquettes, badges). */
  sm: 2,
  /** 6 : panneaux et bulles de dialogue. */
  md: 6,
  /** 8 : grands boutons, qui restent anguleux comme les boutons biseautés de la maquette. */
  lg: 8,
  /** Valeur volontairement énorme : donne des extrémités entièrement rondes (barres d'XP). */
  pilule: 999,
} as const;

/** Types des échelles, pour typer des props qui reçoivent une valeur du thème. */
export type Spacing = typeof spacing;
export type Radius = typeof radius;
