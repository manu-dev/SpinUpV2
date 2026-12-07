// src/theme/miseEnPage.ts : réglages de mise en page partagés entre écrans.
// Pourquoi ici et pas dans l'écran ? La charte (règle 5 de CLAUDE.md) veut que les tailles
// soient définies une seule fois dans src/theme/ : si Gwen est réutilisée ailleurs, on
// retouche un seul endroit.

/**
 * Largeur de Gwen en pied sur l'Accueil, en part de la largeur de l'écran. Sa hauteur suit
 * ses proportions (400 x 1024). 55 % (demandé par Manu après essai de 45 %, jugé trop petit)
 * la met en avant tout en laissant à l'autre colonne la place du titre et du bouton ; en pied
 * elle occupe alors environ 1,4 fois la largeur de l'écran en hauteur, ce qui tient encore
 * sur un téléphone en portrait. Au-delà, le titre risque de passer sur deux lignes.
 */
export const LARGEUR_GWEN_ACCUEIL = '55%' as const;
