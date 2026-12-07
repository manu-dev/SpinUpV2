// Test de l'écran provisoire d'App.tsx : vérifie qu'il affiche bien « Spin Up » avec les
// couleurs et la police du thème.
// (la règle 5, aucune couleur écrite à la main, est contrôlée dans src/theme/__tests__/theme.test.ts).
// Pourquoi pas un rendu complet ? Aucun moteur de rendu de test (react-test-renderer,
// @testing-library) n'est installé, et on n'ajoute pas de dépendance pour ce seul test.
// Depuis la tâche 6, App utilise des hooks (chargement des polices) et ne peut plus être
// appelée comme une simple fonction. On teste donc EcranProvisoire, qui n'en utilise
// aucun : on l'appelle directement et on inspecte l'arbre d'éléments React renvoyé.

import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EcranProvisoire } from '../../App';
import { colors, fontFamily } from '../theme';

/**
 * Parcourt récursivement les enfants d'un élément React et renvoie tous les éléments trouvés.
 * Reçoit : un nœud React (élément, texte, tableau ou rien).
 * Renvoie : la liste à plat de tous les éléments React rencontrés dans l'arbre.
 */
function collecterElements(noeud: ReactNode): ReactElement[] {
  if (Array.isArray(noeud)) {
    return noeud.flatMap(collecterElements);
  }
  if (!isValidElement(noeud)) {
    return [];
  }
  const enfants = (noeud.props as { children?: ReactNode }).children;
  return [noeud, ...collecterElements(enfants)];
}

/**
 * Renvoie le texte brut contenu dans un élément Text (ou une chaîne vide).
 * Reçoit : un élément React de type Text.
 * Renvoie : la concaténation des chaînes trouvées dans ses enfants.
 */
function texteDe(element: ReactElement): string {
  const enfants = (element.props as { children?: ReactNode }).children;
  return Array.isArray(enfants) ? enfants.join('') : String(enfants ?? '');
}

describe('écran provisoire', () => {
  // Cas nominal : l'écran provisoire doit afficher le nom de l'appli.
  it('affiche le texte « Spin Up »', () => {
    const arbre = EcranProvisoire();
    const textes = collecterElements(arbre)
      .filter((el) => el.type === Text)
      .map(texteDe);

    expect(textes).toContain('Spin Up');
  });

  // Cas nominal : la racine doit être une vue (conteneur) et non un texte nu.
  it('a pour racine un conteneur View', () => {
    const arbre = EcranProvisoire();

    expect(isValidElement(arbre)).toBe(true);
    expect((arbre as ReactElement).type).toBe(View);
  });

  // Charte (tâche 5) : le fond et le titre utilisent les couleurs du thème.
  // L'absence de code couleur écrit à la main est vérifiée dans src/theme/__tests__/theme.test.ts.
  it('applique le fond de nuit et le texte principal du thème', () => {
    const elements = collecterElements(EcranProvisoire());
    const styleDe = (el: ReactElement) =>
      (StyleSheet.flatten(
        (el.props as { style?: Parameters<typeof StyleSheet.flatten>[0] }).style,
      ) ?? {}) as Record<string, unknown>;

    const racine = elements.find((el) => el.type === View);
    const titre = elements.find((el) => el.type === Text && texteDe(el) === 'Spin Up');

    expect(styleDe(racine!).backgroundColor).toBe(colors.fond.nuit);
    expect(styleDe(titre!).color).toBe(colors.texte.principal);
  });

  // Polices (tâche 6) : le titre utilise la police des titres déclarée dans le thème.
  it('affiche le titre dans la police des titres du thème', () => {
    const titre = collecterElements(EcranProvisoire()).find(
      (el) => el.type === Text && texteDe(el) === 'Spin Up',
    );
    const style = StyleSheet.flatten(
      (titre!.props as { style?: Parameters<typeof StyleSheet.flatten>[0] }).style,
    ) as Record<string, unknown>;

    expect(style.fontFamily).toBe(fontFamily.titre);
    // Sur Android, fontWeight avec une police chargée peut faire retomber sur la police système.
    expect(style.fontWeight).toBeUndefined();
  });
});
