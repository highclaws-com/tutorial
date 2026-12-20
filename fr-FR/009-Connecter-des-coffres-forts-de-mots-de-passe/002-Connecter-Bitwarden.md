# Connecter Bitwarden

Connectez un coffre-fort Bitwarden pour permettre à votre assistant de remplir vos identifiants sur des sites web dans le navigateur partagé. Utilisez un coffre-fort ou un compte dédié contenant uniquement les identifiants dont votre assistant a besoin.

## Copier votre clé API Bitwarden

Connectez-vous à votre coffre-fort web Bitwarden, ouvrez **Paramètres → Sécurité → Clés → Afficher la clé API** (Settings → Security → Keys → View API Key) et saisissez votre mot de passe principal pour afficher vos identifiants d'API personnels.

## Enregistrer la connexion Bitwarden

Ouvrez **Connecter → Coffres-forts de mots de passe → Connecter** (Connect → Password Vaults → Connect) et choisissez **Bitwarden** :

| Champ | Valeur à saisir |
|---|---|
| **Client ID** | Identifiant client d'API personnel commençant par `user.`. |
| **Client Secret** | Secret client d'API personnel correspondant. |
| **Mot de passe principal** (Master Password) | Mot de passe principal qui déverrouille ce coffre-fort (cliquez sur l'icône en forme d'œil pour vérifier la valeur collée). |
| **URL du serveur** (Server URL), sous **Options avancées** (Advanced options) | Conservez la valeur par défaut pour le cloud Bitwarden américain, ou saisissez l'URL HTTPS de votre coffre-fort Bitwarden UE ou auto-hébergé. |

![Formulaire Bitwarden rempli avec des valeurs d'exemple et bouton Connecter (Connect) mis en évidence](images/bitwarden-filled.webp)

Cliquez sur **Connecter** (Connect) pour enregistrer le coffre-fort, puis [accordez à votre assistant l'accès au coffre-fort](001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview) et testez un élément de connexion comportant une URL de site web enregistrée. Si une session Bitwarden expire plus tard, rouvrez **Sandbox → ⋮ → Accès aux coffres-forts** et cliquez sur **Accorder** pour la renouveler.

La connexion de votre coffre-fort de mots de passe est terminée ? Poursuivez avec [Connecter votre ordinateur](../010-Connecter-votre-ordinateur/001-Synchroniser-des-fichiers-avec-votre-ordinateur.md?context=tutorial&mode=preview).
