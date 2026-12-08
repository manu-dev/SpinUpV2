// app/a-propos.tsx : écran « À propos » (nom et version de l'appli, état de la base).
// Choisi par Manu (Q4) comme unique deuxième écran de l'étape 1 : il prouve que la
// navigation marche sans créer d'onglets vides. Depuis la tâche 9, il affiche aussi la
// version de la base et la date de première ouverture : si cette date reste la même après
// avoir fermé puis rouvert l'appli, la base garde bien ses données. Le retour vers
// l'Accueil est géré par l'en-tête (flèche) et par le bouton retour d'Android, sans code ici.
//
// L'écran est coupé en deux : EcranAPropos lit la base (hooks), FicheAPropos se contente
// d'afficher ce qu'on lui donne. Ainsi la partie affichage se teste sans base ni rendu.

import Constants from 'expo-constants';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formaterDateFr, lireEtatBase, type EtatBase } from '../src/db';
import { colors, fontFamily, fontSize, lineHeight, spacing } from '../src/theme';

/** Où en est la lecture de la base : en cours, réussie ou en échec. */
export type LectureBase =
  | { statut: 'lecture' }
  | { statut: 'ok'; etat: EtatBase }
  | { statut: 'erreur' };

/**
 * Lit le nom et la version de l'appli dans sa configuration (app.config.ts).
 * Pourquoi la configuration plutôt qu'une valeur écrite ici ? La version y est déjà déclarée pour
 * l'APK (tâche 12) : la lire évite d'avoir deux numéros qui finiraient par diverger.
 * Reçoit : rien.
 * Renvoie : `{ nom, version }` ; « inconnue » si la configuration n'est pas lisible
 * (cas qui ne devrait pas arriver, mais l'écran ne doit jamais planter pour ça).
 */
export function lireInfosAppli(): { nom: string; version: string } {
  const config = Constants.expoConfig;
  return {
    nom: config?.name ?? 'Spin Up',
    version: config?.version ?? 'inconnue',
  };
}

/**
 * Prépare les deux lignes de texte sur la base, selon l'état de la lecture.
 * Pourquoi afficher « illisible » plutôt que planter ? C'est un écran d'information :
 * une erreur de lecture doit se voir, sans empêcher de revenir à l'Accueil.
 * Reçoit : l'état de la lecture de la base.
 * Renvoie : `[ligne version, ligne date]`.
 */
export function lignesBase(lecture: LectureBase): [string, string] {
  switch (lecture.statut) {
    case 'lecture':
      return ['Base de données : lecture…', 'Première ouverture : lecture…'];
    case 'erreur':
      return ['Base de données : illisible', 'Première ouverture : inconnue'];
    case 'ok': {
      const { version, premiereOuverture } = lecture.etat;
      const date = premiereOuverture ? formaterDateFr(premiereOuverture) : null;
      return [`Base de données : version ${version}`, `Première ouverture : ${date ?? 'inconnue'}`];
    }
  }
}

/**
 * Écran À propos : lit l'état de la base une fois à l'ouverture, puis l'affiche.
 * Reçoit : rien (expo-router l'affiche pour l'adresse « /a-propos »).
 * Renvoie : la fiche À propos.
 */
export default function EcranAPropos() {
  // La base est ouverte et migrée par SQLiteProvider (app/_layout.tsx) avant tout écran.
  const base = useSQLiteContext();
  const [lecture, setLecture] = useState<LectureBase>({ statut: 'lecture' });

  useEffect(() => {
    // Si Manu quitte l'écran avant la fin de la lecture, on n'écrit plus dans l'état.
    let actif = true;
    lireEtatBase(base)
      .then((etat) => actif && setLecture({ statut: 'ok', etat }))
      .catch(() => actif && setLecture({ statut: 'erreur' }));
    return () => {
      actif = false;
    };
  }, [base]);

  return <FicheAPropos lecture={lecture} />;
}

/**
 * Affichage de l'écran À propos, sans aucune lecture : tout vient des paramètres.
 * Reçoit : `lecture`, l'état de la lecture de la base.
 * Renvoie : le nom et la version de l'appli, puis l'état de la base, sur le fond de nuit.
 */
export function FicheAPropos({ lecture }: { lecture: LectureBase }) {
  const { nom, version } = lireInfosAppli();
  const [ligneVersionBase, ligneDate] = lignesBase(lecture);
  return (
    <View style={styles.container}>
      <Text style={styles.nom}>{nom}</Text>
      <Text style={styles.ligne}>Version {version}</Text>
      {/* Bloc séparé : l'état de la base est une information technique, à part de l'appli. */}
      <View style={styles.bloc}>
        <Text style={styles.ligne}>{ligneVersionBase}</Text>
        <Text style={styles.ligne}>{ligneDate}</Text>
      </View>
    </View>
  );
}

// Contenu aligné en haut à gauche, comme une fiche : l'en-tête porte déjà le titre de l'écran.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.sm,
    backgroundColor: colors.fond.nuit,
  },
  bloc: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  nom: {
    color: colors.texte.principal,
    fontFamily: fontFamily.titre,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
  },
  ligne: {
    color: colors.texte.secondaire,
    fontFamily: fontFamily.texte,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
});
