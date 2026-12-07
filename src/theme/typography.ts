// src/theme/typography.ts : échelle des tailles de texte de Spin Up V2.
// Pour l'instant : tailles et hauteurs de ligne seulement. Les polices (Rajdhani pour
// les titres, Inter pour les textes, choix provisoire de Manu) arrivent à la tâche 6
// et seront déclarées ici, à un seul endroit, pour pouvoir en changer facilement.

/**
 * Tailles de texte, en points. Le texte courant est à 16 (et non 14) parce que
 * l'appli se consulte pendant l'effort, téléphone posé ou à bout de bras :
 * la lisibilité passe avant la densité d'information.
 */
export const fontSize = {
  /** 12 : mentions très secondaires (version, crédits). */
  xs: 12,
  /** 14 : légendes, étiquettes (« XP »). */
  sm: 14,
  /** 16 : texte courant, répliques de Gwen. */
  md: 16,
  /** 20 : sous-titres, textes de boutons. */
  lg: 20,
  /** 24 : titres de section. */
  xl: 24,
  /** 32 : titres d'écran (« Niveau 12 »). */
  xxl: 32,
  /** 40 : grand titre (« Spin Up » sur l'accueil). */
  titre: 40,
} as const;

/**
 * Hauteurs de ligne associées à chaque taille (environ 1,3 à 1,5 fois la taille) :
 * plus aérées pour le texte courant, plus serrées pour les grands titres
 * qui tiennent généralement sur une ligne.
 */
export const lineHeight = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
  xxl: 40,
  titre: 48,
} as const;

/** Type des clés de taille, pour typer une prop « taille » (ex. 'md', 'titre'). */
export type FontSizeKey = keyof typeof fontSize;
