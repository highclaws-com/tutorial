# Connecter Buzz

Téléchargez Buzz depuis son site officiel [buzz.xyz](https://buzz.xyz/) si vous ne l'avez pas encore. Buzz est open source et propose des applications clientes pour la plupart des plateformes.

Demandez à un administrateur de la communauté une nouvelle invitation Buzz pour votre assistant ainsi que l'accès à un canal où vous pourrez faire des essais ensemble. L'enregistrement de l'invitation fait rejoindre la communauté au bot ; l'association du connecteur lance la conversation côté assistant.

## Rejoindre avec une identité dédiée

1. Ouvrez **Connecter → Connecteurs IM → Connecter → Buzz** (Connect → Messaging Apps → Connect → Buzz). Collez le lien d'invitation HTTPS complet dans **URL d'invitation** (Invite URL). Il doit contenir `/invite/` suivi du code d'invitation.
2. Dépliez **Options avancées** (Advanced options). Laissez **Clé privée Nostr** (Nostr Private Key) vide pour créer une nouvelle identité pour l'assistant. N'utilisez une clé `nsec1…` existante que si elle appartient à un bot dédié.
3. Pour un accès privé, décochez **Autoriser tout le monde à utiliser ce bot** (Let anyone use this bot). Collez votre propre clé publique (`npub…` ou hexadécimale) dans **Utilisateurs autorisés** (Allowed Users). Demandez votre clé publique à l'administrateur de la communauté si vous ne la trouvez pas. Ne mettez jamais de clé privée dans ce champ.
4. Laissez **Canaux surveillés** (Watched Channels) vide pour écouter tous les canaux que le bot a rejoints. Pour restreindre son périmètre, demandez les identifiants de canaux (UUID) et séparez-les par des virgules. **Canal d'accueil** (Home Channel) définit la destination des publications planifiées et utilise par défaut le premier canal explicitement indiqué.

![Champ URL d'invitation (Invite URL) Buzz avec un exemple d'invitation communautaire et Options avancées (Advanced options) en dessous](images/buzz-community-invite.webp)

Consultez les conditions de Block Buzz accessibles via le lien du formulaire. Cliquez sur **Connecter** (Connect), puis [associez le connecteur enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).

## Vérifier que le bot répond

Dans un canal que le bot a rejoint, saisissez `@`, sélectionnez le bot et demandez « Peux-tu voir ce canal ? ». Un expéditeur autorisé peut aussi envoyer un message privé sans mention. Si l'enregistrement échoue, vérifiez l'invitation avec l'administrateur. Si l'enregistrement a réussi mais que le bot reste silencieux, vérifiez **Bacs à sable liés** (Linked Sandboxes), la clé publique de l'expéditeur et les identifiants des canaux surveillés.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
