// app/_layout.tsx : mise en page racine de l'appli (remplace l'ancien App.tsx).
// Avec expo-router, chaque fichier du dossier app/ est un écran, et ce fichier-ci les
// enveloppe tous. Il fait quatre choses :
// 1. charger les polices du thème en gardant l'écran de lancement affiché (sinon le texte
//    apparaîtrait une fraction de seconde dans la police du système, voir tâche 6) ;
// 2. ouvrir la base SQLite et appliquer les migrations manquantes (tâche 8), avant
//    d'afficher le moindre écran, pour qu'aucun écran ne lise une base pas encore prête ;
// 3. habiller la navigation aux couleurs de la charte (pas de bandeau blanc) ;
// 4. déclarer la pile d'écrans : Accueil, puis À propos par-dessus.

import { useFonts } from 'expo-font';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { initialiserBase, NOM_BASE } from '../src/db';
import { fichiersPolices, optionsEcrans, themeNavigation } from '../src/theme';

// Appelé au chargement du module, donc avant le premier rendu : l'écran de lancement
// ne doit pas se fermer tout seul tant que les polices et la base ne sont pas prêtes.
// Le `.catch` évite une erreur non gérée si l'écran de lancement est déjà fermé
// (rechargement à chaud pendant le développement) : ce n'est pas grave, on ignore.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * Appelée si l'ouverture de la base ou une migration échoue.
 * Pourquoi relancer l'erreur au lieu de continuer sans base ? Les écrans des étapes
 * suivantes liront et écriront les données de Manu : mieux vaut un message d'erreur
 * visible (écran rouge en développement) qu'une appli qui fait semblant de marcher.
 * Grâce aux transactions, la base n'est pas abîmée et la migration sera retentée au
 * prochain démarrage. On ferme d'abord l'écran de lancement pour que l'erreur se voie.
 * Reçoit : l'erreur transmise par SQLiteProvider.
 * Renvoie : rien (relance l'erreur).
 */
function surErreurBase(erreur: Error): void {
  SplashScreen.hideAsync().catch(() => undefined);
  throw erreur;
}

/**
 * Mise en page racine, affichée autour de tous les écrans.
 * Reçoit : rien (expo-router l'appelle lui-même).
 * Renvoie : rien tant que les polices chargent (l'écran de lancement reste visible),
 * puis la base de données et la pile de navigation.
 * Si le chargement des polices échoue, on affiche quand même l'appli avec la police
 * du système : mieux vaut une police de secours qu'une appli bloquée au démarrage.
 */
export default function MiseEnPageRacine() {
  const [policesChargees, erreurPolices] = useFonts(fichiersPolices);
  const policesPretes = policesChargees || erreurPolices !== null;

  if (!policesPretes) {
    return null;
  }
  // SQLiteProvider n'affiche ses enfants qu'une fois la base ouverte et initialiserBase
  // terminée : la navigation n'apparaît donc qu'avec une base à jour.
  return (
    <SQLiteProvider databaseName={NOM_BASE} onInit={initialiserBase} onError={surErreurBase}>
      <Navigation />
    </SQLiteProvider>
  );
}

/**
 * Pile de navigation habillée du thème. Elle n'est rendue que lorsque polices et base
 * sont prêtes : c'est donc le bon moment pour fermer l'écran de lancement.
 * Reçoit : rien. Renvoie : la pile d'écrans et la barre d'état.
 */
function Navigation() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
  }, []);

  return (
    <ThemeProvider value={themeNavigation}>
      <Stack screenOptions={optionsEcrans}>
        {/* L'accueil affiche déjà son grand titre : un en-tête en plus ferait doublon. */}
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Accueil' }} />
        <Stack.Screen name="a-propos" options={{ title: 'À propos' }} />
      </Stack>
      {/* « light » : l'appli est toujours en thème sombre (réponse de Manu à Q8). */}
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
