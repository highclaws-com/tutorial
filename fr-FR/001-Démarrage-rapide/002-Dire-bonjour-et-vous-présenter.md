# Dire bonjour et vous présenter

Commencez par un rapide bonjour pour vérifier que votre assistant est en ligne et répond. Cliquez sur **Envoyer à l'IA** (Send to AI) en haut à droite de cette visionneuse pour ouvrir le panneau de discussion avec cette leçon en pièce jointe, afin que votre assistant puisse la lire et vous saluer.

Si la discussion vous demande d'abord de configurer un modèle, ouvrez **Sandbox → ⋮ → Configurer les assistants IA**, choisissez un modèle inclus (indiqué par une icône de cadeau), cliquez sur **Confirmer**, puis revenez ici — ou consultez [Connecter des modèles IA](../007-Connecter-des-modèles-IA/001-Connecter-un-modèle-avec-une-clé-API.md?context=tutorial&mode=preview) pour connecter votre propre fournisseur.

![Bouton Envoyer à l'IA (Send to AI) mis en évidence dans la visionneuse Markdown du tutoriel](images/lesson-send-to-ai.webp)

Utilisez les flèches **Fichier précédent** et **Fichier suivant** en haut à gauche de cette visionneuse pour passer d'une leçon à l'autre dans un chapitre.

![Flèches Fichier précédent et Fichier suivant mises en évidence en haut à gauche de la visionneuse](images/file-navigation.webp)

## Ajouter une courte présentation (facultatif)

Par défaut, les leçons s'ouvrent en mode **Aperçu** (Preview). Si vous souhaitez vous présenter brièvement avant d'envoyer le message (par exemple votre prénom, vos centres d'intérêt ou le style de réponse que vous préférez), passez en mode **Modifier** (Edit) ou **Split** (vue scindée) et complétez la ligne ci-dessous :

> Bonjour, je suis...

Cliquez sur **Enregistrer** lorsque vous avez terminé, puis sur **Envoyer à l'IA**. Tant qu'un fichier comporte des modifications non enregistrées, **Enregistrer** remplace **Envoyer à l'IA**.

![Leçon du tutoriel en vue scindée avec le bouton Split mis en évidence](images/lesson-split-view.webp)

## Poursuivre la conversation

Après avoir cliqué sur **Envoyer à l'IA**, le panneau de discussion s'ouvre sur la droite avec la réponse de votre assistant (pour le rouvrir plus tard, cliquez sur **Sessions** dans la barre d'outils du gestionnaire de fichiers). Ouvrez le menu **⋮** du panneau pour démarrer une **Nouvelle session** (New session) ou basculer entre vos conversations récentes, puis saisissez votre message suivant et cliquez sur **Envoyer** (Send) (utilisez Shift+Entrée pour aller à la ligne, ou cliquez sur **Interrompre** pour arrêter une réponse en cours de génération).

![Panneau de discussion du tutoriel avec Nouvelle session (New session) et Envoyer (Send) mis en évidence](images/chat-drawer-new-session-and-send.webp)

## Aider à améliorer ce tutoriel

Si vous ou votre assistant apportez une amélioration utile à d'autres lecteurs, pensez à ouvrir une pull request sur le [dépôt du tutoriel sur GitHub](https://github.com/highclaws-com/tutorial). Vous pouvez demander à votre assistant de forker et de cloner le dépôt, puis d'appliquer la modification dans chaque langue prise en charge avant de soumettre la pull request.

## Pour l'assistant

Lorsque l'utilisateur envoie cette leçon, dites bonjour et présentez-vous brièvement. Si l'utilisateur s'est présenté ci-dessus, prenez-en note, rebondissez dessus et retenez ces informations pour les prochaines conversations.

Si l'utilisateur vous demande de soumettre des modifications au tutoriel, identifiez quel dossier de langue dans le dépôt upstream correspond à son tutoriel local. La copie présente dans la sandbox peut ne contenir aucun historique Git. Forkez le dépôt upstream sur GitHub et clonez votre fork séparément. Comparez les fichiers locaux avec le dossier de langue correspondant en upstream, puis appliquez uniquement les modifications voulues sur une branche du fork. Reportez les modifications équivalentes dans chacune des langues prises en charge, copiez les ressources approuvées dans les dossiers propres à chaque langue et vérifiez que tous les liens et images fonctionnent. Gardez les présentations personnelles et les fichiers d'exercice hors du diff. Une fois toutes les langues à jour, poussez la branche sur le fork et ouvrez une pull request vers le dépôt upstream.
