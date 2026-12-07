// src/db/migrations.ts : liste ordonnée des évolutions du schéma de la base SQLite.
// Pourquoi des migrations numérotées ? La base vit sur le téléphone de Manu et contient
// ses données réelles (séances, XP…). On ne peut jamais la recréer à vide : chaque étape
// qui a besoin d'une nouvelle table ajoute une migration à la fin de cette liste, et le
// moteur (src/db/database.ts) n'applique que celles que la base n'a pas encore reçues.
//
// Règles à respecter pour toute nouvelle migration :
// - l'ajouter À LA FIN, avec le numéro suivant (1, 2, 3… sans trou) ;
// - ne JAMAIS modifier ni supprimer une migration déjà livrée sur le téléphone : elle a
//   déjà été jouée, la changer ne servirait à rien et créerait deux schémas différents ;
// - ne jamais effacer de données (pas de DROP TABLE sur des données de Manu) : pour
//   changer une table, en créer une nouvelle et y recopier les données.

/** Une évolution du schéma : son numéro, une phrase qui l'explique et le SQL à exécuter. */
export interface Migration {
  /** Numéro de version atteint après cette migration (1 pour la première). */
  version: number;
  /** Explication en français, pour le journal et les relectures. */
  description: string;
  /** Instructions SQL (plusieurs autorisées, séparées par des points-virgules). */
  sql: string;
}

/**
 * Toutes les migrations de l'appli, dans l'ordre.
 * Le numéro de version de la base (PRAGMA user_version) correspond toujours au numéro
 * de la dernière migration appliquée.
 */
export const migrations: readonly Migration[] = [
  {
    version: 1,
    description:
      'Table « meta » (clé, valeur) pour les informations générales de la base, ' +
      'avec la date de première ouverture de l\'appli.',
    // La date est calculée par SQLite lui-même (heure UTC, format ISO 8601) : la migration
    // reste du SQL pur, et la date est écrite dans la même transaction que la table.
    // « OR IGNORE » : par prudence, ne jamais écraser une date déjà présente.
    sql: `
      CREATE TABLE IF NOT EXISTS meta (
        cle TEXT PRIMARY KEY NOT NULL,
        valeur TEXT NOT NULL
      );
      INSERT OR IGNORE INTO meta (cle, valeur)
        VALUES ('premiere_ouverture', strftime('%Y-%m-%dT%H:%M:%SZ', 'now'));
    `,
  },
];
