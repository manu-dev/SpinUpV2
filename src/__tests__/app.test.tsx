// Tests des écrans de la navigation (tâche 7) : Accueil (app/index.tsx), À propos
// (app/a-propos.tsx) et habillage de la navigation (src/theme/navigation.ts).
// Pourquoi pas un rendu complet ? Aucun moteur de rendu de test (react-test-renderer,
// @testing-library) n'est installé, et on n'en ajoute pas pour ces quelques tests.
// On appelle donc les écrans comme de simples fonctions et on inspecte l'arbre d'éléments
// React renvoyé. Pour À propos, c'est la partie affichage (FicheAPropos, sans hook) qui est
// testée ; la lecture de la base elle-même est testée dans src/db/__tests__/meta.test.ts. Le clic réel (Accueil → À propos →
// retour) se vérifie sur le téléphone de Manu.
// La règle 5 (aucune couleur ni police écrite à la main dans app/ et src/) est contrôlée
// dans src/theme/__tests__/theme.test.ts.

import { Link } from 'expo-router';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FicheAPropos, lignesBase, lireInfosAppli, type LectureBase } from '../../app/a-propos';
import EcranAccueil from '../../app/index';
import { BoutonHolo, FondNuit } from '../components';
import { colors, fontFamily, optionsEcrans, themeNavigation } from '../theme';

// Sous Jest, expo-constants est remplacé par une version factice qui ne connaît pas
// app.config.ts (expoConfig vide) : on lui donne la vraie configuration du projet, comme le
// fait l'appli sur le téléphone, pour vérifier que l'écran À propos affiche bien ce qu'elle déclare.
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: jest.requireActual('../../app.config').default },
}));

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

/**
 * Aplatit le style d'un élément en un simple objet.
 * Reçoit : un élément React. Renvoie : son style fusionné (objet vide s'il n'en a pas).
 */
function styleDe(element: ReactElement): Record<string, unknown> {
  const style = (element.props as { style?: Parameters<typeof StyleSheet.flatten>[0] }).style;
  return (StyleSheet.flatten(style) ?? {}) as Record<string, unknown>;
}

describe('écran Accueil', () => {
  const elements = collecterElements(EcranAccueil());

  // Cas nominal : le titre de l'appli est affiché, dans la police et la couleur du thème.
  it('affiche « Spin Up » dans la police des titres du thème', () => {
    const titre = elements.find((el) => el.type === Text && texteDe(el) === 'Spin Up');

    expect(titre).toBeDefined();
    expect(styleDe(titre!).fontFamily).toBe(fontFamily.titre);
    expect(styleDe(titre!).color).toBe(colors.texte.principal);
    // Sur Android, fontWeight avec une police chargée peut faire retomber sur la police système.
    expect(styleDe(titre!).fontWeight).toBeUndefined();
  });

  // Charte : la racine est le composant FondNuit, qui rend un conteneur sur le fond de nuit.
  it('a pour racine le fond de nuit du thème', () => {
    expect(elements[0].type).toBe(FondNuit);
    const fond = FondNuit({});
    expect(fond.type).toBe(View);
    expect(styleDe(fond).backgroundColor).toBe(colors.fond.nuit);
  });

  // Critère de la tâche : le bouton « À propos » mène à l'écran À propos.
  it('a un bouton « À propos » relié à l\'adresse /a-propos', () => {
    const lien = elements.find((el) => el.type === Link);
    const props = lien!.props as { href: string; asChild?: boolean; children: ReactElement };

    expect(props.href).toBe('/a-propos');
    // asChild : c'est le bouton lui-même qui reçoit la navigation.
    expect(props.asChild).toBe(true);
    expect(props.children.type).toBe(BoutonHolo);
    expect((props.children.props as { libelle: string }).libelle).toBe('À propos');
  });
});

/**
 * Renvoie les textes affichés par la fiche À propos pour un état de lecture donné.
 * Reçoit : l'état de lecture de la base. Renvoie : les textes des éléments Text, dans l'ordre.
 */
function textesFiche(lecture: LectureBase): string[] {
  return collecterElements(FicheAPropos({ lecture }))
    .filter((el) => el.type === Text)
    .map(texteDe);
}

