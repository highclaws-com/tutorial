# Créer un assistant et lui donner un rôle

Vous pouvez exécuter plusieurs assistants dans la même sandbox (par exemple un assistant généraliste accompagné d'un planificateur de voyages ou d'un assistant de recherche), chacun disposant de son propre nom, modèle, persona, mémoire et comptes connectés.

## Ajouter un assistant spécialisé

1. Ouvrez **Sandbox → ⋮ → Configurer les assistants IA** (Configure AI Assistants) et cliquez sur la carte **+** (**Ajouter un assistant IA**).
2. Saisissez un nom composé de lettres, chiffres, tirets ou tirets bas (par exemple `Travel_Buddy`), choisissez une connexion de modèle (et remplacez son identifiant de modèle si besoin), puis cliquez sur **Confirmer** (Confirm).

![Cartes d'assistants avec modèles sélectionnés et le bouton Confirmer (Confirm) mis en évidence](images/configure-travel-buddy-and-confirm.webp)

Utilisez les flèches gauche et droite du carrousel lorsque vous avez plusieurs assistants, ou cliquez sur l'icône de suppression sur la carte d'un assistant personnalisé pour le supprimer.

## Définir un prompt de persona (facultatif)

Un prompt de persona est facultatif. Il définit le rôle, le ton et les habitudes par défaut d'un assistant dans toutes vos conversations :

1. Dépliez votre sandbox, ouvrez **Assistant IA → ⋮ → Prompt de persona** (AI Assistant → ⋮ → Persona Prompt) et choisissez votre assistant.

![Menu de la ligne Assistant IA avec Prompt de persona (Persona Prompt) mis en évidence](images/assistant-menu-persona-prompt.webp)

2. Rédigez vos instructions dans la zone de prompt (jusqu'à 800 mots) :

> Tu m'aides à organiser mes voyages et mes sorties du quotidien. Propose des options simples et pratiques avec une estimation des temps de trajet, et signale-moi tout ce que je devrais réserver à l'avance.

3. Laissez **Enregistrer comme préréglage** (Save as preset) coché pour sauvegarder ce prompt, afin de pouvoir le choisir la prochaine fois dans **Préréglages de persona** (Persona Presets) et l'appliquer à d'autres assistants. Cliquez ensuite sur **Confirmer**.

![Éditeur Prompt de persona (Persona Prompt) pour Travel_Buddy avec la zone d'instructions et le bouton Confirmer (Confirm) mis en évidence](images/persona-prompt-for-travel-buddy.webp)

## Essayer votre nouvel assistant

Ouvrez votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview), cliquez sur l'avatar de l'assistant en bas à gauche de la zone de message (**Vous parlez à**), choisissez `Travel_Buddy` et envoyez un petit message de test. Vous pouvez aussi associer une [application de messagerie](../008-Connecter-des-applications-de-messagerie/001-Enregistrer-et-associer-une-application-de-messagerie.md?context=tutorial&mode=preview) ou un [coffre-fort de mots de passe](../009-Connecter-des-coffres-forts-de-mots-de-passe/001-Enregistrer-et-autoriser-un-coffre-fort.md?context=tutorial&mode=preview) à l'assistant dont le rôle correspond, par exemple une discussion dédiée aux voyages pour `Travel_Buddy`. Chaque assistant conserve sa propre mémoire et ses propres conversations.
