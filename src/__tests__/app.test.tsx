// Test de l'écran racine App.tsx : vérifie qu'il affiche bien « Spin Up » et qu'il
// ne contient aucune couleur écrite à la main (règle 5 de CLAUDE.md).
// Pourquoi pas un rendu complet ? Aucun moteur de rendu de test (react-test-renderer,
// @testing-library) n'est installé, et on n'ajoute pas de dépendance pour ce seul test.
// App n'utilise aucun hook : on peut donc l'appeler comme une simple fonction et
// inspecter l'arbre d'éléments React qu'elle renvoie, ce qui suffit ici.

import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import App from '../../App';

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

describe('écran racine App', () => {
  // Cas nominal : l'écran provisoire doit afficher le nom de l'appli.
  it('affiche le texte « Spin Up »', () => {
    const arbre = App();
    const textes = collecterElements(arbre)
      .filter((el) => el.type === Text)
      .map(texteDe);

    expect(textes).toContain('Spin Up');
  });

  // Cas nominal : la racine doit être une vue (conteneur) et non un texte nu.
  it('a pour racine un conteneur View', () => {
    const arbre = App();

    expect(isValidElement(arbre)).toBe(true);
    expect((arbre as ReactElement).type).toBe(View);
  });

  // Garde-fou de la charte : aucune couleur ne doit être écrite à la main dans l'écran.
  // La couleur vient de src/theme/ (tâche 5), pas d'ici. On contrôle tous les
  // éléments de l'arbre (vue et textes), pas seulement la racine.
  it('ne fixe aucune couleur écrite à la main', () => {
    for (const element of collecterElements(App())) {
      const style = (StyleSheet.flatten(
        (element.props as { style?: Parameters<typeof StyleSheet.flatten>[0] }).style,
      ) ?? {}) as Record<string, unknown>;

      expect(style.backgroundColor).toBeUndefined();
      expect(style.color).toBeUndefined();
    }
  });
});
