# Planifier des tâches récurrentes

Une fois que vous avez essayé une [tâche ponctuelle](001-Exécuter-une-tâche-une-fois.md?context=tutorial&mode=preview), vous pouvez configurer des tâches qui se répètent chaque jour ou chaque semaine.

## Définir d'abord le fuseau horaire de votre sandbox

Ouvrez **Sandbox → ⋮ → Tâches planifiées → Définir le fuseau horaire** (Set Timezone), sélectionnez votre ville ou région sous **Fuseau horaire** (Timezone) et cliquez sur **Confirmer** (Confirm). Les tâches planifiées et le navigateur partagé utilisent tous deux cette horloge.

![Boîte de dialogue Définir le fuseau horaire (Set Timezone) avec le sélecteur de fuseau horaire et le bouton Confirmer (Confirm) mis en évidence](images/set-timezone-select-and-confirm.webp)

## Créer un calendrier récurrent

Indiquez à votre assistant le nom de la tâche, sa fréquence d'exécution et tout ce dont il a besoin (par exemple le dossier à lire ou dans lequel enregistrer) :

> Chaque samedi à 9 h 00, exécute une tâche appelée Weekend ideas qui propose trois idées d'activités ou de recettes pour le week-end. Conserve le résultat dans Tâches planifiées.

Attendez que l'assistant confirme que la tâche est planifiée, puis ouvrez **Sandbox → ⋮ → Tâches planifiées → Afficher et gérer** pour la vérifier. Les tâches récurrentes affichent la prochaine exécution ainsi que la fréquence — par exemple **À 09:00, uniquement le samedi** (At 09:00, only on Saturday) — et restent à l'état **Planifié** (Scheduled) entre deux exécutions.

![Ligne Weekend ideas avec la prochaine exécution, la fréquence de répétition et l'état Planifié (Scheduled) mis en évidence](images/weekend-ideas-next-run-and-state.webp)

## Recevoir les résultats automatiquement via une application de messagerie

Les tâches planifiées ne peuvent pas vous envoyer de notifications dans le navigateur web. Si vous conservez les résultats dans **Afficher et gérer**, ils y restent enregistrés jusqu'à ce que vous ouvriez le panneau pour les consulter.

Pour qu'une tâche planifiée vous envoie automatiquement ses résultats, vous devez d'abord connecter et associer au moins une [application de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview) avec une destination configurée. Une fois la connexion établie, vous pouvez demander à l'assistant d'envoyer les résultats directement dans le chat :

> Mets à jour la tâche Weekend ideas pour que chaque exécution du samedi envoie son résultat dans ma discussion Telegram.

Vous pouvez aussi demander directement depuis une conversation de messagerie que les futurs résultats planifiés soient renvoyés dans ce même salon.

Si vous souhaitez choisir librement le canal qui reçoit les mises à jour planifiées, évitez de restreindre les canaux lors de la configuration :

- Dans les paramètres du bot de votre application de messagerie, vérifiez que le bot est invité dans les canaux souhaités et dispose des autorisations pour voir les salons et envoyer des messages (par exemple **Voir les salons** et **Envoyer des messages** sur Discord).
- Sous **Options avancées** dans le formulaire du connecteur, laissez **Canaux autorisés** (Discord) ou **Canaux surveillés** (Buzz) vide afin que l'assistant puisse répondre dans n'importe quel canal qu'il rejoint. Définir **Canal d'accueil** choisit simplement une destination par défaut et ne vous limite pas à un seul canal.
