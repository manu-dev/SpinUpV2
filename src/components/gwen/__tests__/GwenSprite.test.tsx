// Tests du composant GwenSprite (tâche 10) : choix de l'image, miroir selon le côté,
// proportions. Comme pour FicheAPropos, aucun moteur de rendu : le composant est appelé
// comme une fonction et on inspecte l'élément React renvoyé.

import { readFileSync, readdirSync } from 'fs';
import { basename, dirname, join, resolve } from 'path';
import { Image, StyleSheet } from 'react-native';
import {
  COTE_GWEN_PAR_DEFAUT,
  GwenSprite,
  REGARD_NATUREL,
  fautMiroir,
  ratioGwen,
  styleGwen,
} from '../GwenSprite';
import { EXPRESSIONS, imageGwen, type CadrageGwen } from '../sprites';

const CADRAGES: CadrageGwen[] = ['pied', 'buste'];

describe('images de Gwen', () => {
  // Critère : chaque expression a une image en pied ET en buste.
  it.each(EXPRESSIONS)('« %s » a une image en pied et en buste', (expression) => {
    for (const cadrage of CADRAGES) {
      expect(imageGwen(expression, cadrage)).toBeDefined();
    }
  });

  it('le pied et le buste sont deux images différentes', () => {
    for (const expression of EXPRESSIONS) {
      expect(imageGwen(expression, 'pied')).not.toBe(imageGwen(expression, 'buste'));
    }
  });

  it('les 7 expressions attendues sont toutes présentes', () => {
    expect([...EXPRESSIONS].sort()).toEqual(
      ['fiere', 'moqueuse', 'neutre', 'serieuse', 'surprise', 'surprise-joie', 'tendre'].sort(),
    );
  });
});

describe('miroir', () => {
  // Critère : le miroir est appliqué d'un côté et pas de l'autre.
  it("est appliqué d'un seul des deux côtés", () => {
    expect(fautMiroir('gauche')).not.toBe(fautMiroir('droite'));
  });

  // Règle : elle regarde vers le centre ; pas de miroir du côté où son regard naturel y mène.
  it('ne retourne pas Gwen quand son regard naturel mène déjà vers le centre', () => {
    const coteSansMiroir = REGARD_NATUREL === 'gauche' ? 'droite' : 'gauche';
    expect(fautMiroir(coteSansMiroir)).toBe(false);
    expect(fautMiroir(REGARD_NATUREL)).toBe(true);
  });

  it('applique scaleX -1 seulement avec miroir', () => {
    for (const cote of ['gauche', 'droite'] as const) {
      const transform = styleGwen('buste', cote).transform;
      expect(transform).toEqual(fautMiroir(cote) ? [{ scaleX: -1 }] : []);
    }
  });
});

describe('proportions', () => {
  it('400 x 1024 en pied, 400 x 420 en buste', () => {
    expect(ratioGwen('pied')).toBeCloseTo(400 / 1024);
    expect(ratioGwen('buste')).toBeCloseTo(400 / 420);
  });
});

describe('composant GwenSprite', () => {
  it('affiche une Image contain, avec la bonne source et le bon ratio', () => {
    const element = GwenSprite({ expression: 'fiere', cadrage: 'pied', cote: 'gauche' });
    const props = element.props as { source: unknown; resizeMode: string; style: never };
    const style = StyleSheet.flatten(props.style) as { aspectRatio: number };

    expect(element.type).toBe(Image);
    expect(props.resizeMode).toBe('contain');
    expect(props.source).toBe(imageGwen('fiere', 'pied'));
    expect(style.aspectRatio).toBeCloseTo(400 / 1024);
  });

  it('utilise « neutre », en pied, au côté par défaut', () => {
    const element = GwenSprite({});
    const props = element.props as { source: unknown; style: never };
    const style = StyleSheet.flatten(props.style) as { transform: unknown };

    expect(props.source).toBe(imageGwen('neutre', 'pied'));
    expect(style.transform).toEqual(styleGwen('pied', COTE_GWEN_PAR_DEFAUT).transform);
  });

  it('laisse l\'écran fixer la largeur sans perdre le ratio', () => {
    const element = GwenSprite({ cadrage: 'buste', style: { width: 160 } });
    const style = StyleSheet.flatten((element.props as { style: never }).style) as {
      width: number;
      aspectRatio: number;
    };

    expect(style.width).toBe(160);
    expect(style.aspectRatio).toBeCloseTo(400 / 420);
  });

  it('force height « auto » pour que la hauteur suive le ratio (sinon 1024 px sur Android)', () => {
    for (const cadrage of CADRAGES) {
      expect(styleGwen(cadrage, 'droite').height).toBe('auto');
    }
  });
});

