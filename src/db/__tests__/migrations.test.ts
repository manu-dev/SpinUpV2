// Tests du moteur de migrations (tâche 8) : src/db/database.ts et src/db/migrations.ts.
// Pourquoi une vraie base SQLite et pas une simple imitation ? Le point délicat est
// l'annulation d'une migration en erreur : seule une vraie base prouve que la transaction
// annule bien les tables créées ET le numéro de version. On utilise donc le module SQLite
// intégré à Node.js (node:sqlite), en mémoire, enveloppé pour ressembler à la base
// d'expo-sqlite (interface BaseMigrable). Le fonctionnement sur le téléphone, lui, se
// vérifie dans Expo Go.

import { DatabaseSync } from 'node:sqlite';
import {
  appliquerMigrations,
  initialiserBase,
  lireVersion,
  verifierMigrations,
  type BaseMigrable,
} from '../database';
import { migrations, type Migration } from '../migrations';

/** Base de test : l'interface du moteur, plus l'accès direct à SQLite et le journal SQL. */
interface BaseDeTest extends BaseMigrable {
  sqlite: DatabaseSync;
  /** Toutes les instructions passées à execAsync, dans l'ordre. */
  journal: string[];
}

/**
 * Crée une base SQLite vide en mémoire qui se comporte comme celle d'expo-sqlite.
 * Reçoit : rien. Renvoie : la base de test.
 */
