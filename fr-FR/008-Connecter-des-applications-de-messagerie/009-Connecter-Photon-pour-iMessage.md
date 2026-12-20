# Connecter Photon pour iMessage

Vous avez besoin d'un numéro de téléphone activé pour iMessage et d'un projet Photon Spectrum. Photon fournit la ligne iMessage via laquelle votre assistant répond.

## Trouver les deux numéros et les identifiants du projet

1. Ouvrez [Photon](https://app.photon.codes/). Créez ou sélectionnez un projet avec **Spectrum** activé.
2. Enregistrez votre propre numéro iMessage en tant qu'utilisateur Spectrum. Notez la ligne que Photon attribue à cet utilisateur : votre téléphone envoie le message et la ligne attribuée le reçoit.
3. Repérez l'**ID de projet Spectrum** (généralement `sp-…`) et son **secret de projet**. L'ID de projet affiché dans le tableau de bord est une valeur distincte. Si vous ne voyez que l'ID du tableau de bord, demandez au propriétaire du projet les identifiants Spectrum et votre ligne attribuée.

## Connecter et tester

Ouvrez **Connecter → Connecteurs IM → Connecter → Photon (iMessage)** (Connect → Messaging Apps → Connect → Photon (iMessage)). Saisissez l'ID Spectrum dans **ID du projet** (Project ID) et son secret dans **Secret du projet** (Project Secret).

Sous **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot). Dans **Utilisateurs autorisés** (Allowed Users), saisissez votre propre numéro enregistré avec `+` et l'indicatif du pays, par exemple `+12025550123`, sans espaces, parenthèses ni tirets. Laissez **Canal d'accueil** (Home Channel) vide pour un premier test.

![Formulaire Photon avec ID du projet (Project ID), Secret du projet (Project Secret) et le numéro international de l'expéditeur dans Utilisateurs autorisés (Allowed Users)](images/photon-spectrum-and-sender-number.webp)

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview). Dans l'application **Messages**, démarrez un nouvel iMessage vers la ligne attribuée et envoyez « Peux-tu répondre ici ? ». Si vous ne recevez aucune réponse, vérifiez qu'iMessage envoie bien depuis le numéro de téléphone enregistré plutôt que depuis une adresse e-mail, et que ce numéro correspond à **Utilisateurs autorisés**.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