// Dossiers des images, lus sur le disque (on ne les ouvre pas : on regarde seulement les noms).
// Ce fichier est dans src/components/gwen/__tests__ : on remonte de quatre niveaux jusqu'à la racine.
const RACINE_PROJET = resolve(__dirname, '..', '..', '..', '..');
const DOSSIER_PIED = join(RACINE_PROJET, 'assets', 'gwen');
const DOSSIER_BUSTE = join(RACINE_PROJET, 'assets', 'gwen', 'buste');
const FICHIER_SPRITES = join(__dirname, '..', 'sprites.ts');

/** Nom du fichier « normal » attendu pour une expression (convention du LISEZMOI). */
function nomNormal(expression: string): string {
  return `gwen_${expression}_normal.png`;
}

/**
 * Dit si un fichier existe avec exactement ce nom (majuscules et minuscules comprises).
 * Pourquoi lire le dossier ? Windows ignore la casse dans fs.existsSync ; l'APK Android,
 * elle, ne l'ignore pas : un fichier mal casse passerait ici et casserait sur le téléphone.
 */
function fichierExisteExactement(dossier: string, nom: string): boolean {
  return readdirSync(dossier).includes(nom);
}

describe('fichiers des images de Gwen', () => {
  // Critère : chaque fichier référencé existe bien sur le disque.
  it('chaque image référencée dans sprites.ts existe (nom exact, casse comprise)', () => {
    const source = readFileSync(FICHIER_SPRITES, 'utf8');
    const chemins = [...source.matchAll(/require\('([^']+)'\)/g)].map((m) => m[1]);

    // 7 expressions × 2 cadrages = 14 références : aucune de plus, aucune de moins.
    expect(chemins).toHaveLength(EXPRESSIONS.length * CADRAGES.length);
    for (const chemin of chemins) {
      const dossier = resolve(dirname(FICHIER_SPRITES), dirname(chemin));
      expect({ chemin, existe: fichierExisteExactement(dossier, basename(chemin)) }).toEqual({
        chemin,
        existe: true,
      });
    }
  });

  // Critère : chaque expression a une image en pied ET en buste, et ce sont les bons fichiers
  // (le pied vient de assets/gwen/, le buste de assets/gwen/buste/, sans les inverser).
  it.each(EXPRESSIONS)('« %s » : pied et buste pointent vers les bons fichiers', (expression) => {
    const nom = nomNormal(expression);
    expect(fichierExisteExactement(DOSSIER_PIED, nom)).toBe(true);
    expect(fichierExisteExactement(DOSSIER_BUSTE, nom)).toBe(true);
    expect(imageGwen(expression, 'pied')).toEqual(require(join(DOSSIER_PIED, nom)));
    expect(imageGwen(expression, 'buste')).toEqual(require(join(DOSSIER_BUSTE, nom)));
  });

  // Garde-fou : une expression ajoutée dans assets/ sans être déclarée dans sprites.ts (ou l'inverse)
  // est signalée ici. Le LISEZMOI demande exactement 7 expressions, « normal » en étape 1.
  it('les images « normal » sur le disque correspondent exactement aux expressions déclarées', () => {
    const extraire = (dossier: string) =>
      readdirSync(dossier)
        .filter((f) => f.startsWith('gwen_') && f.endsWith('_normal.png'))
        .map((f) => f.slice('gwen_'.length, -'_normal.png'.length))
        .sort();
    const attendu = [...EXPRESSIONS].sort();

    expect(extraire(DOSSIER_PIED)).toEqual(attendu);
    expect(extraire(DOSSIER_BUSTE)).toEqual(attendu);
  });
});
