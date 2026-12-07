// src/theme/typography.ts : polices et échelle des tailles de texte de Spin Up V2.
// Polices provisoires choisies par Manu (réponse à Q2) : Rajdhani pour les titres
// (style futuriste, anguleux, raccord avec l'interface holographique) et Inter pour
// les textes (très lisible, même petit et à bout de bras). Le choix définitif viendra
// plus tard : tout est donc déclaré ICI et nulle part ailleurs. Pour changer de police,
// on modifie les imports, `fichiersPolices` et `fontFamily` de ce fichier, et rien d'autre.

// On importe chaque graisse par son sous-chemin (« /700Bold ») et non le paquet entier :
// l'import du paquet entier embarquerait toutes les graisses (18 fichiers pour Inter)
// dans l'APK, alors qu'on n'en utilise que quelques-unes.
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Rajdhani_600SemiBold } from '@expo-google-fonts/rajdhani/600SemiBold';
import { Rajdhani_700Bold } from '@expo-google-fonts/rajdhani/700Bold';

/**
 * Fichiers de police à charger au démarrage (voir app/_layout.tsx), indexés par le nom
 * sous lequel chaque police sera connue de l'appli. Seules les graisses réellement
 * utilisées par `fontFamily` sont listées, pour garder un démarrage rapide.
 */
export const fichiersPolices = {
  Rajdhani_600SemiBold,
  Rajdhani_700Bold,
  Inter_400Regular,
  Inter_600SemiBold,
} as const;

/** Nom d'une police chargée (clé de `fichiersPolices`). */
export type NomPolice = keyof typeof fichiersPolices;

/**
 * Familles de police par usage. Les écrans écrivent `fontFamily: fontFamily.titre`,
 * jamais un nom de police en dur.
 * Important sur Android : avec une police chargée, la graisse est portée par la
 * famille elle-même (« Inter_600SemiBold ») ; il ne faut PAS ajouter `fontWeight`,
 * sinon Android peut retomber sur la police du système.
 * Le `satisfies` garantit à la compilation que chaque usage pointe vers une police
 * réellement chargée : impossible d'oublier un fichier dans `fichiersPolices`.
 */
export const fontFamily = {
  /** Grands titres (« Spin Up », « Niveau 12 ») : Rajdhani gras. */
  titre: 'Rajdhani_700Bold',
  /**
   * Sous-titres, textes de boutons : Rajdhani demi-gras. Rajdhani est condensée et
   * paraît plus petite à taille égale : ne jamais l'utiliser sous `fontSize.lg` (20).
   */
  sousTitre: 'Rajdhani_600SemiBold',
  /** Texte courant, répliques de Gwen : Inter normal. */
  texte: 'Inter_400Regular',
  /** Texte courant mis en valeur (chiffres d'XP, mots clés) : Inter demi-gras. */
  texteFort: 'Inter_600SemiBold',
} as const satisfies Record<string, NomPolice>;

/** Type des usages de police, pour typer une prop « police » (ex. 'titre', 'texte'). */
export type FontFamilyKey = keyof typeof fontFamily;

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
