# Connecter LINE

LINE envoie les messages entrants à une adresse HTTPS publique appelée webhook. Commencez par configurer le compte, puis récupérez cette adresse depuis votre sandbox en cours d'exécution.

## Créer le canal Messaging API

1. Suivez le [guide de configuration de compte LINE](https://developers.line.biz/en/docs/messaging-api/getting-started/) pour créer un LINE Official Account ou sélectionnez-en un que vous gérez dans [LINE Official Account Manager](https://manager.line.biz/).
2. Dans **Settings → Messaging API**, activez la Messaging API. Choisissez avec soin le fournisseur (provider) propriétaire du canal, car ce choix est définitif chez LINE.
3. Connectez-vous à la [LINE Developers Console](https://developers.line.biz/console/) avec le même compte, sélectionnez ce fournisseur et ouvrez le canal Messaging API nouvellement créé.
4. Sous **Basic settings**, copiez **Channel secret** et **Your user ID**. Sous **Messaging API → Channel access token (long-lived)**, cliquez sur **Issue** et copiez le jeton.

## Enregistrer les identifiants

Ouvrez **Connecter → Connecteurs IM → Connecter → LINE** (Connect → Messaging Apps → Connect → LINE). Collez le jeton dans **Jeton d'accès au canal** (Channel Access Token) et le secret dans **Channel Secret**. Sous **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) et saisissez votre identifiant utilisateur `U…` dans **Utilisateurs autorisés** (Allowed Users). Indiquez ce même identifiant dans **Canal d'accueil** (Home Channel) si vous souhaitez recevoir des messages planifiés.

![Formulaire LINE avec Jeton d'accès au canal (Channel Access Token), Channel Secret et un exemple d'identifiant utilisateur LINE dans Utilisateurs autorisés (Allowed Users)](images/line-channel-credentials-and-user.webp)

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).

## Indiquer l'adresse du webhook à LINE

Demandez à l'assistant associé dans HighClaws de vous fournir l'adresse publique, par exemple :

> Vérifie si mon webhook LINE écoute sur le port 8646 au chemin `/line/webhook`. Confirme le port et le chemin réels, puis crée un tunnel HTTPS temporaire uniquement vers ce point d'écoute. Donne-moi l'URL complète du webhook et laisse le tunnel actif pour mon test.

1. Dans **Messaging API → Webhook settings**, enregistrez l'URL complète, par exemple `https://line.example.com/line/webhook`. Cliquez sur **Verify** et activez **Use webhook**. Si la vérification échoue, vérifiez que le tunnel tourne toujours et que l'adresse contient le chemin une seule fois.
2. Désactivez **Auto-reply messages** et **Greeting messages** dans les paramètres du compte officiel. Scannez le QR code d'ajout d'ami dans l'onglet **Messaging API** avec LINE, ajoutez le compte et envoyez « Bonjour ».
3. Une adresse temporaire cesse de fonctionner dès que son tunnel se ferme. Pour un usage régulier, [hébergez le webhook sur votre propre domaine](../006-Créer-des-pages-et-sites-web/004-Publier-sur-votre-propre-domaine.md?context=tutorial&mode=preview), mettez à jour l'URL du webhook et lancez une nouvelle vérification.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
