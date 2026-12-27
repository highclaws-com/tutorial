# Connecter un modèle avec OAuth

Certains abonnements de modèles vous permettent de vous connecter avec votre compte fournisseur existant au lieu de créer une clé API. Ouvrez **Connecter → Modèles IA → Connecter** (Connect → AI Models → Connect) et choisissez votre fournisseur.

## OpenAI Codex

1. Sélectionnez **OpenAI Codex (OAuth)**, cliquez sur **Ouvrir la page de connexion** (Open the sign-in page) et autorisez l'accès depuis votre compte OpenAI.
2. Une fois l'accès approuvé, votre navigateur vous redirige vers `http://localhost:1455/auth/callback?code=...` et affiche une page **« Ce site est inaccessible »**. **Cette page d'erreur est normale et attendue.** Ne fermez pas l'onglet : copiez l'URL complète dans la barre d'adresse de votre navigateur, collez-la dans le champ **URL de rappel** (Callback URL) de la console, puis cliquez sur **Continuer** (Continue).

![Boîte de dialogue de connexion OpenAI Codex avec le champ URL de rappel (Callback URL) encadré au-dessus de Continuer (Continue)](images/codex-callback-url-field.webp)

3. Une fois l'URL acceptée, ouvrez **ID du modèle par défaut** (Default Model ID) et choisissez l'un des modèles `openai/...` proposés.

Cette connexion vous permet aussi de [parler à votre assistant de vive voix](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview).

## xAI Grok

1. Sélectionnez **xAI Grok (OAuth)**, cliquez sur **Ouvrir la page de connexion** (Open the sign-in page) et notez le code d'appareil à usage unique affiché juste en dessous.
2. Connectez-vous à votre compte xAI, approuvez ce code, puis revenez dans la console et cliquez sur **Continuer** (Continue).

![Formulaire xAI Grok avec Ouvrir la page de connexion (Open the sign-in page) encadré au-dessus d'un exemple de code d'appareil](images/grok-open-sign-in-page.webp)

Si le message **La connexion n'est pas encore approuvée** (Sign-in is not approved yet) apparaît, terminez la confirmation dans l'onglet xAI et cliquez de nouveau sur **Continuer**.

![Boîte de dialogue xAI Grok avec le message d'approbation en attente encadré au-dessus de Continuer (Continue)](images/grok-approval-pending-message.webp)

3. Choisissez un identifiant `grok-...` dans **ID du modèle par défaut** (Default Model ID).

## Tester et associer le modèle

Cliquez sur **Tester la connexion** (Test Connection), puis sur **Connecter** (Connect) une fois le test réussi. Enfin, [associez le modèle enregistré à votre assistant](001-Connecter-un-modèle-avec-une-clé-API.md?context=tutorial&mode=preview) et envoyez un message de test sur votre page d'accueil. Si vous révoquez ultérieurement l'accès dans votre compte fournisseur, créez une nouvelle connexion OAuth et réassociez-la.

Vous avez fini de connecter un modèle ? Poursuivez avec [Connecter des applications de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview).
