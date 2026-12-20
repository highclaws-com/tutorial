# Exécuter une tâche une fois

Les tâches planifiées vous permettent de demander à votre assistant de s'occuper de quelque chose plus tard — ou selon un calendrier précis — même lorsque votre navigateur est fermé. Par défaut, les tâches utilisent la **livraison locale**, qui conserve la réponse de votre assistant dans le panneau **Tâches planifiées** de la console plutôt que de l'envoyer dans une application de messagerie.

## Planifier un rappel ponctuel

1. Ouvrez votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) et envoyez ce prompt :

> Dans deux minutes, exécute une tâche unique appelée Evening reminder avec trois idées rapides pour un dîner détente ce soir. Conserve le résultat dans Tâches planifiées.

Attendez que l'assistant réponde pour confirmer que la tâche planifiée a bien été créée — sinon elle risque de ne pas encore apparaître dans la liste tant qu'il travaille dessus.

2. Dans **Sandbox**, ouvrez **Sandbox → ⋮ → Tâches planifiées → Afficher et gérer** (Scheduled Tasks → View & Manage).

![Sous-menu Tâches planifiées (Scheduled Tasks) avec Afficher et gérer (View & Manage) mis en évidence](images/scheduled-tasks-view-and-manage.webp)

3. Cliquez sur le bouton d'avatar d'assistant avec les deux flèches (⇄) en haut à droite du panneau, puis choisissez dans le menu l'assistant auquel vous avez écrit, par exemple **Assistant_par_défaut** (Default_Assistant).

![En-tête de Tâches planifiées avec le bouton de changement d'assistant mis en évidence et son menu affichant Assistant_par_défaut (Default_Assistant)](images/scheduled-tasks-switch-assistant.webp)

4. Vérifiez que **Evening reminder** apparaît avec son heure prévue dans la colonne **Exécution** (Run) ; cliquez sur **Actualiser** (Refresh) si la tâche n'apparaît pas encore.

![Liste des tâches planifiées avec Evening reminder et le bouton Actualiser (Refresh) mis en évidence](images/scheduled-evening-reminder-and-refresh.webp)

## Consulter l'exécution terminée

Une fois les deux minutes écoulées, cliquez sur **Actualiser**. Les tâches uniques quittent la liste active dès qu'elles se terminent : activez donc **Inclure les tâches arrêtées** (Include Stopped Tasks) pour afficher les tâches terminées ou en pause.

![Liste des tâches planifiées avec Inclure les tâches arrêtées (Include Stopped Tasks) et l'état Terminé (Completed) mis en évidence](images/include-stopped-tasks-and-completed.webp)

Une fois **Inclure les tâches arrêtées** activé, **Evening reminder** indique **exécutée 1 fois** (ran 1 time) et **Terminé** (Completed). Cliquez sur **Evening reminder** pour lire les idées de dîner sous **Résultat de l'exécution**.
