// Test d'exemple : prouve que Jest et TypeScript fonctionnent ensemble.
// Il ne touche à aucun composant React Native, pour rester très rapide.
// Il servira de modèle aux vrais tests (XP, paliers, micro-progressions...).

/**
 * Additionne deux nombres.
 * Reçoit deux nombres, renvoie leur somme.
 * Fonction volontairement triviale : seul l'outillage est testé ici.
 */
function additionner(a: number, b: number): number {
  return a + b;
}

describe('outillage de test', () => {
  it('additionne deux nombres', () => {
    expect(additionner(2, 3)).toBe(5);
  });

  // Cas limite : l'addition avec zéro doit renvoyer le nombre inchangé.
  it('additionner avec zéro ne change pas le nombre', () => {
    expect(additionner(7, 0)).toBe(7);
  });

  // Cas limite : les nombres négatifs doivent aussi s'additionner correctement.
  it('additionne des nombres négatifs', () => {
    expect(additionner(-2, -3)).toBe(-5);
  });
});
