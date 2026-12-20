# Enregistrer et autoriser un coffre-fort

Connecter un coffre-fort de mots de passe permet à un assistant de se connecter à des sites web dans le [navigateur partagé](../003-Navigateur-web-partagé/001-Travailler-ensemble-dans-un-onglet-du-navigateur.md?context=tutorial&mode=preview) sans jamais afficher ni exposer vos mots de passe dans la discussion. Le coffre-fort garde aussi d'autres informations sensibles, comme des clés API, hors de l'environnement de l'assistant, où elles risqueraient de fuiter. Avant de remplir des identifiants de connexion, le moteur d'exécution sous-jacent de l'agent vérifie que l'origine de l'onglet actif du navigateur correspond à l'origine de l'URL du site web enregistrée sur cet élément du coffre-fort.

## Choisir votre fournisseur de coffre-fort

Chaque configuration de coffre-fort comprend deux étapes : **enregistrer** la connexion du coffre-fort dans **Connecter → Coffres-forts de mots de passe** (Connect → Password Vaults), puis **accorder** à certains assistants l'accès au coffre-fort dans **Sandbox**.

- [Connecter Bitwarden](002-Connecter-Bitwarden.md?context=tutorial&mode=preview)
- [Connecter 1Password](003-Connecter-1Password.md?context=tutorial&mode=preview)
- Ou passez directement à [Connecter votre ordinateur](../010-Connecter-votre-ordinateur/001-Synchroniser-des-fichiers-avec-votre-ordinateur.md?context=tutorial&mode=preview)

## Accorder à un assistant l'accès à un coffre-fort enregistré

1. Après avoir enregistré un coffre-fort Bitwarden ou 1Password dans **Connecter → Coffres-forts de mots de passe**, ouvrez **Sandbox → ⋮ → Accès aux coffres-forts** (Grant Vault Access). Si aucun coffre-fort n'est encore enregistré, **Paramètres des connecteurs** (Go to Connectors settings) ouvre directement **Coffres-forts de mots de passe**.
2. Sous l'assistant qui a besoin d'un accès pour se connecter, ouvrez **Choisir des coffres-forts** (Select vaults, 1), cochez le coffre-fort et cliquez sur **Accorder** (Grant, 2). Plusieurs assistants peuvent partager un même coffre-fort, ou vous pouvez réserver des coffres-forts dédiés à chaque assistant.

![Fenêtre Accès aux coffres-forts (Grant Vault Access) avec le sélecteur de coffre-fort (1) et le bouton Accorder (Grant, 2) mis en évidence](images/grant-vault-selected.webp)

## Tester la connexion sécurisée dans le navigateur et gérer les accès

Assurez-vous que l'élément de connexion dans votre coffre-fort comporte une **URL du site web** enregistrée, puis testez-le depuis votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) :

> Ouvre le navigateur partagé, va sur mon site de test et connecte-toi avec les identifiants enregistrés dans mon coffre-fort.

Suivez dans le navigateur partagé la vérification du domaine et la saisie directe des identifiants sur la page.

**Révoquer l'accès d'un assistant** : rouvrez **Sandbox → ⋮ → Accès aux coffres-forts**, décochez le coffre-fort sous cet assistant et cliquez sur **Accorder**.

**Renommer ou supprimer un coffre-fort enregistré** : dans **Connecter → Coffres-forts de mots de passe**, cliquez sur le nom d'une connexion pour la renommer, ou ouvrez son menu ⋮ et confirmez **Supprimer**.
