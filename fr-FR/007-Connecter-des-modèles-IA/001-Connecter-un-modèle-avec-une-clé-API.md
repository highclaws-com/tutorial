# Connecter un modèle avec une clé API

Si vous disposez déjà d'une clé API fournie par un prestataire de modèles, enregistrez-la dans **Connecter → Modèles IA** (Connect → AI Models) puis associez-la à l'assistant de votre choix. Les modèles inclus dans votre forfait fonctionnent immédiatement sans clé API : choisissez simplement un modèle marqué d'une icône de cadeau dans **Sandbox → ⋮ → Configurer les assistants IA**.

## Choisir comment connecter un modèle

- Connecter un modèle avec une clé API (ci-dessous)
- [Connecter un modèle avec OAuth](002-Connecter-un-modèle-avec-OAuth.md?context=tutorial&mode=preview)
- [Connecter un point de terminaison compatible OpenAI](003-Connecter-un-point-de-terminaison-compatible-OpenAI.md?context=tutorial&mode=preview)
- Ou passez directement à [Connecter des applications de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview)

## Saisir la clé du fournisseur et l'ID du modèle

1. Ouvrez **Connecter → Modèles IA → Connecter** (Connect → AI Models → Connect) et choisissez votre fournisseur.

![Menu des fournisseurs avec OpenRouter encadré en haut de la liste](images/provider-picker-openrouter.webp)

2. Collez d'abord votre clé dans **Jeton API** (API Token), puis ouvrez **ID du modèle par défaut** (Default Model ID) pour choisir parmi les modèles accessibles avec votre clé (ou saisissez manuellement l'ID exact du modèle).

