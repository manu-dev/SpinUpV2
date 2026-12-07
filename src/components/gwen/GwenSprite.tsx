// src/components/gwen/GwenSprite.tsx : composant qui affiche Gwen en image fixe.
// Il reçoit l'expression, le cadrage (en pied ou buste) et le côté de l'écran où elle se
// tient, et il la retourne en miroir (scaleX: -1) si besoin pour qu'elle regarde vers le
// centre de l'écran, donc vers le texte. Aucune image n'est dupliquée.
// La logique (choix de l'image, miroir, proportions) est dans des fonctions pures, testables
// sans moteur de rendu ; le composant ne fait que les assembler.

import { Image, type ImageStyle, type StyleProp } from 'react-native';
import { imageGwen, type CadrageGwen, type ExpressionGwen } from './sprites';

/** Côté de l'écran où Gwen se tient. */
export type CoteGwen = 'gauche' | 'droite';

/**
 * RÉGLAGE 1 : vers quel côté Gwen regarde dans les images d'origine, sans miroir.
 * À CORRIGER ICI si, sur le téléphone, elle tourne le dos au texte : inverser cette valeur
 * ('gauche' <-> 'droite') suffit, tout le reste suit. (Vérifié par Manu sur son téléphone
 * le 2026-12-08 : dans les images d'origine, Gwen regarde vers la droite.)
 */
export const REGARD_NATUREL: CoteGwen = 'droite';

/**
 * RÉGLAGE 2 : côté de l'écran où Gwen se tient par défaut (Manu : à droite, provisoirement).
 * Un seul endroit à changer pour la déplacer sur toute l'appli.
 */
export const COTE_GWEN_PAR_DEFAUT: CoteGwen = 'droite';

/** Taille des images d'origine (largeur, hauteur) selon le cadrage, d'après le LISEZMOI. */
const TAILLES: Record<CadrageGwen, { largeur: number; hauteur: number }> = {
  pied: { largeur: 400, hauteur: 1024 },
  buste: { largeur: 400, hauteur: 420 },
};

/**
 * Calcule le rapport largeur / hauteur d'un cadrage.
 * Pourquoi ? Avec aspectRatio, l'image garde ses proportions quelle que soit la largeur
 * donnée : jamais déformée ni coupée.
 * Reçoit : le cadrage. Renvoie : 400/1024 pour « pied », 400/420 pour « buste ».
 */
export function ratioGwen(cadrage: CadrageGwen): number {
  const { largeur, hauteur } = TAILLES[cadrage];
  return largeur / hauteur;
}

/**
 * Dit s'il faut retourner l'image en miroir pour le côté demandé.
 * Règle : Gwen doit regarder vers le centre de l'écran. À droite elle doit regarder à
 * gauche ; à gauche, à droite. Si ce regard voulu diffère du regard naturel de l'image,
 * on retourne l'image.
 * Reçoit : le côté de l'écran où elle se tient. Renvoie : true s'il faut le miroir.
 */
export function fautMiroir(cote: CoteGwen): boolean {
  const regardVoulu: CoteGwen = cote === 'droite' ? 'gauche' : 'droite';
  return regardVoulu !== REGARD_NATUREL;
}

/**
 * Donne le sens d'une rangée « texte + Gwen » pour que Gwen soit du bon côté.
 * Pourquoi ? Le côté de Gwen doit rester un seul réglage (Manu, Q3b) : si on la passe à
 * gauche, la colonne de texte doit passer à droite d'elle-même, sinon Gwen regarderait le bord.
 * Reçoit : le côté de Gwen. Renvoie : 'row' (texte puis Gwen) si elle est à droite,
 * 'row-reverse' si elle est à gauche.
 */
export function sensRangeeAvecGwen(cote: CoteGwen): 'row' | 'row-reverse' {
  return cote === 'droite' ? 'row' : 'row-reverse';
}

/**
 * Construit le style de l'image de Gwen (proportions et miroir).
 * Reçoit : le cadrage et le côté. Renvoie : un style avec width 100 % (la largeur réelle est
 * décidée par l'écran qui l'utilise), aspectRatio du cadrage, et scaleX -1 si miroir.
 */
export function styleGwen(cadrage: CadrageGwen, cote: CoteGwen): ImageStyle {
  return {
    width: '100%',
    // height 'auto' est indispensable : pour une image chargée par require, React Native
    // impose sinon la hauteur réelle du fichier (1024 px en pied), ce qui annule aspectRatio
    // et rend Gwen immense (constaté sur le téléphone de Manu).
    height: 'auto',
    aspectRatio: ratioGwen(cadrage),
    // transform: [] (et non undefined) quand il n'y a pas de miroir, pour un style toujours complet.
    transform: fautMiroir(cote) ? [{ scaleX: -1 }] : [],
  };
}

/** Paramètres du composant GwenSprite. */
export type GwenSpriteProps = {
  /** Expression de Gwen (par défaut : neutre, l'expression du quotidien). */
  expression?: ExpressionGwen;
  /** « pied » (entière) ou « buste » (dialogues). Par défaut : en pied. */
  cadrage?: CadrageGwen;
  /** Côté de l'écran où elle se tient. Par défaut : COTE_GWEN_PAR_DEFAUT. */
  cote?: CoteGwen;
  /** Style du conteneur de l'image : l'écran y fixe la largeur (ex. width: 160). */
  style?: StyleProp<ImageStyle>;
};

/**
 * Affiche Gwen.
 * Reçoit : expression, cadrage, côté et style (tous facultatifs, voir GwenSpriteProps).
 * Renvoie : une image sans déformation (resizeMode « contain »), retournée en miroir si
 * son côté l'exige.
 * Pourquoi aucun hook ? Pour pouvoir l'appeler comme une simple fonction dans les tests.
 */
export function GwenSprite({
  expression = 'neutre',
  cadrage = 'pied',
  cote = COTE_GWEN_PAR_DEFAUT,
  style,
}: GwenSpriteProps) {
  return (
    <Image
      source={imageGwen(expression, cadrage)}
      // Pas de fond : les sprites sont détourés, le fond de nuit reste visible autour.
      style={[styleGwen(cadrage, cote), style]}
      resizeMode="contain"
      // Image décorative pour un lecteur d'écran : le texte de Gwen portera le sens.
      accessible={false}
    />
  );
}
