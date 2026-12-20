# Connecter 1Password

Connectez un **compte de service** (Service Account) 1Password limité à un coffre-fort partagé dédié, afin que votre assistant n'ait accès qu'aux identifiants de sites web placés dans ce coffre-fort.

## Créer un compte de service 1Password

Connectez-vous sur [1Password.com](https://my.1password.com/), créez un **compte de service** (Service Account) pour votre assistant, accordez-lui un accès en lecture uniquement au coffre-fort contenant les identifiants que vous souhaitez partager, puis copiez le jeton de compte de service `ops_...` lorsqu'il s'affiche.

## Enregistrer la connexion 1Password

Ouvrez **Connecter → Coffres-forts de mots de passe → Connecter** (Connect → Password Vaults → Connect), sélectionnez **1Password**, collez le jeton `ops_...` dans **Jeton du compte de service** (Service Account Token), puis cliquez sur **Connecter** (Connect).

![Formulaire 1Password rempli avec un jeton d'exemple et bouton Connecter (Connect) mis en évidence](images/1password-filled.webp)

Votre coffre-fort enregistré (1) apparaît dans **Coffres-forts de mots de passe**, en n'affichant que le début et la fin de son jeton.

![Entrée 1Password enregistrée (1) mise en évidence dans Coffres-forts de mots de passe (Password Vaults)](images/1password-saved.webp)

## Accorder l'accès et tester

[Accordez à votre assistant l'accès au coffre-fort enregistré](001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview) dans **Sandbox → ⋮ → Accès aux coffres-forts** (Grant Vault Access) et demandez à votre assistant de se connecter à un site enregistré dans ce coffre-fort. Si un élément reste introuvable, vérifiez que le compte de service dispose bien d'un accès en lecture à ce coffre-fort et que l'élément de connexion comporte une **URL du site web**. Lorsque vous supprimerez une connexion 1Password plus tard, révoquez également le jeton du compte de service dans 1Password si vous souhaitez le désactiver définitivement.

Chapitre suivant : [Connecter votre ordinateur](../010-Connecter-votre-ordinateur/001-Synchroniser-des-fichiers-avec-votre-ordinateur.md?context=tutorial&mode=preview).
