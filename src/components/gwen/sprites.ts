// src/components/gwen/sprites.ts : table de correspondance entre une expression de Gwen,
// un cadrage (en pied ou en buste) et le fichier image correspondant.
// Pourquoi des `require` écrits un par un ? Le bundler de React Native lit les chemins
// d'images au moment de la compilation : un chemin construit par morceaux
// (`require('...' + nom)`) ne serait pas trouvé. Chaque image est donc nommée en dur.
// Étape 1 : seules les images « normal » sont référencées (images fixes, voir
// assets/gwen/LISEZMOI.md). Les variantes « clin » et « parle » serviront à l'étape 4.
// On ne duplique jamais une image : le côté de l'écran se règle par miroir, en code.

import type { ImageSourcePropType } from 'react-native';

/** Les expressions de Gwen disponibles (voir le tableau d'usage dans assets/gwen/LISEZMOI.md). */
export const EXPRESSIONS = [
  'neutre',
  'fiere',
  'moqueuse',
  'serieuse',
  'tendre',
  'surprise',
  'surprise-joie',
] as const;

/** Nom d'une expression de Gwen. */
export type ExpressionGwen = (typeof EXPRESSIONS)[number];

/** Cadrage : Gwen entière (400 x 1024) ou recadrée en buste pour les dialogues (400 x 420). */
export type CadrageGwen = 'pied' | 'buste';

/** Tout le jeu d'images : une image par expression et par cadrage. */
type TableSprites = Record<ExpressionGwen, Record<CadrageGwen, ImageSourcePropType>>;

/* eslint-disable @typescript-eslint/no-require-imports -- obligatoire pour le bundler (voir plus haut). */
const SPRITES: TableSprites = {
  neutre: {
    pied: require('../../../assets/gwen/gwen_neutre_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_neutre_normal.png'),
  },
  fiere: {
    pied: require('../../../assets/gwen/gwen_fiere_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_fiere_normal.png'),
  },
  moqueuse: {
    pied: require('../../../assets/gwen/gwen_moqueuse_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_moqueuse_normal.png'),
  },
  serieuse: {
    pied: require('../../../assets/gwen/gwen_serieuse_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_serieuse_normal.png'),
  },
  tendre: {
    pied: require('../../../assets/gwen/gwen_tendre_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_tendre_normal.png'),
  },
  surprise: {
    pied: require('../../../assets/gwen/gwen_surprise_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_surprise_normal.png'),
  },
  'surprise-joie': {
    pied: require('../../../assets/gwen/gwen_surprise-joie_normal.png'),
    buste: require('../../../assets/gwen/buste/gwen_surprise-joie_normal.png'),
  },
};
/* eslint-enable @typescript-eslint/no-require-imports */

/**
 * Donne l'image de Gwen pour une expression et un cadrage.
 * Reçoit : l'expression (ex. « neutre ») et le cadrage (« pied » ou « buste »).
 * Renvoie : la source d'image à passer au composant Image de React Native.
 */
export function imageGwen(expression: ExpressionGwen, cadrage: CadrageGwen): ImageSourcePropType {
  return SPRITES[expression][cadrage];
}
