// src/theme/contraste.ts : calcul du contraste entre deux couleurs, selon la
// méthode des règles d'accessibilité WCAG 2 (luminance relative).
// Pourquoi dans le thème ? Pour que les tests (et plus tard le gardien-charte)
// puissent prouver que chaque couple texte / fond de la palette reste lisible,
// au lieu de juger « à l'œil » sur un seul écran de téléphone.

/**
 * Convertit une couleur hexadécimale en ses trois composantes rouge, vert, bleu.
 * Reçoit : une couleur au format « #RRGGBB » ou « #RGB ».
 * Renvoie : un tableau [r, g, b] avec des valeurs de 0 à 255.
 * Lève une erreur si le format n'est pas reconnu : une couleur rgba() n'a pas de
 * contraste fixe (il dépend de ce qu'il y a derrière), on refuse donc de la mesurer.
 */
export function hexVersRvb(hex: string): [number, number, number] {
  const brut = hex.replace('#', '');
  const complet =
    brut.length === 3
      ? brut
          .split('')
          .map((c) => c + c)
          .join('')
      : brut;
  if (!/^[0-9a-fA-F]{6}$/.test(complet)) {
    throw new Error(`Couleur non mesurable (attendu #RRGGBB) : ${hex}`);
  }
  return [0, 2, 4].map((i) => parseInt(complet.slice(i, i + 2), 16)) as [number, number, number];
}

/**
 * Calcule la luminance relative d'une couleur (0 = noir, 1 = blanc), formule WCAG 2.
 * Reçoit : une couleur hexadécimale.
 * Renvoie : un nombre entre 0 et 1.
 */
export function luminance(hex: string): number {
  const [r, g, b] = hexVersRvb(hex).map((canal) => {
    const c = canal / 255;
    // Correction gamma : l'œil ne perçoit pas la lumière de façon linéaire.
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calcule le rapport de contraste entre deux couleurs (de 1:1 à 21:1).
 * Reçoit : deux couleurs hexadécimales, dans n'importe quel ordre.
 * Renvoie : le rapport (ex. 4.5 signifie 4,5 pour 1). Au moins 4,5 est exigé
 * pour le texte courant, au moins 3 pour les grands titres.
 */
export function rapportContraste(couleurA: string, couleurB: string): number {
  const la = luminance(couleurA);
  const lb = luminance(couleurB);
  const [claire, sombre] = la > lb ? [la, lb] : [lb, la];
  return (claire + 0.05) / (sombre + 0.05);
}
