# Restaurer des fichiers et des assistants

La restauration crée une nouvelle sandbox à partir d'une sauvegarde conservée, en rétablissant les worktrees et les instantanés de votre choix. Utilisez-la pour récupérer votre espace de travail après avoir remplacé ou supprimé une sandbox, puis reconnectez vos comptes externes tels que les fournisseurs de modèles et les applications de messagerie.

## Créer une nouvelle sandbox à partir d'une sauvegarde conservée

1. Dans **Sandbox**, cliquez sur **Créer** (Create), ouvrez **Utiliser le stockage de sauvegarde** (Use Backup Storage, 1) et choisissez la sauvegarde archivée de votre sandbox (utilisez l'icône d'effacement si vous décidez finalement de repartir de zéro).

![Boîte de dialogue Créer une sandbox (Create Sandbox) avec la liste déroulante Utiliser le stockage de sauvegarde (Use Backup Storage, 1) ouverte affichant la sauvegarde conservée](images/restore-select-backup-storage.webp)

2. Saisissez un **Nom** (Name, 1) et choisissez des **Unités de calcul** (Compute units) offrant suffisamment d'espace de stockage pour vos fichiers archivés ainsi qu'une marge de travail. Avec votre archive sélectionnée dans **Utiliser le stockage de sauvegarde**, laissez cochés les instantanés que vous souhaitez restaurer sous **Sauvegardes à restaurer au démarrage** (Backups to restore at startup). **Modèle IA initial** (Initial AI Model) se désactive automatiquement lorsque vous restaurez des profils **Assistant IA** (AI Assistant). Cliquez ensuite sur **Créer** (Create, 2).

![Boîte de dialogue Créer une sandbox (Create Sandbox) avec une sauvegarde sélectionnée, ainsi que Nom (Name, 1) et Créer (Create, 2) mis en évidence](images/restore-sandbox-name-and-create.webp)

3. Pendant que la nouvelle sandbox affiche **Création** (Creating, 1) puis **Installation en cours** (Installing), son archive **Sauvegarde de fichiers** (File Backup) passe à **Réclamé** (Claimed, 2) afin qu'aucune autre sandbox ne puisse l'écraser. Attendez qu'elle passe à **Prêt** (Ready).

![Nouvelle sandbox avec le statut Création (Creating, 1) et le statut Réclamé (Claimed, 2) de l'enregistrement Sauvegarde de fichiers mis en évidence](images/restore-creating-and-claimed-status.webp)

## Vérifier votre espace de travail restauré et reconnecter les identifiants

1. Dépliez la sandbox à l'état **Prêt** pour confirmer que vos worktrees et vos bases de données sont revenus — par exemple le worktree `practice` (1) et la base de données `reading-list` (2) avec sa table `books`.

![Sandbox Prêt (Ready) dépliée avec le worktree restauré practice (1) et la base de données reading-list (2) mis en évidence](images/restored-worktree-and-database.webp)

2. Reconnectez les modèles de vos assistants. Les assistants restaurés conservent leurs noms, personas, mémoires, compétences, tâches planifiées et leur historique des discussions, mais les identifiants externes sont détachés par sécurité. Ouvrez **Sandbox → ⋮ → Configurer les assistants IA** (Configure AI Assistants), sélectionnez un modèle d'IA dans le champ **Sélectionner un modèle** (Select Model) de chaque assistant, puis cliquez sur **Confirmer** (Confirm) ; vos connexions enregistrées restent prêtes dans **Connecter** (Connect).

![Boîte de dialogue Configurer les assistants IA (Configure AI Assistants) avec les champs Sélectionner un modèle (Select Model) des deux assistants restaurés mis en évidence](images/restored-assistants-select-model.webp)

3. Réassociez les [applications de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview) et les [coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview) que vous utilisiez auparavant.
4. Ouvrez la [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) de votre nouvelle sandbox pour retrouver vos conversations précédentes sous **Récentes** (Recent) dans la barre latérale, envoyez un rapide message de test et vérifiez **Tâches planifiées → Afficher et gérer** (Scheduled Tasks → View & Manage) avant de compter sur des tâches récurrentes.

![Barre latérale de la page d'accueil avec les conversations restaurées sous Récentes (Recent) mises en évidence](images/restored-recent-chats-sidebar.webp)

Si une nouvelle fonctionnalité semble manquer, [demandez à vos assistants ce qu'il vaut la peine de mettre à jour](003-Mettre-à-jour-votre-sandbox-et-votre-page-d-accueil.md?context=tutorial&mode=preview).

Une fois que vous avez vérifié que tout a été restauré proprement, vous pouvez supprimer les anciennes archives de sauvegarde inutilisées dans **Tous les éléments** (All Records) via leur menu ⋮ → **Supprimer** (Delete).

## Réinstaller les outils système après la restauration

Seuls les fichiers stockés dans des worktrees sont conservés dans la sauvegarde. Les outils système et les paquets installés ailleurs dans la sandbox ne sont pas restaurés ; demandez donc à votre assistant de réinstaller tout ce dont vous avez besoin.