describe('écran À propos', () => {
  const lue: LectureBase = {
    statut: 'ok',
    etat: { version: 1, premiereOuverture: new Date(2026, 11, 8, 14, 5).toISOString() },
  };

  // Critère de la tâche 7 : la version de l'appli est affichée, telle que déclarée dans app.config.ts.
  it("affiche le nom et la version lus dans la configuration de l'appli", () => {
    const { nom, version } = lireInfosAppli();
    const textes = textesFiche(lue);

    expect(textes).toContain(nom);
    expect(textes).toContain(`Version ${version}`);
  });

  // Le nom et la version affichés sont ceux de app.config.ts (pas des valeurs recopiées à la main).
  it('lit la version déclarée dans app.config.ts', () => {
    const config = jest.requireActual('../../app.config').default as {
      name: string;
      version: string;
    };

    expect(lireInfosAppli()).toEqual({ nom: config.name, version: config.version });
  });

  // Critère de la tâche 9 : « Base de données : version 1 » et la date de première ouverture.
  it('affiche la version de la base et la date de première ouverture', () => {
    const textes = textesFiche(lue);

    expect(textes).toContain('Base de données : version 1');
    expect(textes).toContain('Première ouverture : 8 décembre 2026 à 14 h 05');
  });

  // Pendant la lecture, l'écran s'affiche déjà, avec un texte d'attente.
  it("affiche un texte d'attente pendant la lecture", () => {
    expect(lignesBase({ statut: 'lecture' })).toEqual([
      'Base de données : lecture…',
      'Première ouverture : lecture…',
    ]);
  });

  // Cas d'erreur : la base est illisible, l'écran le dit sans planter.
  it('signale une base illisible sans planter', () => {
    expect(textesFiche({ statut: 'erreur' })).toEqual(
      expect.arrayContaining(['Base de données : illisible', 'Première ouverture : inconnue']),
    );
  });

  // Cas limite : date absente ou invalide → « inconnue », jamais « Invalid Date ».
  it('affiche « inconnue » si la date manque ou est invalide', () => {
    for (const premiereOuverture of [null, 'pas une date']) {
      const [, ligneDate] = lignesBase({ statut: 'ok', etat: { version: 1, premiereOuverture } });
      expect(ligneDate).toBe('Première ouverture : inconnue');
    }
  });

  // Charte : fond de nuit, comme tous les écrans.
  it('est sur le fond de nuit', () => {
    const racine = FicheAPropos({ lecture: lue });

    expect(styleDe(racine).backgroundColor).toBe(colors.fond.nuit);
  });
});

describe('habillage de la navigation', () => {
  // Critère « pas de bandeau blanc » : le fond des écrans et de l'en-tête est la nuit du thème.
  it('thème sombre avec le fond et l\'en-tête couleur nuit', () => {
    expect(themeNavigation.dark).toBe(true);
    expect(themeNavigation.colors.background).toBe(colors.fond.nuit);
    expect(themeNavigation.colors.card).toBe(colors.fond.nuit);
    expect(themeNavigation.colors.text).toBe(colors.texte.principal);
  });

  // Les options de la pile reprennent les mêmes couleurs et la police des sous-titres.
  it('en-tête de nuit, flèche cyan, titre en police du thème', () => {
    expect(StyleSheet.flatten(optionsEcrans.headerStyle as object)).toEqual({
      backgroundColor: colors.fond.nuit,
    });
    expect(optionsEcrans.headerTintColor).toBe(colors.holo.vif);
    expect(
      (StyleSheet.flatten(optionsEcrans.headerTitleStyle as object) as { fontFamily?: string })
        .fontFamily,
    ).toBe(fontFamily.sousTitre);
    expect(StyleSheet.flatten(optionsEcrans.contentStyle)?.backgroundColor).toBe(colors.fond.nuit);
  });

  // Chaque police du thème de navigation est une police chargée, sans graisse forcée.
  it('polices de navigation tirées du thème, graisse « normal »', () => {
    const polices = Object.values(fontFamily) as string[];
    for (const style of Object.values(themeNavigation.fonts)) {
      expect(polices).toContain(style.fontFamily);
      expect(style.fontWeight).toBe('normal');
    }
  });
});
