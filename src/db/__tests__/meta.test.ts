// Tests de la lecture de l'état de la base (tâche 9) : src/db/meta.ts.
// Comme pour les migrations, on utilise une vraie base SQLite en mémoire (node:sqlite),
// passée par le vrai moteur de migrations : on vérifie ainsi ce que l'écran À propos
// lira réellement sur le téléphone. La conservation de la date après fermeture complète
// d'Expo Go se vérifie, elle, sur le téléphone de Manu.

import { DatabaseSync } from 'node:sqlite';
import { appliquerMigrations, type BaseMigrable } from '../database';
import { formaterDateFr, lireEtatBase } from '../meta';

/**
 * Crée une base SQLite vide en mémoire qui se comporte comme celle d'expo-sqlite.
 * Reçoit : rien. Renvoie : la base, plus l'accès direct à SQLite pour préparer les cas.
 */
function creerBase(): BaseMigrable & { sqlite: DatabaseSync } {
  const sqlite = new DatabaseSync(':memory:');
  return {
    sqlite,
    async execAsync(sql) {
      sqlite.exec(sql);
    },
    async getFirstAsync<T>(sql: string) {
      return (sqlite.prepare(sql).get() ?? null) as T | null;
    },
    async withTransactionAsync(tache) {
      sqlite.exec('BEGIN');
      try {
        await tache();
        sqlite.exec('COMMIT');
      } catch (erreur) {
        sqlite.exec('ROLLBACK');
        throw erreur;
      }
    },
  };
}

describe('lireEtatBase', () => {
  // Cas nominal : après les migrations, version 1 et une date ISO de première ouverture.
  it('lit la version 1 et la date de première ouverture', async () => {
    const base = creerBase();
    await appliquerMigrations(base);

    const etat = await lireEtatBase(base);

    expect(etat.version).toBe(1);
    expect(etat.premiereOuverture).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  });

  // Critère de la tâche : rouvrir l'appli (nouveau passage des migrations) ne change pas la date.
  it('garde la même date quand les migrations repassent', async () => {
    const base = creerBase();
    await appliquerMigrations(base);
    base.sqlite.exec(
      "UPDATE meta SET valeur = '2026-01-02T03:04:05Z' WHERE cle = 'premiere_ouverture'",
    );

    await appliquerMigrations(base); // comme au démarrage suivant

    expect((await lireEtatBase(base)).premiereOuverture).toBe('2026-01-02T03:04:05Z');
  });

  // Cas limite : la ligne a disparu → date null, sans erreur.
  it('renvoie une date null si la ligne manque', async () => {
    const base = creerBase();
    await appliquerMigrations(base);
    base.sqlite.exec('DELETE FROM meta');

    expect(await lireEtatBase(base)).toEqual({ version: 1, premiereOuverture: null });
  });

  // Cas d'erreur : base sans table meta → l'erreur remonte (l'écran affiche « illisible »).
  it('lève une erreur si la table meta n\'existe pas', async () => {
    await expect(lireEtatBase(creerBase())).rejects.toThrow();
  });
});

describe('formaterDateFr', () => {
  // Cas nominal : date en français, à l'heure locale, minutes sur deux chiffres.
  // La date est construite en heure locale pour que le test marche dans tout fuseau.
  it('écrit la date en français à l\'heure locale', () => {
    const iso = new Date(2026, 11, 8, 14, 5).toISOString();

    expect(formaterDateFr(iso)).toBe('8 décembre 2026 à 14 h 05');
  });

  // Cas limites : premier jour de l'année à minuit, mois accentué.
  it('gère minuit et les mois accentués', () => {
    expect(formaterDateFr(new Date(2027, 0, 1, 0, 0).toISOString())).toBe('1 janvier 2027 à 0 h 00');
    expect(formaterDateFr(new Date(2027, 7, 15, 9, 30).toISOString())).toBe('15 août 2027 à 9 h 30');
  });

  // Cas d'erreur : chaîne qui n'est pas une date → null.
  it('renvoie null pour une date invalide', () => {
    expect(formaterDateFr('pas une date')).toBeNull();
  });
});
