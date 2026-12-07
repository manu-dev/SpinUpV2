// src/theme/index.ts : point d'entrée de la charte visuelle de Spin Up V2.
// Couleurs, tailles de texte, espacements et arrondis sont définis UNE SEULE fois
// dans ce dossier ; les écrans importent tout depuis ici (`import { colors } from
// './src/theme'`) et n'écrivent jamais une couleur ou une taille à la main
// (règle 5 de CLAUDE.md). Les polices sont déclarées dans typography.ts (tâche 6),
// l'habillage de la navigation dans navigation.ts (tâche 7).

export { colors, type Colors } from './colors';
export { spacing, radius, type Spacing, type Radius } from './spacing';
export {
  fontSize,
  lineHeight,
  fontFamily,
  fichiersPolices,
  type FontSizeKey,
  type FontFamilyKey,
  type NomPolice,
} from './typography';
export { themeNavigation, optionsEcrans } from './navigation';
export { LARGEUR_GWEN_ACCUEIL } from './miseEnPage';
export { rapportContraste, luminance, hexVersRvb } from './contraste';
