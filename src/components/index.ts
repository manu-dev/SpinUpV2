// src/components/index.ts : point d'entrée du dossier « components ».
// Ce dossier rassemblera les composants visuels réutilisables de l'appli
// (bouton holographique, affichage de Gwen…), pour ne jamais les recopier
// d'un écran à l'autre. Ils utiliseront uniquement les valeurs de src/theme/.

export { FondNuit, type FondNuitProps } from './FondNuit';
export { BoutonHolo, type BoutonHoloProps } from './BoutonHolo';
export {
  GwenSprite,
  COTE_GWEN_PAR_DEFAUT,
  REGARD_NATUREL,
  sensRangeeAvecGwen,
  type GwenSpriteProps,
  type CoteGwen,
} from './gwen/GwenSprite';
export { EXPRESSIONS, type ExpressionGwen, type CadrageGwen } from './gwen/sprites';
