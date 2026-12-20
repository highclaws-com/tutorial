# Connecter Lark ou Feishu

Utilisez la console développeur correspondant à votre espace de travail : [Lark](https://open.larksuite.com/app) ou [Feishu](https://open.feishu.cn/app). L'approbation d'un administrateur peut être nécessaire pour la publication.

## Créer l'application et la connecter avant l'abonnement

1. Créez une application interne d'entreprise, nommez-la et ajoutez la capacité **Bot**.
2. Dans **Permission Management**, demandez `im:message` pour recevoir des messages et `im:message:send_as_bot` pour répondre. Ajoutez `im:resource` pour les pièces jointes, ainsi que `im:chat` et `im:chat:readonly` pour les informations de groupe.
3. Ouvrez **Credentials & Basic Info**. Copiez l'**App ID** qui commence par `cli_` ainsi que l'**App Secret**.
4. Dans HighClaws, ouvrez **Connecter → Connecteurs IM → Connecter → 飞书/Lark** (Connect → Messaging Apps → Connect → 飞书/Lark). Le champ **Domaine** (Domain) est réglé par défaut sur **飞书** : pour un espace de travail international, basculez sur **Lark**. Collez les deux valeurs issues de la même application dans **App ID** et **App Secret**.

![Domaine international Lark sélectionné à côté de 飞书 avec les champs App ID et App Secret](images/lark-domain-and-app-credentials.webp)

Pour un accès privé, dépliez **Options avancées** (Advanced options), décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot) et saisissez votre Open ID `ou_…` dans **Utilisateurs autorisés** (Allowed Users). Demandez à l'administrateur de l'application l'identifiant propre à cette application. Pour une utilisation en groupe, indiquez l'Open ID de chaque expéditeur autorisé. **Canal d'accueil** (Home Channel) attend un identifiant de discussion `oc_…` pour les publications planifiées.

Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview). Laissez la sandbox en cours d'exécution : la console développeur vérifie qu'une connexion est active lorsque vous enregistrez l'abonnement.

## S'abonner aux événements et publier

1. De retour dans **Events and Callbacks → Event Configuration**, choisissez l'option de connexion longue ou persistante (**WebSocket**). Abonnez-vous à `im.message.receive_v1` et enregistrez.
2. Si vous utilisez des cartes d'approbation interactives, ouvrez **Callback Configuration**, choisissez le même type de connexion et ajoutez-y `card.action.trigger`.
3. Créez et publiez une version. Incluez-vous ainsi que vos testeurs dans sa portée de disponibilité, puis attendez toute approbation requise. Publiez de nouveau après toute modification ultérieure des autorisations ou des abonnements.

Envoyez un message privé au bot. Pour tester dans un groupe, ajoutez le bot au groupe et mentionnez-le avec `@` depuis un compte autorisé. Si vous ne parvenez pas à enregistrer la connexion, vérifiez d'abord **Domaine** (Domain), les identifiants de l'application et **Bacs à sable liés** (Linked Sandboxes).

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
