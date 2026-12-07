// src/theme/colors.ts : palette de couleurs de Spin Up V2, définie UNE SEULE fois.
// Les valeurs sont tirées de l'écran de gauche (« style anime ») de la maquette
// assets/references/maquette-styles.png, ouverte une seule fois à la tâche 5 avec
// l'accord de Manu (réponse à la question 1 de docs/taches.md).
// Lecture de la maquette : ciel de nuit bleu marine très sombre, panneaux
// holographiques bleu-vert translucides bordés d'un trait cyan lumineux, textes
// presque blancs, et une seule touche chaude (la lanterne) gardée pour les accents rares.
// Aucun écran ne doit écrire de couleur à la main : tout le monde importe d'ici
// (règle 5 de CLAUDE.md).

/**
 * Palette complète, rangée par usage plutôt que par teinte : un écran demande
 * « le fond » ou « le texte secondaire », jamais « le bleu n° 3 ». Ainsi, retoucher
 * la charte plus tard ne touche que ce fichier.
 * `as const` fige les valeurs pour que TypeScript connaisse chaque code exact.
 */
export const colors = {
  /** Fonds : le ciel de nuit du refuge, du plus sombre au plus clair. */
  fond: {
    // Fond principal des écrans : le bleu nuit du bas du ciel de la maquette.
    // Choisi très sombre pour que le cyan holographique ressorte sans éblouir.
    nuit: '#071226',
    // Haut du ciel, un cran plus clair : réservé à un éventuel dégradé ou fond
    // de panneau. Non utilisé à l'étape 1 : Manu a choisi un bleu nuit uni (Q3c).
    nuitClaire: '#0E2240',
    // Fond opaque des panneaux holographiques (bulles de Gwen, cartes).
    panneau: '#0A2A36',
    // Même panneau en translucide, pour laisser deviner le décor derrière,
    // comme la bulle de dialogue de la maquette.
    panneauTranslucide: 'rgba(10, 42, 54, 0.85)',
  },

  /** Lumière holographique bleu-vert : bordures, barres d'XP, boutons. */
  holo: {
    // Cyan vif des contours et de la barre d'XP : la couleur signature de l'interface.
    vif: '#3EF0E0',
    // Version atténuée pour les éléments inactifs ou secondaires : rester « discret »
    // comme le demande le cahier des charges, le vif n'est pas partout.
    doux: '#1FA9A0',
    // Halo autour des bordures lumineuses (ombre colorée, lueur).
    lueur: 'rgba(62, 240, 224, 0.35)',
  },

  /** Textes, du plus lisible au plus effacé. */
  texte: {
    // Texte principal : blanc légèrement bleuté, comme les textes de la maquette.
    principal: '#F2F7FA',
    // Texte secondaire (légendes, détails) : bleu-gris clair, encore lisible.
    secondaire: '#A7C3D1',
    // Texte atténué (indications facultatives) : à réserver aux tailles moyennes et plus.
    attenue: '#8AA5B8',
    // Texte posé sur un fond cyan vif (bouton plein) : le bleu nuit pour le contraste.
    surHolo: '#071226',
  },

  /** Bordures des panneaux et séparateurs. */
  bordure: {
    // Bordure lumineuse des panneaux holographiques.
    lumineuse: '#3EF0E0',
    // Séparateur discret entre deux zones d'un même panneau.
    discrete: 'rgba(62, 240, 224, 0.25)',
  },

  /** Accent chaud unique (la lanterne de la maquette) : récompenses, moments rares. */
  accent: {
    chaud: '#F5C25B',
  },

  /**
   * États de l'interface. Pas de rouge agressif pour l'erreur : le jeu ne punit
   * jamais (règle 6 de CLAUDE.md), l'erreur reste douce et sert surtout aux
   * problèmes techniques (sauvegarde impossible, etc.).
   */
  etat: {
    succes: '#4BE3A0',
    attention: '#F5C25B',
    erreur: '#FF7A85',
    // Inactif : bouton grisé, élément pas encore débloqué. Contraste faible (~2,9:1)
    // voulu : ne doit jamais porter de texte utile.
    inactif: '#4A6175',
  },
} as const;

/** Type de la palette, pratique pour typer des props qui reçoivent une couleur du thème. */
export type Colors = typeof colors;
