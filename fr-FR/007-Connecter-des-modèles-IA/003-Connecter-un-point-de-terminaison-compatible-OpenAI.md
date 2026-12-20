# Connecter un point de terminaison compatible OpenAI

Si votre équipe ou votre fournisseur héberge une API Chat Completions compatible OpenAI, vous pouvez la connecter directement.

## Saisir les informations du point de terminaison

Ouvrez **Connecter → Modèles IA → Connecter** (Connect → AI Models → Connect) et sélectionnez **OpenAI-compatible** :

| Champ | Valeur à saisir |
|---|---|
| **URL de base** (Base URL) | Adresse HTTPS publique du point de terminaison. Incluez `/v1` si votre fournisseur l'exige (par exemple `https://models.example.com/v1`). |
| **Jeton API** (API Token) | Clé Bearer fournie pour ce point de terminaison. |
| **ID du modèle par défaut** (Default Model ID) | Identifiant exact du modèle attendu dans les requêtes API (par exemple `research-model`). |

Si votre fournisseur la prend en charge, vous pouvez passer à la **Responses API** dans **Options avancées → Protocole d'API** (Advanced options → API protocol).

![Formulaire OpenAI-compatible avec un exemple d'URL de base (Base URL) et le bouton Tester la connexion (Test Connection) encadré](images/compatible-endpoint-test-connection.webp)

## Tester et associer le point de terminaison

Votre point de terminaison doit être accessible depuis Internet en HTTPS (les adresses de réseau local privées sont refusées lors du test), et devrait prendre en charge l'appel d'outils (tool calling) ainsi qu'une longueur de contexte suffisante pour les tâches de l'assistant.

Cliquez sur **Tester la connexion** (Test Connection), puis sur **Connecter** (Connect) une fois la vérification réussie. [Associez la connexion enregistrée à un assistant](001-Connecter-un-modèle-avec-une-clé-API.md?context=tutorial&mode=preview) et envoyez un message de test sur votre page d'accueil pour vérifier qu'il répond.

Chapitre suivant : [Connecter des applications de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).
