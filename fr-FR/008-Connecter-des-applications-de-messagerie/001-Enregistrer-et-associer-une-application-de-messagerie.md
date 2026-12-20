# Enregistrer et associer une application de messagerie

Un connecteur enregistre les informations dont HighClaws a besoin pour joindre votre bot. Vous choisissez dans **Sandbox** quel assistant répond via ce bot. Prévoyez une sandbox à l'état **Prêt** (Ready) avec un assistant fonctionnel avant de faire vos essais.

## Choisir une application de messagerie

Ouvrez le guide correspondant à votre application dans un deuxième onglet. Il vous indique comment obtenir les informations nécessaires et envoyer votre premier message.

- [Connecter Discord](002-Connecter-Discord.md?context=tutorial&mode=preview)
- [Connecter Buzz](003-Connecter-Buzz.md?context=tutorial&mode=preview)
- [Connecter Telegram](004-Connecter-Telegram.md?context=tutorial&mode=preview)
- [Connecter Slack](005-Connecter-Slack.md?context=tutorial&mode=preview)
- [Connecter Lark ou Feishu](006-Connecter-Lark-ou-Feishu.md?context=tutorial&mode=preview)
- [Connecter Weixin](007-Connecter-Weixin.md?context=tutorial&mode=preview)
- [Connecter LINE](008-Connecter-LINE.md?context=tutorial&mode=preview)
- [Connecter Photon pour iMessage](009-Connecter-Photon-pour-iMessage.md?context=tutorial&mode=preview)
- Ou passez directement à [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview)

## Enregistrer le connecteur

1. Ouvrez **Connecter → Connecteurs IM** (Connect → Messaging Apps) et cliquez sur **Connecter** (Connect) à côté d'**Actualiser** (Refresh).
2. Choisissez **Fournisseur** (Provider) et suivez le guide de votre application. Gardez vos jetons et secrets confidentiels : le formulaire peut les afficher pendant la saisie.
3. Lorsque la section est disponible, dépliez **Options avancées** (Advanced options). **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) est coché par défaut. Pour un bot privé, décochez cette option et saisissez votre propre identifiant dans **Utilisateurs autorisés** (Allowed Users). Séparez plusieurs identifiants par des virgules sans espace. **Canal d'accueil** (Home Channel) définit la destination des messages planifiés ; il ne contrôle pas l'accès.
4. Cliquez sur **Connecter** (Connect). Pour Weixin, terminez la confirmation sur votre téléphone. Lorsque la nouvelle ligne apparaît, cliquez sur son nom, saisissez un libellé tel que `Travel-bot`, puis appuyez sur **Entrée**.

![Page Connecteurs IM (Messaging Apps) affichant Travel-bot avec un jeton masqué et une colonne Bacs à sable liés (Linked Sandboxes) vide](images/telegram-saved-before-assignment.webp)

## Associer le connecteur à un assistant

1. Dans **Sandbox**, ouvrez **⋮** sur la ligne de la sandbox souhaitée et choisissez **Connecter une messagerie** (Connect Messaging App).
2. Sous le nom de votre assistant, ouvrez **Sélectionner un connecteur** (Select Connector) et cochez le nom enregistré. Laissez cochées toutes les autres applications que cet assistant doit continuer à utiliser. Fermez la liste et cliquez sur **Confirmer** (Confirm).

![Boîte de dialogue Connecter IM (Connect Messaging App) avec Travel-bot sélectionné sous Travel assistant et le bouton Confirmer (Confirm) en dessous](images/assistant-with-telegram-selected.webp)

Revenez dans votre application et envoyez le message de test indiqué dans son guide pour vérifier que le bot répond.

## Déplacer ou supprimer un bot

Une sandbox peut utiliser plusieurs bots répartis entre ses assistants, mais un même bot ne peut appartenir qu'à un seul assistant à la fois, même entre plusieurs sandboxes. Pour déplacer un bot, décochez-le de l'ancien assistant, sélectionnez-le sous le nouveau et cliquez sur **Confirmer**. Pour le retirer, décochez-le et cliquez sur **Confirmer**. Pour effacer également l'entrée enregistrée, ouvrez **Connecter → Connecteurs IM**, trouvez sa ligne et choisissez **⋮ → Supprimer → Confirmer**. Renommer ne change que le libellé ; pour remplacer des identifiants ou des réglages d'accès, supprimez l'ancienne entrée, puis enregistrez-en une nouvelle et associez-la.
