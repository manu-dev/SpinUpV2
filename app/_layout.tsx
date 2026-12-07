// app/_layout.tsx : mise en page racine de l'appli (remplace l'ancien App.tsx).
// Avec expo-router, chaque fichier du dossier app/ est un écran, et ce fichier-ci les
// enveloppe tous. Il fait trois choses :
// 1. charger les polices du thème en gardant l'écran de lancement affiché (sinon le texte
//    apparaîtrait une fraction de seconde dans la police du système, voir tâche 6) ;
// 2. habiller la navigation aux couleurs de la charte (pas de bandeau blanc) ;
// 3. déclarer la pile d'écrans : Accueil, puis À propos par-dessus.
// La base SQLite s'y branchera à la tâche 8.

import { useFonts } from 'expo-font';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { fichiersPolices, optionsEcrans, themeNavigation } from '../src/theme';

// Appelé au chargement du module, donc avant le premier rendu : l'écran de lancement
// ne doit pas se fermer tout seul tant que les polices ne sont pas prêtes.
// Le `.catch` évite une erreur non gérée si l'écran de lancement est déjà fermé
// (rechargement à chaud pendant le développement) : ce n'est pas grave, on ignore.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * Mise en page racine, affichée autour de tous les écrans.
 * Reçoit : rien (expo-router l'appelle lui-même).
 * Renvoie : rien tant que les polices chargent (l'écran de lancement reste visible),
 * puis la pile de navigation habillée du thème.
 * Si le chargement des polices échoue, on affiche quand même l'appli avec la police
 * du système : mieux vaut une police de secours qu'une appli bloquée au démarrage.
 */
export default function MiseEnPageRacine() {
  const [policesChargees, erreurPolices] = useFonts(fichiersPolices);
  const pret = policesChargees || erreurPolices !== null;

  // Dès que l'appli peut s'afficher, on ferme l'écran de lancement.
  useEffect(() => {
    if (pret) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [pret]);

  if (!pret) {
    return null;
  }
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
