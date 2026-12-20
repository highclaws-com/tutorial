# Découvrir votre sandbox

Votre sandbox est l'ordinateur cloud privé de votre assistant. Pour la consulter dans la console, ouvrez le menu en haut à gauche (**☰**), sélectionnez **Sandbox** et vérifiez qu'elle affiche **Prêt** (Ready).

Dépliez la ligne de votre sandbox pour voir l'espace de travail partagé qu'elle contient :

- **Navigateur Web** (Browser, 1) : un navigateur web en temps réel que vous et votre assistant pouvez suivre et contrôler ensemble.
- **Worktrees** (2) : des dossiers de projet partagés (stockés dans `/worktrees`) pour vos fichiers. Vous pouvez les modifier depuis n'importe quel appareil, les copier instantanément et les sauvegarder.

![Ligne de sandbox dépliée mettant en évidence Navigateur Web (1) et les entrées Worktree (2)](images/sandbox-browser-and-worktrees.webp)

## Explorer et organiser votre liste de sandboxes

| Contrôle | Rôle |
|---|---|
| **Déplier la ligne** (chevron ou libellé **Sandbox**) | Affiche les lignes **Navigateur Web**, **Assistant IA** (AI Assistant), **Worktree** et **Base de données** de la sandbox. Cliquez sur l'icône d'une ligne pour ouvrir directement l'outil correspondant. |
| **Renommage direct** | Cliquez sur un nom de sandbox ou de worktree souligné en pointillés, saisissez un nouveau nom, puis appuyez sur Entrée (ou cliquez à l'extérieur) pour enregistrer. |
| **Tri et horodatage** | Cliquez sur **Instance** ou **Créé** (Created) pour trier (cliquez de nouveau pour inverser l'ordre), ou cliquez sur l'icône d'horloge/calendrier à côté de **Créé** pour basculer entre les dates relatives et exactes. |
| **Tous les éléments** / **Actualiser** | Rechargez la liste avec **Actualiser**, ou activez **Tous les éléments** pour afficher les sandbox supprimées et les sauvegardes conservées. |

## Pas encore de sandbox, ou besoin d'une autre ?

1. Dans **Sandbox**, cliquez sur **Créer** (Create) pour ouvrir **Créer une sandbox** (Create Sandbox).
2. Saisissez un **Nom** (Name) unique, choisissez les **Unités de calcul** (Compute units), qui ajustent conjointement le CPU, la mémoire et le stockage des worktrees, sélectionnez éventuellement un **Modèle IA initial** (Initial AI Model) et vérifiez le **Fuseau horaire** (Timezone).
3. Cliquez sur **Créer** et attendez que **Statut** (Status) passe à **Prêt**.

![Bouton Créer (Create) sous les paramètres de la sandbox](images/create-sandbox.webp)
