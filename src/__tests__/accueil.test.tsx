// Tests de l'écran d'Accueil composé à la tâche 11 (app/index.tsx) : rendu sans erreur, titre,
// Gwen neutre en pied du bon côté, lien vers À propos, zone sûre, fond du thème, et absence de
// couleur écrite à la main dans les deux fichiers de la tâche (app/index.tsx, FondNuit.tsx).
// Même méthode que app.test.tsx : on appelle l'écran comme une fonction et on inspecte l'arbre
// d'éléments renvoyé (aucun moteur de rendu de test n'est installé). Le rendu réel sur le
// téléphone (proportions, encoche, barre de navigation) reste à vérifier par Manu.

import * as fs from 'fs';
import * as path from 'path';
import { Link } from 'expo-router';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EcranAccueil from '../../app/index';
import {
  BoutonHolo,
  COTE_GWEN_PAR_DEFAUT,
  FondNuit,
  GwenSprite,
  sensRangeeAvecGwen,
} from '../components';
import { fautMiroir, styleGwen } from '../components/gwen/GwenSprite';
import { colors, LARGEUR_GWEN_ACCUEIL, spacing } from '../theme';

/**
 * Parcourt récursivement les enfants d'un élément React et renvoie tous les éléments trouvés.
 * Reçoit : un nœud React (élément, texte, tableau ou rien).
 * Renvoie : la liste à plat de tous les éléments React rencontrés, l'ancêtre avant ses enfants.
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
 * Renvoie le style fusionné d'un élément (objet vide s'il n'en a pas).
 * Reçoit : un élément React. Renvoie : un objet de style à plat.
 */
function styleDe(element: ReactElement): Record<string, unknown> {
  const style = (element.props as { style?: Parameters<typeof StyleSheet.flatten>[0] }).style;
  return (StyleSheet.flatten(style) ?? {}) as Record<string, unknown>;
}

/**
 * Renvoie le texte brut d'un élément Text (concaténation de ses enfants chaînes).
 * Reçoit : un élément Text. Renvoie : la chaîne affichée.
 */
function texteDe(element: ReactElement): string {
  const enfants = (element.props as { children?: ReactNode }).children;
  return Array.isArray(enfants) ? enfants.join('') : String(enfants ?? '');
}

const racine = path.resolve(__dirname, '../..');

