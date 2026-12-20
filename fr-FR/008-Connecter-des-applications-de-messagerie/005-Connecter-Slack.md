# Connecter Slack

Vous devez disposer de l'autorisation d'installer des applications dans votre espace de travail Slack. Gardez Slack et HighClaws ouverts dans deux onglets séparés : vous allez copier deux jetons distincts issus de la même application.

## Créer une application Slack pour les messages de canal

Le **Manifeste d'application Slack** (Slack App Manifest) affiché dans HighClaws repose sur l'ancienne vue Assistant de Slack. Pour une nouvelle application, utilisez l'option **From scratch** de Slack et choisissez **Agent** si Slack vous propose de choisir une expérience de messagerie.

1. Ouvrez [Your Apps](https://api.slack.com/apps) et choisissez **Create New App → From scratch**. Nommez le bot, sélectionnez l'espace de travail et cliquez sur **Create App**.
2. Accédez à **OAuth & Permissions → Scopes → Bot Token Scopes**. Ajoutez `chat:write` pour répondre, `app_mentions:read` pour les mentions, ainsi que `channels:read`, `channels:history` et `users:read` pour les canaux publics et les membres. Ajoutez `groups:history` pour les canaux privés. Pour les fichiers, ajoutez `files:read` et `files:write`.
3. Dans **Socket Mode**, activez **Enable Socket Mode**. Nommez le jeton de niveau application `bot-socket`, ajoutez `connections:write` et cliquez sur **Generate**. Copiez le jeton `xapp-`. Si aucune fenêtre ne s'affiche, passez par **Basic Information → App-Level Tokens**.
4. Dans **Event Subscriptions**, activez **Enable Events**. Sous **Subscribe to bot events**, ajoutez `app_mention` et `message.channels` (plus `message.groups` pour les canaux privés). Cliquez sur **Save Changes**.
5. Ouvrez **Install App → Install to Workspace** et cliquez sur **Allow**. Copiez le **Bot User OAuth Token** commençant par `xoxb-` depuis **OAuth & Permissions**. Si Slack demande l'approbation d'un administrateur, attendez sa validation avant de continuer.

## Associer les jetons dans HighClaws

Ouvrez **Connecter → Connecteurs IM → Connecter → Slack** (Connect → Messaging Apps → Connect → Slack). Collez `xoxb-…` dans **Jeton du bot** (Bot Token) et `xapp-…` dans **Jeton d'application** (App Token).

Dans Slack, ouvrez votre profil et choisissez **⋮ → Copier l'ID de membre** (Copy member ID). Sous **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) et collez cet identifiant `U…` ou `W…` dans **Utilisateurs autorisés** (Allowed Users). Pour les publications planifiées, cliquez sur le nom du canal Slack et copiez son identifiant dans **Canal d'accueil** (Home Channel).

![Connecteur Slack avec xoxb dans Jeton du bot (Bot Token), xapp dans Jeton d'application (App Token) et un identifiant de membre dans Utilisateurs autorisés (Allowed Users)](images/slack-bot-app-tokens-and-member.webp)

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview). Dans Slack, invitez le bot avec `/invite @your-bot`, en choisissant son vrai nom. Mentionnez-le et demandez « Combien font deux plus deux ? ». S'il reste silencieux, vérifiez sa présence dans le canal, Socket Mode et l'événement de canal. Réinstallez l'application Slack après toute modification des autorisations ou des événements.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