| Fournisseur | Où obtenir la clé et l'ID du modèle |
|---|---|
| **OpenRouter** | Créez une clé dans [OpenRouter Keys](https://openrouter.ai/settings/keys) et copiez le slug `organization/model` (par exemple `openai/gpt-4o-mini`) depuis le [catalogue de modèles](https://openrouter.ai/models). |
| **OpenCode Go** | Connectez-vous à [OpenCode Console](https://opencode.ai/console/go), ouvrez votre espace Go, copiez une clé API et choisissez un identifiant dans le tableau **Models** de Go. ([Docs](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Connectez-vous à [OpenCode Zen](https://opencode.ai/zen), ouvrez votre espace Zen, copiez sa clé API et utilisez la colonne **Model ID** du catalogue Zen. ([Docs](https://opencode.ai/docs/zen/)) |
| **Command Code** | Avec un forfait incluant l'accès Provider API, créez une clé dans [Studio](https://commandcode.ai/studio/) et choisissez un ID de modèle Chat Completions. ([Docs](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Créez une clé dans [Nous Portal](https://portal.nousresearch.com/) et copiez l'identifiant complet `organization/model`. |
| **Mimo (Token Plan)** | Activez le forfait de jetons dans [Xiaomi MiMo](https://platform.xiaomimimo.com/), copiez sa clé API et choisissez un ID de modèle inclus. |
| **HighClaws** | Utilisez une clé API de modèle HighClaws et un ID de modèle si l'on vous en a attribué une (les modèles inclus dans le forfait ne nécessitent pas de clé API et apparaissent directement dans **Configurer les assistants IA** avec une icône de cadeau). |

## Tester et enregistrer la connexion

Cliquez sur **Tester la connexion** (Test Connection) pour vérifier à la fois la clé et l'ID du modèle avant d'enregistrer.

![Formulaire OpenRouter avec un exemple de Jeton API (API Token), l'ID du modèle par défaut (Default Model ID) et le bouton Tester la connexion (Test Connection) encadré](images/openrouter-test-connection.webp)

Si le test échoue, la boîte de dialogue affiche le message d'erreur exact renvoyé par le fournisseur :

**`HTTP 401` (non autorisé)** : la clé API comporte une faute de frappe, est incomplète ou a été révoquée.

**Modèle introuvable / erreur d'autorisation** : vérifiez soigneusement le préfixe et la casse exacte du modèle, puis assurez-vous que votre clé a accès à ce modèle.

![Formulaire OpenRouter avec le message d'erreur HTTP 401 de clé API invalide encadré](images/openrouter-invalid-key-error.webp)

Une fois le test réussi, le bouton devient **Connecter** (Connect). Cliquez sur **Connecter** pour enregistrer la connexion.

## Associer une connexion enregistrée à un assistant

1. Dans **Sandbox**, ouvrez **Sandbox → ⋮ → Configurer les assistants IA** (Configure AI Assistants), ou cliquez directement sur la ligne **Assistant IA** lorsque la sandbox est dépliée.

![Menu de la sandbox avec Configurer les assistants IA (Configure AI Assistants) encadré](images/sandbox-configure-ai-assistants.webp)

2. Ouvrez la liste déroulante des modèles sous le nom de l'assistant et sélectionnez votre connexion enregistrée (utilisez le champ de recherche pour filtrer). Le badge en forme de cube indique combien de sandboxes utilisent actuellement chaque connexion, et une icône de cadeau signale les modèles inclus dans votre forfait.

![Sélecteur de modèle avec Travel-model et son compteur de sandboxes encadrés](images/assistant-model-picker-travel.webp)

3. Dans le champ d'ID du modèle juste en dessous, conservez l'ID par défaut de la connexion ou saisissez un autre ID pris en charge par cette connexion, puis cliquez sur **Confirmer** (Confirm). (Si le message **Aucun modèle IA n'a encore été connecté** s'affiche, cliquez sur **Accéder aux paramètres des modèles** pour ouvrir **Connecter → Modèles IA**, ajoutez-en un et revenez ici.)

![Boîte de dialogue Configurer les assistants IA (Configure AI Assistants) avec Travel-model sélectionné et le bouton Confirmer (Confirm) encadré](images/assistant-model-confirm-selection.webp)

4. Un bref message `Les assistants IA ont été configurés avec succès.` confirme la modification. Dépliez la sandbox : l'icône du modèle choisi apparaît désormais sur la ligne **Assistant IA** (AI Assistant) — survolez-la pour voir quel assistant utilise quel modèle. Ouvrez votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) et envoyez un petit message pour vérifier qu'il répond.

![Ligne Assistant IA (AI Assistant) avec l'icône OpenRouter encadrée](images/assistant-openrouter-icon.webp)

## Gérer vos connexions de modèles enregistrées

Ouvrez **Connecter → Modèles IA** (via le menu en haut à gauche de la console) pour gérer vos connexions de modèles enregistrées :

**Renommer** : cliquez sur le nom d'une connexion, modifiez-le et appuyez sur Entrée.

**Supprimer** : vous pouvez supprimer une connexion même lorsqu'elle est en cours d'utilisation, et les sandboxes listées sous **Bacs à sable liés** (Linked Sandboxes) peuvent continuer à s'en servir. Si vous souhaitez qu'elles cessent de l'utiliser, relevez les sandboxes concernées sous **Bacs à sable liés** avant de supprimer la connexion. Ouvrez ensuite le menu ⋮ de la connexion et choisissez **Supprimer** (Delete), puis ouvrez **Sandbox → ⋮ → Configurer les assistants IA** pour chacune des sandboxes concernées, effacez le modèle (×) et cliquez sur **Confirmer**.

**Vérifier l'utilisation** : ouvrez **Compte** (Account) pour consulter le quota de modèles de votre forfait et votre consommation de jetons.

![Liste Modèles IA avec Travel encadré sous Bacs à sable liés (Linked Sandboxes) pour Travel-model](images/model-linked-sandbox-travel.webp)

## Déconnecter tous les modèles d'une sandbox

Si un modèle commence à se comporter de façon inattendue, cette option vous permet de déconnecter en une fois tous les assistants de la sandbox de leur modèle.

Dépliez la sandbox et choisissez **Assistant IA → ⋮ → Tout déconnecter** (AI Assistant → ⋮ → Disconnect All).

![Menu Assistant IA avec Tout déconnecter (Disconnect All) encadré](images/assistant-disconnect-all-menu.webp)

Cliquez sur **Confirmer** (Confirm) pour retirer les modèles associés à tous les assistants de cette sandbox, ou sur **Annuler** (Cancel) pour les conserver.

![Boîte de dialogue Tout déconnecter (Disconnect All) avec Confirmer (Confirm) encadré à côté d'Annuler (Cancel)](images/disconnect-all-confirmation.webp)

Vous avez fini de connecter un modèle ? Poursuivez avec [Connecter des applications de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).
