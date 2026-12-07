// src/db/index.ts : point d'entrée du dossier « db ».
// Ce dossier contient tout ce qui touche à la base SQLite locale (expo-sqlite) :
// ouverture de la base, migrations (évolutions du schéma) et, plus tard, accès aux données.
// On le centralise ici pour que les écrans ne contiennent jamais de requête SQL.

export { appliquerMigrations, initialiserBase, lireVersion, NOM_BASE } from './database';
export type { BaseLisible, BaseMigrable, BilanMigrations } from './database';
export { formaterDateFr, lireEtatBase } from './meta';
export type { EtatBase } from './meta';
export { migrations } from './migrations';
export type { Migration } from './migrations';