function creerBase(): BaseDeTest {
  const sqlite = new DatabaseSync(':memory:');
  const journal: string[] = [];
  return {
    sqlite,
    journal,
    async execAsync(sql) {
      journal.push(sql.trim());
      sqlite.exec(sql);
    },
    async getFirstAsync<T>(sql: string) {
      return (sqlite.prepare(sql).get() ?? null) as T | null;
    },
    // Même contrat qu'expo-sqlite : BEGIN, puis COMMIT si tout va bien, ROLLBACK sinon.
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

/**
 * Liste les tables créées dans la base (hors tables internes de SQLite).
 * Reçoit : la base de test. Renvoie : les noms des tables, triés.
 */
function tables(base: BaseDeTest): string[] {
  return (
    base.sqlite
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
      .all() as { name: string }[]
  ).map((ligne) => ligne.name);
}

/** Deux migrations de test simples, en plus des vraies migrations de l'appli. */
const migration2: Migration = {
  version: 2,
  description: 'Table de test « seance ».',
  sql: 'CREATE TABLE seance (id INTEGER PRIMARY KEY, duree INTEGER NOT NULL);',
};
const migration3: Migration = {
  version: 3,
  description: 'Table de test « exercice ».',
  sql: 'CREATE TABLE exercice (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);',
};

describe('migrations de l\'appli', () => {
  // La numérotation 1, 2, 3… sans trou est la condition pour ne rien sauter ni rejouer.
  it('sont numérotées à partir de 1, sans trou ni doublon', () => {
    expect(() => verifierMigrations(migrations)).not.toThrow();
    expect(migrations[0].version).toBe(1);
  });

  // Une liste mal numérotée est refusée avant de toucher à la base.
  it('une liste mal numérotée est refusée sans modifier la base', async () => {
    const base = creerBase();

    await expect(appliquerMigrations(base, [migrations[0], migration3])).rejects.toThrow(
      /mal numérotées/,
    );
    expect(await lireVersion(base)).toBe(0);
    expect(tables(base)).toEqual([]);
  });
});

describe('moteur de migrations', () => {
  // Critère 1 : base neuve → toutes les migrations sont appliquées, dans l'ordre.
  it('base neuve : applique toutes les migrations dans l\'ordre', async () => {
    const base = creerBase();
    const liste = [...migrations, migration2, migration3];

    const bilan = await appliquerMigrations(base, liste);

    expect(bilan).toEqual({ versionAvant: 0, versionApres: 3, appliquees: [1, 2, 3] });
    expect(tables(base)).toEqual(['exercice', 'meta', 'seance']);
    // L'ordre réel d'exécution : chaque migration, suivie de son numéro de version.
    const versions = base.journal.filter((sql) => sql.startsWith('PRAGMA user_version'));
    expect(versions).toEqual([
      'PRAGMA user_version = 1',
      'PRAGMA user_version = 2',
      'PRAGMA user_version = 3',
    ]);
  });

  // Critère 2 : base déjà à jour → rien n'est rejoué.
  it('base déjà à jour : ne rejoue rien', async () => {
    const base = creerBase();
    await appliquerMigrations(base);
    base.journal.length = 0;

    const bilan = await appliquerMigrations(base);

    expect(bilan).toEqual({ versionAvant: 1, versionApres: 1, appliquees: [] });
    expect(base.journal).toEqual([]);
  });

  // Critère 3 : base en version 1 et une migration 2 ajoutée → seule la 2 est appliquée,
  // et les données déjà présentes sont conservées.
  it('base en version 1 + nouvelle migration 2 : applique seulement la 2', async () => {
    const base = creerBase();
    await appliquerMigrations(base);
    const dateAvant = base.sqlite
      .prepare("SELECT valeur FROM meta WHERE cle = 'premiere_ouverture'")
      .get();
    base.journal.length = 0;

    const bilan = await appliquerMigrations(base, [...migrations, migration2]);

    expect(bilan).toEqual({ versionAvant: 1, versionApres: 2, appliquees: [2] });
    expect(base.journal).toEqual([migration2.sql, 'PRAGMA user_version = 2']);
    expect(
      base.sqlite.prepare("SELECT valeur FROM meta WHERE cle = 'premiere_ouverture'").get(),
    ).toEqual(dateAvant);
  });

  // Critère 4 : une migration en erreur ne laisse pas la base à moitié modifiée.
  it('migration en erreur : rien n\'est gardé de cette migration, la version ne bouge pas', async () => {
    const base = creerBase();
    await appliquerMigrations(base);
    // Première instruction valide, seconde fautive : sans transaction, la table « partielle »
    // resterait dans la base.
    const migrationFautive: Migration = {
      version: 2,
      description: 'Migration volontairement cassée.',
      sql: 'CREATE TABLE partielle (id INTEGER); INSERT INTO table_inexistante VALUES (1);',
    };

    await expect(appliquerMigrations(base, [...migrations, migrationFautive])).rejects.toThrow();

    expect(await lireVersion(base)).toBe(1);
    expect(tables(base)).toEqual(['meta']);
    // La migration 3 qui suit n'est pas tentée tant que la 2 échoue.
    await expect(
      appliquerMigrations(base, [...migrations, migrationFautive, migration3]),
    ).rejects.toThrow();
    expect(tables(base)).not.toContain('exercice');
  });

  // Une fois la migration corrigée, elle passe au démarrage suivant : rien n'est bloqué.
  it('après correction, la migration en échec est appliquée normalement', async () => {
    const base = creerBase();
    const fautive: Migration = { ...migration2, sql: 'CREATE TABLE seance (' };
    await expect(appliquerMigrations(base, [...migrations, fautive])).rejects.toThrow();
    // La migration 1, déjà validée, est conservée même si la 2 a échoué.
    expect(await lireVersion(base)).toBe(1);

    const bilan = await appliquerMigrations(base, [...migrations, migration2]);

    expect(bilan.appliquees).toEqual([2]);
    expect(tables(base)).toEqual(['meta', 'seance']);
  });

  // Une base plus récente que l'appli (ancien APK réinstallé) n'est jamais modifiée.
  it('base plus récente que l\'appli : ne touche à rien', async () => {
    const base = creerBase();
    base.sqlite.exec('PRAGMA user_version = 5');

    const bilan = await appliquerMigrations(base);

    expect(bilan).toEqual({ versionAvant: 5, versionApres: 5, appliquees: [] });
    expect(tables(base)).toEqual([]);
  });
});

describe('migration 1 et initialisation', () => {
  // La migration 1 crée la table meta et enregistre la date de première ouverture.
  it('enregistre la date de première ouverture au format ISO (UTC)', async () => {
    const base = creerBase();

    await appliquerMigrations(base);

    const ligne = base.sqlite
      .prepare("SELECT valeur FROM meta WHERE cle = 'premiere_ouverture'")
      .get() as { valeur: string };
    expect(ligne.valeur).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    // La date est bien « maintenant » (à une minute près).
    expect(Math.abs(Date.parse(ligne.valeur) - Date.now())).toBeLessThan(60_000);
  });

  // initialiserBase (appelée par SQLiteProvider) règle la connexion puis migre la base.
  it('initialiserBase active les clés étrangères et met la base à jour', async () => {
    const base = creerBase();

    await initialiserBase(base);

    expect(base.sqlite.prepare('PRAGMA foreign_keys').get()).toEqual({ foreign_keys: 1 });
    expect(await lireVersion(base)).toBe(migrations.length);
  });
});
