// src/db/meta.ts : lecture des informations générales de la base (table « meta »).
// Sert à l'écran À propos (tâche 9) : Manu y voit le numéro de version de la base et la
// date de première ouverture. Si cette date ne change pas après avoir fermé puis rouvert
// l'appli, c'est la preuve que la base est bien conservée sur le téléphone.
//
// Comme le moteur de migrations, ces fonctions reçoivent la base en paramètre (et non
// expo-sqlite directement) pour pouvoir être testées sur l'ordinateur.

import { lireVersion, type BaseLisible } from './database';

/** Ce que l'écran À propos affiche au sujet de la base. */
export interface EtatBase {
  /** Numéro de version de la base (PRAGMA user_version) : celui de la dernière migration. */
  version: number;
  /** Date de première ouverture au format ISO 8601 (UTC), ou null si elle est absente. */
  premiereOuverture: string | null;
}

/** Noms des mois en français, pour un affichage lisible sans dépendre d'Intl. */
const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
] as const;

/**
 * Lit la version de la base et la date de première ouverture.
 * Reçoit : la base (déjà migrée par initialiserBase au démarrage).
 * Renvoie : l'état de la base. La date vaut null si la ligne manque, ce qui ne devrait pas
 * arriver (la migration 1 l'écrit), mais l'écran ne doit pas planter pour autant.
 */
export async function lireEtatBase(base: BaseLisible): Promise<EtatBase> {
  const version = await lireVersion(base);
  // Clé écrite en dur : c'est une constante du code, jamais une saisie de l'utilisateur.
  const ligne = await base.getFirstAsync<{ valeur: string }>(
    "SELECT valeur FROM meta WHERE cle = 'premiere_ouverture'",
  );
  return { version, premiereOuverture: ligne?.valeur ?? null };
}

/**
 * Met une date ISO en français lisible, à l'heure du téléphone : « 8 décembre 2026 à 14 h 05 ».
 * Pourquoi pas toLocaleDateString ? Le moteur JavaScript d'Android (Hermes) ne garantit pas
 * toutes les langues ; un format écrit à la main donne le même résultat partout.
 * La base stocke l'heure en UTC ; la conversion vers l'heure locale se fait ici, à
 * l'affichage seulement, pour que la valeur enregistrée ne dépende jamais du fuseau.
 * Reçoit : une date au format ISO 8601.
 * Renvoie : la date lisible, ou null si la chaîne n'est pas une date valide.
 */
export function formaterDateFr(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${date.getDate()} ${MOIS[date.getMonth()]} ${date.getFullYear()} à ${date.getHours()} h ${minutes}`;
}
