# Consulter les journaux et gérer les tâches

Ouvrez **Sandbox → ⋮ → Tâches planifiées → Afficher et gérer**, sélectionnez votre assistant et cliquez sur le nom d'une tâche pour voir ce qu'elle a exécuté et pourquoi.

## Examiner les résultats et les journaux d'exécution

Le panneau d'historique s'ouvre sur le **Prompt** ou le **Script** de la tâche, suivi des exécutions passées. Une activité non lue affiche une pastille sur la ligne de la tâche ainsi que sur le menu **⋮** de la sandbox.

**Résultat de l'exécution** (Run Result) affiche la réponse de votre assistant pour cette exécution.

**Paramètres d'exécution détaillés** (Detailed run parameters) déplie les informations techniques de l'exécution, et **Processus de réflexion** vous permet de consulter **Utilisation des outils**, **Métadonnées**, **Raisonnement de l'IA** ou l'enregistrement complet lorsqu'il est disponible.

**Exécution silencieuse** apparaît lorsqu'une vérification s'exécute comme prévu, ne trouve rien de nouveau à signaler et n'envoie pas de notification.

**Exécutions en échec** consignent le moment où la tâche s'est lancée et ce qui a échoué. Demandez à votre assistant dans le chat d'ajuster la tâche, puis vérifiez l'exécution suivante.

![Résultat de l'exécution terminée d'Evening reminder avec Paramètres d'exécution détaillés (Detailed run parameters) mis en évidence](images/evening-reminder-run-result.webp)

![Détails d'exécution dépliés avec les champs silent et success mis en évidence](images/run-details-silent-and-success.webp)

## Suspendre, surveiller ou nettoyer les tâches

Ouvrez le menu **⋮** d'une ligne de tâche (ou utilisez l'indicateur de lecture à côté de la ligne) pour la gérer :

![Menu d'une ligne de tâche avec Suspendre la tâche (Pause task) mis en évidence](images/task-menu-pause-task.webp)

| Contrôle | Rôle |
|---|---|
| **Suspendre la tâche** (Pause task) / **Reprendre la tâche** | Arrête ou relance les prochaines exécutions planifiées. Activez **Inclure les tâches arrêtées** (Include Stopped Tasks) pour afficher les tâches en pause. Les tâches ponctuelles terminées ne peuvent pas être reprises : demandez-en plutôt une nouvelle à votre assistant. |
| **Surveiller la tâche** (Watch task) / **Ne plus surveiller** (Unwatch task) | Active ou arrête l'enregistrement des nouvelles mises à jour d'exécution dans ce panneau. Ne plus surveiller **n'arrête pas** la planification, et les journaux précédents restent disponibles. |
| **Marquer comme lu** / **Marquer comme non lu** | Cliquez sur le cercle à côté d'une ligne pour basculer sa pastille non lue sans ouvrir le panneau, ou cliquez sur **Tout marquer comme lu** (Mark all as read) en haut pour effacer toutes les pastilles non lues de cet assistant. |
| **Supprimer la tâche** (Delete task) | Supprime définitivement la tâche planifiée après confirmation de son nom. |

![Liste des tâches avec le cercle de lecture à côté d'une ligne et le bouton Tout marquer comme lu (Mark all as read) mis en évidence](images/task-read-circle-and-mark-all.webp)

![Menu d'une tâche non surveillée avec Surveiller la tâche (Watch task) mis en évidence](images/task-menu-watch-task.webp)

Cliquez sur **Actualiser** (Refresh) dès que vous modifiez des tâches depuis le chat afin que la liste reflète l'état le plus récent.

Chapitre suivant : [Personnaliser vos assistants](../005-Personnaliser-vos-assistants/001-Créer-un-assistant-et-lui-donner-un-rôle.md?context=tutorial&mode=preview).
