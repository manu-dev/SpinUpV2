// Tests de la charte (src/theme/) : lisibilité des couples texte / fond, cohérence
// des échelles, et règle 5 de CLAUDE.md (aucune couleur écrite à la main hors du thème).

import * as fs from 'fs';
import * as path from 'path';
import {
  colors,
  fichiersPolices,
  fontFamily,
  fontSize,
  lineHeight,
  radius,
  rapportContraste,
  spacing,
} from '..';

describe('calcul du contraste', () => {
  // Valeurs de référence connues : noir sur blanc = 21:1, une couleur sur elle-même = 1:1.
  it('donne 21 pour noir sur blanc et 1 pour une couleur sur elle-même', () => {
    expect(rapportContraste('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(rapportContraste('#3EF0E0', '#3EF0E0')).toBeCloseTo(1, 5);
  });

  // L'ordre des deux couleurs ne doit pas changer le résultat.
  it('est symétrique', () => {
    expect(rapportContraste('#071226', '#F2F7FA')).toBeCloseTo(
      rapportContraste('#F2F7FA', '#071226'),
      10,
    );
  });

  // Le format court #RGB est accepté.
  it('accepte le format court #RGB', () => {
    expect(rapportContraste('#000', '#fff')).toBeCloseTo(21, 5);
  });

  // Une couleur translucide n'a pas de contraste fixe : on refuse de la mesurer.
  it('refuse une couleur rgba()', () => {
    expect(() => rapportContraste(colors.fond.panneauTranslucide, '#000000')).toThrow();
  });
});

describe('lisibilité de la palette', () => {
  // Critère de fin de la tâche 5 : texte principal sur fond de nuit, au moins 4,5:1.
  it('texte principal sur fond de nuit : au moins 4,5 pour 1', () => {
    expect(rapportContraste(colors.texte.principal, colors.fond.nuit)).toBeGreaterThanOrEqual(4.5);
  });

  // Les autres couples texte / fond prévus doivent aussi rester lisibles.
  const couples: [string, string, string][] = [
    ['texte principal sur fond de nuit claire', colors.texte.principal, colors.fond.nuitClaire],
    ['texte principal sur panneau', colors.texte.principal, colors.fond.panneau],
    ['texte secondaire sur fond de nuit', colors.texte.secondaire, colors.fond.nuit],
    ['texte secondaire sur panneau', colors.texte.secondaire, colors.fond.panneau],
    ['texte atténué sur fond de nuit', colors.texte.attenue, colors.fond.nuit],
    ['texte sur bouton cyan vif', colors.texte.surHolo, colors.holo.vif],
    ['cyan vif sur fond de nuit', colors.holo.vif, colors.fond.nuit],
  ];
  it.each(couples)('%s : au moins 4,5 pour 1', (_nom, texte, fond) => {
    expect(rapportContraste(texte, fond)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('échelles', () => {
  /**
   * Vérifie qu'une liste de nombres est strictement croissante.
   * Reçoit : un tableau de nombres. Renvoie : vrai si chaque valeur dépasse la précédente.
   */
  const croissante = (valeurs: number[]) => valeurs.every((v, i) => i === 0 || v > valeurs[i - 1]);

  it('les espacements, arrondis et tailles de texte vont du plus petit au plus grand', () => {
    expect(croissante(Object.values(spacing))).toBe(true);
    expect(croissante(Object.values(radius))).toBe(true);
    expect(croissante(Object.values(fontSize))).toBe(true);
  });

  // Une hauteur de ligne plus petite que la taille du texte couperait les lettres.
  it('chaque taille de texte a une hauteur de ligne au moins égale', () => {
    for (const cle of Object.keys(fontSize) as (keyof typeof fontSize)[]) {
      expect(lineHeight[cle]).toBeGreaterThanOrEqual(fontSize[cle]);
    }
  });
});

describe('règle 5 : aucune couleur écrite à la main hors de src/theme/', () => {
  const racine = path.resolve(__dirname, '../../..');

  /**
   * Liste récursivement les fichiers .ts / .tsx d'un dossier, en sautant le thème
   * (seul endroit autorisé) et les tests (qui citent des couleurs pour les vérifier).
   * Reçoit : un chemin de dossier. Renvoie : la liste des chemins de fichiers.
   */
  function fichiersSource(dossier: string): string[] {
    return fs.readdirSync(dossier, { withFileTypes: true }).flatMap((entree) => {
      const chemin = path.join(dossier, entree.name);
      if (entree.isDirectory()) {
        return entree.name === 'theme' || entree.name === '__tests__' ? [] : fichiersSource(chemin);
      }
      return /\.tsx?$/.test(entree.name) ? [chemin] : [];
    });
  }

  it('aucun code couleur (#..., rgb(), rgba()) dans app/ ni dans src/ hors du thème', () => {
    const fichiers = [...fichiersSource(path.join(racine, 'app')), ...fichiersSource(path.join(racine, 'src'))];
    const motif = /#[0-9a-fA-F]{3,8}\b|rgba?\(/;
    const fautifs = fichiers.filter((f) => motif.test(fs.readFileSync(f, 'utf8')));
    expect(fautifs).toEqual([]);
  });

  // Tâche 6 : les polices se changent à un seul endroit, donc aucun nom de police
  // (« Rajdhani_… », « Inter_… », « fontFamily: '… ») écrit en dur hors du thème.
  it('aucun nom de police écrit en dur dans app/ ni dans src/ hors du thème', () => {
    const fichiers = [...fichiersSource(path.join(racine, 'app')), ...fichiersSource(path.join(racine, 'src'))];
    const motif = /(Rajdhani|Inter)_\d|fontFamily:\s*['"]/;
    const fautifs = fichiers.filter((f) => motif.test(fs.readFileSync(f, 'utf8')));
    expect(fautifs).toEqual([]);
  });
});

describe('polices', () => {
  // Chaque usage (titre, texte…) doit désigner une police réellement chargée au démarrage,
  // sinon Android afficherait silencieusement la police du système.
  it('chaque famille de police correspond à un fichier chargé', () => {
    for (const nom of Object.values(fontFamily)) {
      expect(fichiersPolices).toHaveProperty(nom);
      expect(fichiersPolices[nom]).toBeTruthy();
    }
  });

  // Choix provisoire de Manu (Q2) : Rajdhani pour les titres, Inter pour les textes.
  it('Rajdhani pour les titres, Inter pour les textes', () => {
    expect(fontFamily.titre).toMatch(/^Rajdhani_/);
    expect(fontFamily.sousTitre).toMatch(/^Rajdhani_/);
    expect(fontFamily.texte).toMatch(/^Inter_/);
    expect(fontFamily.texteFort).toMatch(/^Inter_/);
  });
});
