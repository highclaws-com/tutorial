# Sauvegarder une sandbox

Votre espace de travail est sauvegardé sur deux niveaux : la **Sauvegarde de fichiers** (File Backup) archive tous les worktrees avec les instantanés, et les **instantanés de ressources** enregistrent vos assistants et les connexions du navigateur dans le stockage de sauvegarde de la sandbox. Vous pouvez exécuter les deux pendant que votre sandbox reste en ligne.

## Tout archiver avec la Sauvegarde de fichiers

Pour sauvegarder vos fichiers sans rien supprimer, ouvrez **Worktree → ⋮ → Sauvegarder les fichiers** (Back Up Files) et cliquez sur **Nouvelle sauvegarde** (New Backup). Pour archiver toute la sandbox puis la supprimer, utilisez la boîte de dialogue **Sauvegarder et supprimer** (Back Up and Delete). Elle vous fait d'abord passer par les instantanés de vos assistants, des connexions du navigateur et des bases de données (le cas échéant), puis la **Sauvegarde de fichiers** enregistre tous les worktrees avec ces instantanés. C'est pourquoi elle comporte plusieurs étapes au lieu d'un seul bouton. Si vous fermez la boîte de dialogue avant de cliquer sur **Confirmer** (Confirm), votre sandbox reste en cours d'exécution et intacte.

1. Ouvrez **Sandbox → ⋮ → Sauvegarder et supprimer** (Back Up and Delete) et laissez **Conserver la sauvegarde** (Keep backup) coché.
2. Sur **Assistant IA** (AI Assistant), **Connexions du navigateur** (Browser Logins) et **Base de données** (Database, affichée uniquement si la sandbox dispose d'une base de données), cliquez sur **Nouvelle sauvegarde** (New Backup), attendez que le nouvel instantané apparaisse en haut de **Derniers instantanés de sauvegarde** (Latest Backup Snapshots), puis cliquez sur **Suivant** (Next).

![Boîte de dialogue Sauvegarder et supprimer (Back Up and Delete) avec Suivant (Next) mis en évidence](images/backup-review.webp)

3. Sur **Sauvegarde de fichiers**, cliquez sur **Nouvelle sauvegarde** et attendez que l'horodatage affiche **terminé** (finished). (**Confirmer** reste désactivé tant que la **Sauvegarde de fichiers** n'est pas plus récente que les instantanés que vous venez de créer.) Utilisez **Voir les worktrees sauvegardés** (View backed-up worktrees) pour vérifier que vos fichiers figurent bien dans la sauvegarde, puis cliquez sur **Confirmer**.

![Étape Sauvegarde de fichiers (File Backup) avec Nouvelle sauvegarde (New Backup) mis en évidence](images/file-backup.webp)

![Étape Sauvegarde de fichiers (File Backup) terminée avec Voir les worktrees sauvegardés (View backed-up worktrees) et Confirmer (Confirm) mis en évidence](images/file-backup-ready-to-confirm.webp)

![Explorateur de fichiers de sauvegarde en lecture seule avec le dossier du worktree sauvegardé mis en évidence](images/read-only-backup-browser.webp)

4. Une fois la suppression terminée, activez **Tous les éléments** (All Records, 1) en haut de **Sandbox** et dépliez l'entrée supprimée pour voir sa **Sauvegarde de fichiers** conservée portant la mention **Sauvegardé** (Backed Up, 2).

![Tous les éléments (All Records, 1) activé et la Sauvegarde de fichiers conservée marquée Sauvegardé (Backed Up, 2)](images/all-records-file-backup-status.webp)

## Créer des instantanés des assistants et des connexions du navigateur (facultatif)

Vous pouvez ignorer cette section si vous utilisez uniquement **Sauvegarder et supprimer** pour tout archiver. Servez-vous-en si vous souhaitez déclencher manuellement un instantané ou ajuster les intervalles de sauvegarde et la rétention.

Dépliez la ligne de votre sandbox et ouvrez le menu ⋮ de chaque ressource pour capturer son état :

**Assistant IA → ⋮ → Sauvegarder les assistants** (Back Up Assistants) : enregistre les personas, mémoires, compétences, tâches planifiées, l'historique des discussions et les paramètres des assistants. Cochez **Sauvegarde auto** (Auto backup) pour des instantanés automatiques — toutes les 6 heures par défaut ; vous pouvez modifier l'intervalle et le nombre d'instantanés conservés dans **Options avancées** (Advanced options) — ou cliquez sur **Nouvelle sauvegarde** pour en créer un immédiatement dans **Derniers instantanés de sauvegarde**.

![Boîte de dialogue Sauvegarder les assistants (Back Up Assistants) avec Options avancées (Advanced options) dépliées et Nouvelle sauvegarde (New Backup) mises en évidence](images/backup-assistants.webp)

![Instantané d'assistant nouvellement créé mis en évidence sous Derniers instantanés de sauvegarde (Latest Backup Snapshots)](images/backup-assistants-done.webp)

**Navigateur Web → ⋮ → Sauvegarder les connexions** (Browser → ⋮ → Backup Logins) : enregistre les cookies de session et les données du profil du navigateur. Comme cet instantané redémarre brièvement le navigateur partagé, assurez-vous qu'aucun assistant n'est en train de naviguer avant de cliquer sur **Nouvelle sauvegarde**.

![Boîte de dialogue Sauvegarder les connexions (Backup Logins) avec Nouvelle sauvegarde (New Backup) mis en évidence](images/backup-logins.webp)

Si votre sandbox dispose d'une base de données, vous pouvez la sauvegarder de la même manière que vos assistants depuis **Base de données → ⋮ → Sauvegarder les bases de données** (Database → ⋮ → Back Up Databases).