describe('écran Accueil : composition de la tâche 11', () => {
  // Cas nominal : l'écran se rend sans lever d'erreur.
  it("se rend sans erreur", () => {
    expect(() => EcranAccueil()).not.toThrow();
    expect(isValidElement(EcranAccueil())).toBe(true);
  });

  const arbre = EcranAccueil();
  const elements = collecterElements(arbre);

  // Charte : le fond vient du thème (FondNuit), et il enveloppe tout le contenu.
  it('a le fond de nuit du thème comme racine et y pose son contenu', () => {
    expect(arbre.type).toBe(FondNuit);
    const fond = FondNuit({ children: 'contenu' });
    expect(styleDe(fond).backgroundColor).toBe(colors.fond.nuit);
    expect(styleDe(fond).flex).toBe(1);
  });

  // Zone sûre : tout le contenu est dans SafeAreaView, qui écarte l'encoche et la barre Android.
  it('place tout le contenu dans une zone sûre (SafeAreaView)', () => {
    const zone = elements.find((el) => el.type === SafeAreaView);
    expect(zone).toBeDefined();
    expect(styleDe(zone!).flex).toBe(1);

    const dansZone = collecterElements((zone!.props as { children?: ReactNode }).children);
    expect(dansZone.some((el) => el.type === Text && texteDe(el) === 'Spin Up')).toBe(true);
    expect(dansZone.some((el) => el.type === Link)).toBe(true);
    expect(dansZone.some((el) => el.type === GwenSprite)).toBe(true);
  });

  // Critère : le titre « Spin Up » est affiché et lisible (couleur principale du thème).
  it('affiche le titre « Spin Up » en couleur principale du thème', () => {
    const titre = elements.find((el) => el.type === Text && texteDe(el) === 'Spin Up');
    expect(titre).toBeDefined();
    expect(styleDe(titre!).color).toBe(colors.texte.principal);
  });

  // Critère : Gwen en expression neutre, en pied (entière).
  it('affiche Gwen en expression neutre, cadrage pied', () => {
    const gwen = elements.find((el) => el.type === GwenSprite);
    expect(gwen).toBeDefined();
    const props = gwen!.props as { expression?: string; cadrage?: string };
    expect(props.expression).toBe('neutre');
    expect(props.cadrage).toBe('pied');
  });

  // Critère : Gwen est à la largeur prévue par le thème et collée en bas à droite.
  it('règle la largeur de Gwen via le thème et la pose en bas de la zone', () => {
    const gwen = elements.find((el) => el.type === GwenSprite)!;
    const style = styleDe(gwen);
    expect(style.width).toBe(LARGEUR_GWEN_ACCUEIL);
    expect(style.alignSelf).toBe('flex-end');
  });

  // Critère « du côté choisi » : Gwen est à droite (COTE_GWEN_PAR_DEFAUT), donc retournée en
  // miroir pour regarder vers le titre, à gauche. Réglage validé par Manu.
  it('est à droite, retournée en miroir pour regarder vers le texte', () => {
    expect(fautMiroir('droite')).toBe(true);
    const style = styleGwen('pied', 'droite');
    expect(style.transform).toEqual([{ scaleX: -1 }]);
    expect(style.aspectRatio).toBeCloseTo(400 / 1024, 5);
  });

  // Critère : le bouton « À propos » est un lien vers /a-propos, dans la zone sûre.
  it('a un lien « À propos » vers /a-propos, qui enveloppe le bouton', () => {
    const lien = elements.find((el) => el.type === Link)!;
    const props = lien.props as { href: string; asChild?: boolean; children: ReactElement };
    expect(props.href).toBe('/a-propos');
    expect(props.asChild).toBe(true);
    expect(props.children.type).toBe(BoutonHolo);
    expect((props.children.props as { libelle: string }).libelle).toBe('À propos');
  });

  // Cas limite : la largeur de Gwen est un pourcentage (elle suit l'écran, sans taille fixe).
  it('la largeur de Gwen est un pourcentage du thème', () => {
    expect(LARGEUR_GWEN_ACCUEIL).toMatch(/^\d+(\.\d+)?%$/);
  });

  // Les marges de la zone sûre viennent du thème (spacing), pas d'un nombre écrit à la main.
  it('la zone sûre respecte la marge horizontale du thème', () => {
    const zone = elements.find((el) => el.type === SafeAreaView)!;
    expect(styleDe(zone).paddingHorizontal).toBe(spacing.lg);
  });

  // Q3b : le côté de Gwen est un seul réglage ; la colonne de texte doit suivre.
  it('met le texte du côté opposé à Gwen, quel que soit le réglage', () => {
    expect(sensRangeeAvecGwen('droite')).toBe('row');
    expect(sensRangeeAvecGwen('gauche')).toBe('row-reverse');
    const zone = elements.find((el) => el.type === SafeAreaView)!;
    expect(styleDe(zone).flexDirection).toBe(sensRangeeAvecGwen(COTE_GWEN_PAR_DEFAUT));
  });
});

describe('règle 5 : aucune couleur écrite à la main dans les fichiers de la tâche 11', () => {
  // Motif d'une couleur en dur : code hexadécimal (#RGB, #RRGGBB…) ou rgb()/rgba().
  const motifCouleur = /#[0-9a-fA-F]{3,8}\b|rgba?\(/;

  it('app/index.tsx ne contient aucun code couleur', () => {
    const source = fs.readFileSync(path.join(racine, 'app', 'index.tsx'), 'utf8');
    expect(motifCouleur.test(source)).toBe(false);
  });

  it('src/components/FondNuit.tsx ne contient aucun code couleur', () => {
    const source = fs.readFileSync(path.join(racine, 'src', 'components', 'FondNuit.tsx'), 'utf8');
    expect(motifCouleur.test(source)).toBe(false);
  });

  // Vérifie aussi que le fond utilisé pointe bien sur une clé existante du thème.
  it('le fond de nuit de FondNuit est bien colors.fond.nuit (valeur définie, non vide)', () => {
    expect(typeof colors.fond.nuit).toBe('string');
    expect(colors.fond.nuit).toMatch(/^#[0-9A-Fa-f]{6}$/);
  });
});
