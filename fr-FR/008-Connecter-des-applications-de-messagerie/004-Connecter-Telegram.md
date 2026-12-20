# Connecter Telegram

## Créer votre bot dans Telegram

1. Ouvrez [@BotFather](https://t.me/BotFather), appuyez sur **Démarrer** (Start) et envoyez `/newbot`.
2. Donnez au bot un nom d'affichage ainsi qu'un nom d'utilisateur disponible se terminant par `bot`. Conservez le lien vers votre nouveau bot et copiez le jeton d'API HTTP en lieu sûr.
3. Pour un bot personnel, envoyez un message à [@userinfobot](https://t.me/userinfobot) et copiez votre identifiant utilisateur numérique. Ne lui envoyez jamais le jeton de votre bot.

## Connecter votre compte

Ouvrez **Connecter → Connecteurs IM → Connecter → Telegram** (Connect → Messaging Apps → Connect → Telegram). Collez le **Jeton du bot** (Bot Token) complet, y compris les chiffres avant les deux-points. Sous **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) et saisissez votre identifiant utilisateur dans **Utilisateurs autorisés** (Allowed Users), en n'utilisant que des chiffres. Le nombre au début du jeton identifie le bot.

Lorsqu'un seul utilisateur est autorisé, HighClaws utilise son identifiant comme **Canal d'accueil** (Home Channel) si ce champ reste vide. Si vous autorisez plusieurs personnes, saisissez ici un identifiant utilisateur numérique pour les messages planifiés. **Nom du canal d'accueil** (Home Channel Name) est un libellé facultatif.

![Formulaire Telegram avec Jeton du bot (Bot Token), un identifiant numérique dans Utilisateurs autorisés (Allowed Users) et l'option Autoriser tout le monde à utiliser ce bot (Let anyone use this bot) décochée](images/telegram-private-user.webp)

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview). Ouvrez le lien de votre nouveau bot, appuyez sur **Démarrer** et envoyez « Quel jour sommes-nous ? ».

## Utiliser le bot dans un groupe

Invitez le bot dans le groupe et répondez directement à l'un de ses messages. S'il ne détecte pas les mentions `@` ordinaires, ouvrez **@BotFather**, envoyez `/mybots`, sélectionnez votre bot et choisissez **Bot Settings → Group Privacy → Turn off**. Le bot pourra ainsi voir tous les messages du groupe. Retirez-le du groupe puis ajoutez-le de nouveau pour que le réglage prenne effet. Mentionnez ensuite le bot depuis un compte autorisé.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
