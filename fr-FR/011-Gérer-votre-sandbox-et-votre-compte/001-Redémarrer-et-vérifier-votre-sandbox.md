# Redémarrer et vérifier votre sandbox

Utilisez ces commandes lorsque votre sandbox ou son navigateur ne répond plus. Une cause fréquente est le manque de mémoire ; la section suivante explique comment vérifier le processeur (CPU), la mémoire et le stockage.

## Redémarrer une sandbox ou son navigateur

Ouvrez **Sandbox → ⋮ → Redémarrer la sandbox** (Restart Sandbox).

![Menu de la sandbox avec Redémarrer la sandbox (Restart Sandbox) mis en évidence](images/restart-menu.webp)

- Si un assistant ou la page d'accueil est bloqué, laissez **Forcer le redémarrage** (Force restart) décoché. Seuls les assistants et la page d'accueil redémarrent ; le navigateur et les bases de données continuent de tourner.
- Si toute la sandbox est figée, cochez **Forcer le redémarrage** (Force restart). Cela redémarre toute la sandbox, y compris le navigateur et les bases de données, prend environ 3 à 5 minutes et peut entraîner la perte des travaux non enregistrés.

Cliquez sur **Confirmer** (Confirm) et attendez que l'état revienne à **Prêt** (Ready).

![Fenêtre Redémarrer la sandbox (Restart Sandbox) avec Forcer le redémarrage (Force restart) coché, l'avertissement et le bouton Confirmer (Confirm) mis en évidence](images/restart-confirm.webp)

Si seul le navigateur partagé doit être relancé (ou si vous souhaitez libérer de la mémoire dans la sandbox), utilisez **Sandbox → ⋮ → Fermer le navigateur** (Close Browser) ou **Démarrer le navigateur** (Start Browser) sans redémarrer toute la sandbox. Lorsque vous mettez une sandbox hors service, utilisez **Sauvegarder et supprimer** (Back Up and Delete) pour créer d'abord un instantané de ce que vous souhaitez conserver.

## Vérifier le CPU, la mémoire et le stockage en direct

Ouvrez **Sandbox → ⋮ → Moniteur de ressources** (Resource monitor) et basculez entre **10 min**, **1 heure** (1 hour), **24 heures** (24 hours) et **3 jours** (3 days). Survolez le graphique pour lire les horodatages exacts, cliquez sur **Actualiser** (Refresh, ↻) pour obtenir les dernières mesures, ou cliquez sur l'identifiant de la sandbox à côté des plages horaires pour le copier. L'utilisation disque des worktrees s'affiche également directement sur chaque ligne **Worktree** dépliée.

Si la pression sur le CPU, la mémoire ou le stockage reste élevée, choisissez davantage d'**Unités de calcul** (Compute units) dans [Compte → Changer de forfait](003-Changer-ou-annuler-votre-forfait.md?context=tutorial&mode=preview), [sauvegardez la sandbox actuelle](../012-Sauvegarde-restauration-et-maintenance/001-Sauvegarder-une-sandbox.md?context=tutorial&mode=preview), puis créez une nouvelle sandbox avec cette capacité plus importante.

![Fenêtre Moniteur de ressources (Resource monitor) avec les onglets de plage temporelle mis en évidence](images/resource-monitor.webp)
