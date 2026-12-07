// src/db/database.ts : ouverture de la base SQLite locale et moteur de migrations.
// Au démarrage, l'appli ouvre le fichier « spinup.db » (via SQLiteProvider dans
// app/_layout.tsx), lit son numéro de version (PRAGMA user_version, un entier rangé dans
// l'en-tête du fichier, qui vaut 0 pour une base neuve) puis applique seulement les
// migrations manquantes de src/db/migrations.ts.
//
// Le moteur ne dépend pas d'expo-sqlite : il reçoit la base en paramètre sous la forme
// d'une petite interface (BaseMigrable). Cela permet de le tester sur l'ordinateur avec
// une autre base SQLite, sans téléphone.

import { migrations as migrationsAppli, type Migration } from './migrations';

/** Nom du fichier de la base sur le téléphone. Ne jamais le changer : ce serait une base vide. */
export const NOM_BASE = 'spinup.db';

/**
 * Le strict nécessaire dont le moteur a besoin. La base d'expo-sqlite (SQLiteDatabase)
 * le fournit telle quelle ; les tests fournissent leur propre version.
 */
export interface BaseMigrable {
  /** Exécute une ou plusieurs instructions SQL sans rien renvoyer. */
  execAsync(sql: string): Promise<void>;
  /** Exécute une requête et renvoie la première ligne (ou null s'il n'y en a pas). */
  getFirstAsync<T>(sql: string): Promise<T | null>;
  /** Exécute la tâche dans une transaction : tout est validé, ou tout est annulé en cas d'erreur. */
  withTransactionAsync(tache: () => Promise<void>): Promise<void>;
}

/** Une base dont on ne fait que lire (écran À propos, tâche 9) : la lecture seule suffit. */
export type BaseLisible = Pick<BaseMigrable, 'getFirstAsync'>;

/** Ce que le moteur a fait, pour les tests et pour un éventuel affichage. */
export interface BilanMigrations {
  /** Version de la base avant le passage du moteur. */
  versionAvant: number;
  /** Version de la base après le passage du moteur. */
  versionApres: number;
  /** Numéros des migrations appliquées pendant ce passage, dans l'ordre. */
  appliquees: number[];
}

/**
 * Vérifie que la liste des migrations est bien numérotée 1, 2, 3… sans trou ni doublon.
 * Pourquoi : une erreur de numérotation ferait sauter ou rejouer une migration sur le
 * téléphone ; mieux vaut la détecter tout de suite (et dans les tests) que l'appliquer.
 * Reçoit : la liste des migrations.
 * Renvoie : rien ; lève une erreur explicite si la numérotation est fausse.
 */
export function verifierMigrations(liste: readonly Migration[]): void {
  liste.forEach((migration, index) => {
    const attendu = index + 1;
    if (migration.version !== attendu) {
      throw new Error(
        `Migrations mal numérotées : la position ${attendu} porte le numéro ${migration.version}.`,
      );
    }
  });
}

/**
 * Lit le numéro de version actuel de la base.
 * Reçoit : la base (la lecture seule suffit).
 * Renvoie : la valeur de PRAGMA user_version (0 pour une base neuve).
 */
export async function lireVersion(base: BaseLisible): Promise<number> {
  const ligne = await base.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  return ligne?.user_version ?? 0;
}

/**
 * Applique, dans l'ordre, les migrations que la base n'a pas encore reçues.
 * Chaque migration tourne dans sa propre transaction, qui contient aussi la mise à jour du
 * numéro de version : si une instruction échoue, SQLite annule toute la migration et le
 * numéro reste l'ancien. La base n'est donc jamais « à moitié migrée », et la migration
 * sera retentée au prochain démarrage. Les migrations précédentes, déjà validées, restent.
 * Si la base est plus récente que l'appli (ancienne version de l'APK réinstallée), on ne
 * touche à rien : on ne sait pas défaire une migration sans risquer de perdre des données.
 * Reçoit : la base, et la liste des migrations (par défaut celle de l'appli ; les tests en
 * passent d'autres).
 * Renvoie : le bilan (version avant, version après, migrations appliquées).
 * Lève : l'erreur SQL de la migration qui a échoué (les suivantes ne sont pas tentées).
 */
export async function appliquerMigrations(
  base: BaseMigrable,
  liste: readonly Migration[] = migrationsAppli,
): Promise<BilanMigrations> {
  verifierMigrations(liste);
  const versionAvant = await lireVersion(base);
  const appliquees: number[] = [];

  for (const migration of liste) {
    if (migration.version <= versionAvant) {
      continue; // déjà reçue lors d'un démarrage précédent : on ne la rejoue jamais
    }
    await base.withTransactionAsync(async () => {
      await base.execAsync(migration.sql);
      // PRAGMA n'accepte pas de paramètre lié ; la valeur est un entier vérifié plus haut
      // par verifierMigrations, donc sans risque d'injection.
      await base.execAsync(`PRAGMA user_version = ${migration.version}`);
    });
    appliquees.push(migration.version);
  }

  return { versionAvant, versionApres: await lireVersion(base), appliquees };
}

/**
 * Préparation de la base à chaque ouverture, appelée par SQLiteProvider (prop onInit)
 * avant d'afficher les écrans.
 * Reçoit : la base ouverte.
 * Renvoie : rien (une promesse résolue quand la base est prête).
 */
export async function initialiserBase(base: BaseMigrable): Promise<void> {
  // Réglages de connexion, à refaire à chaque ouverture (ils ne sont pas enregistrés dans
  // le fichier) et hors transaction (SQLite les ignore ou les refuse à l'intérieur) :
  // - WAL : écritures plus sûres si l'appli est fermée brutalement, lectures non bloquées ;
  // - foreign_keys : SQLite ne vérifie les liens entre tables que si on le demande ; utile
  //   dès que les étapes suivantes relieront séances, exercices, etc.
  await base.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  await appliquerMigrations(base);
}
