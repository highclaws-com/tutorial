# Connecter Discord

Vous devez disposer de l'autorisation d'ajouter des applications à un serveur Discord. Commencez dans un salon où vous pouvez lire et envoyer des messages.

## Créer le bot

1. Dans le [Discord Developer Portal](https://discord.com/developers/applications), cliquez sur **New Application**, nommez l'application, acceptez les conditions puis cliquez sur **Create**.
2. Ouvrez **Bot → Privileged Gateway Intents**. Activez **Server Members Intent** et **Message Content Intent**, puis cliquez sur **Save Changes**. Vous pouvez laisser **Presence Intent** désactivé.
3. Dans **Bot**, repérez **Token**. Pour un nouveau bot, cliquez sur **Reset Token** et copiez le jeton immédiatement. Réinitialiser un jeton existant invalide l'ancien.

## Ajouter le bot à votre serveur

1. Ouvrez **Installation**, activez **Guild Install** et choisissez **Discord Provided Link** sous **Install Link**.
2. Sous **Default Install Settings → Guild Install**, sélectionnez `applications.commands` et `bot`. Accordez au bot **View Channels**, **Send Messages** et **Read Message History**. Ajoutez **Send Messages in Threads** si vous comptez utiliser les fils de discussion.

![Écran Discord Default Install Settings affichant applications.commands et bot sous Guild Install avec Send Messages sélectionné](images/discord-guild-install-scopes.webp)

L'[exemple Discord](https://docs.discord.com/developers/quick-start/getting-started) montre où définir les portées (scopes). Ajoutez les autres autorisations ci-dessus, enregistrez vos modifications, puis copiez **Install Link**. Ouvrez ce lien, choisissez **Add to Server**, sélectionnez votre serveur et autorisez le bot.

## Choisir qui peut discuter

1. Dans l'application de bureau Discord, activez **Paramètres utilisateur → Avancés → Mode développeur** (User Settings → Advanced → Developer Mode). Faites un clic droit sur votre nom et choisissez **Copier l'identifiant de l'utilisateur** (Copy User ID). Pour limiter le bot à un seul salon, faites un clic droit sur ce salon et choisissez **Copier l'identifiant du salon** (Copy Channel ID).
2. Ouvrez **Connecter → Connecteurs IM → Connecter → Discord** (Connect → Messaging Apps → Connect → Discord). Collez le **Jeton du bot** (Bot Token). Sous **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) et collez votre identifiant numérique dans **Utilisateurs autorisés** (Allowed Users).
3. Laissez **Rôles autorisés** (Allowed Roles) vide pour un usage personnel. Pour accorder l'accès par rôle, utilisez des identifiants numériques de rôle. **Canaux autorisés** (Allowed Channels) limite les salons où le bot répond. **Canal d'accueil** (Home Channel) est l'identifiant numérique de destination des messages planifiés.

![Options avancées (Advanced options) Discord avec un identifiant d'utilisateur autorisé et des champs distincts Rôles autorisés (Allowed Roles) et Canaux autorisés (Allowed Channels)](images/discord-user-and-channel-access.webp)

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).

Dans le salon du serveur, saisissez `@`, sélectionnez votre bot et demandez « Peux-tu voir ce message ? ». HighClaws réserve les messages privés Discord à l'appairage : même les utilisateurs autorisés discutent sur le serveur. Si le bot est hors ligne, vérifiez le jeton et les deux intents. S'il est en ligne mais ne répond pas, vérifiez les autorisations du salon ainsi que vos identifiants d'utilisateur et de salon.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
