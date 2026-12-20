# Connecter Weixin

Utilisez l'application personnelle Weixin (WeChat) sur votre téléphone. WeCom est un service distinct. Gardez HighClaws ouvert sur votre ordinateur.

## Confirmer la connexion sur votre téléphone

1. Ouvrez **Connecter → Connecteurs IM → Connecter** (Connect → Messaging Apps → Connect). Choisissez **Weixin (微信)** et cliquez sur **Connecter** (Connect). HighClaws ouvre **Associer Weixin** (Bind Weixin).

![Weixin sélectionné dans Créer un connecteur (Create Connector) avec les instructions pour scanner un QR code après avoir cliqué sur Connecter (Connect)](images/weixin-qr-login-choice.webp)

2. Dans Weixin, appuyez sur **+ → Scanner** (Scan) et scannez le code affiché sur votre ordinateur, puis confirmez sur votre téléphone. Laissez la boîte de dialogue ouverte jusqu'à ce qu'elle se ferme et que **Weixin** apparaisse dans **Connecteurs IM** (Messaging Apps). Si le code expire, fermez la boîte de dialogue et recommencez.

Le scan fournit les informations du compte ainsi que la destination des messages sortants : il n'y a aucun jeton à coller ni aucune liste d'expéditeurs à remplir.

## Tester la conversation

[Associez le connecteur Weixin enregistré à votre assistant](001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview). Depuis le téléphone qui a confirmé le scan, ouvrez la conversation avec le bot et envoyez « Peux-tu répondre ici ? ». Envoyez un premier message afin que le bot dispose d'une conversation à laquelle répondre.

Si le connecteur est déjà enregistré, vérifiez **Bacs à sable liés** (Linked Sandboxes) avant de scanner de nouveau. Si la session a expiré, déconnectez et supprimez l'ancienne entrée, puis refaites le scan et associez la nouvelle entrée.

Poursuivez avec [Connecter des coffres-forts de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview).
