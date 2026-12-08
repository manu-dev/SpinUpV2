// src/__tests__/configAppli.test.ts : vérifie l'identité de l'appli déclarée dans
// app.config.ts (tâche 12) : identifiant Android définitif, nom, version, orientation,
// thème sombre, et couleurs de l'icône et de l'écran de lancement tirées de la charte.

import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

import config, { IDENTIFIANT_ANDROID, lireCouleurCharte } from '../../app.config';
import { colors } from '../theme';

const RACINE = join(__dirname, '..', '..');

/**
 * Retrouve les réglages passés au plugin expo-splash-screen.
 * Reçoit : rien. Renvoie : l'objet de réglages, ou undefined si le plugin n'est pas réglé.
 */
function reglagesLancement(): Record<string, unknown> | undefined {
  const entree = config.plugins?.find(
    (p) => Array.isArray(p) && p[0] === 'expo-splash-screen',
  ) as [string, Record<string, unknown>] | undefined;
  return entree?.[1];
}

/**
 * Lit la largeur et la hauteur d'un PNG dans son en-tête (octets 16 à 23), sans dépendance.
 * Reçoit : le chemin relatif à la racine du projet. Renvoie : `{ largeur, hauteur }`.
 */
function taillePng(chemin: string): { largeur: number; hauteur: number } {
  const octets = readFileSync(join(RACINE, chemin));
  return { largeur: octets.readUInt32BE(16), hauteur: octets.readUInt32BE(20) };
}

describe("Configuration de l'appli (tâche 12)", () => {
  // L'identifiant ne doit JAMAIS changer : sinon Android voit une autre appli et
  // les données du téléphone sont perdues. Ce test sert de verrou.
  it("garde l'identifiant Android choisi par Manu", () => {
    expect(IDENTIFIANT_ANDROID).toBe('com.manu.spinup');
    expect(config.android?.package).toBe('com.manu.spinup');
  });

  it('affiche « SpinUp » sous l’icône, en version 0.1.0, versionCode 1', () => {
    expect(config.name).toBe('SpinUp');
    expect(config.version).toBe('0.1.0');
    expect(config.android?.versionCode).toBe(1);
  });

  it('est en portrait uniquement et toujours en thème sombre', () => {
    expect(config.orientation).toBe('portrait');
    expect(config.userInterfaceStyle).toBe('dark');
  });

  // La couleur est lue dans le texte de colors.ts : on vérifie que la lecture tombe
  // bien sur la valeur du thème, pour qu'un changement de palette suive partout.
  it('prend le bleu nuit de la charte pour l’icône adaptative et le lancement', () => {
    expect(lireCouleurCharte('nuit')).toBe(colors.fond.nuit);
    expect(config.android?.adaptiveIcon?.backgroundColor).toBe(colors.fond.nuit);
    expect(reglagesLancement()?.backgroundColor).toBe(colors.fond.nuit);
  });

  it('refuse de se charger si une couleur disparaît de la charte', () => {
    expect(() => lireCouleurCharte('couleurQuiNExistePas')).toThrow();
  });

  it('pointe vers des images carrées de 1024 px présentes dans assets/app/', () => {
    const images = [
      config.icon,
      config.android?.adaptiveIcon?.foregroundImage,
      reglagesLancement()?.image,
    ] as string[];

    for (const image of images) {
      expect(image.startsWith('./assets/app/')).toBe(true);
      expect(existsSync(join(RACINE, image))).toBe(true);
      expect(taillePng(image)).toEqual({ largeur: 1024, hauteur: 1024 });
    }
  });
});
