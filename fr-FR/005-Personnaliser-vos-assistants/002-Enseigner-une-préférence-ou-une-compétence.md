# Enseigner une préférence ou une compétence

Au-delà d'un prompt de persona général, vous pouvez enseigner à chaque assistant deux types de connaissances durables directement depuis la discussion : des **préférences** (des faits et habitudes qu'il retient sur vous) et des **compétences** (des procédures reproductibles étape par étape).

## Enregistrer une préférence personnelle

Chaque assistant conserve sa propre mémoire : cliquez donc sur l'avatar de l'assistant en bas à gauche de la zone de message (**Vous parlez à**) sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview), puis choisissez le bon assistant avant d'envoyer votre message. La zone de saisie se met à jour pour indiquer votre interlocuteur, par exemple **Écrire à Travel_Buddy…** (Message Travel_Buddy...).

![Page d'accueil avec l'avatar de l'assistant et l'option Travel_Buddy mis en évidence](images/home-switch-to-travel-buddy.webp)

Envoyez une courte préférence que vous souhaitez conserver pour vos futures conversations :

> Retiens que je préfère les voyages en train panoramiques et les cafés abordables.

![Assistant confirmant dans la discussion que la préférence a été enregistrée](images/preference-saved-reply.webp)

Une fois que l'assistant confirme avoir enregistré votre préférence, cliquez sur **Nouvelle discussion** (New chat) avec ce même assistant et demandez-lui une idée rapide de sortie pour le week-end afin de vérifier qu'il s'en souvient sans rappel :

> Propose une sortie détente d'une journée pour le week-end près de Seattle.

## Enseigner une compétence réutilisable

Utilisez une **compétence** dès que vous répétez souvent une routine en plusieurs étapes. Précisez quelles informations l'assistant doit vous demander, comment structurer le résultat et où enregistrer un éventuel fichier de sortie :

> Enregistre une compétence réutilisable appelée `day-trip-plan`. Chaque fois que je demande une excursion d'une journée dans une ville, prépare un programme d'une page dans `/worktrees/practice/` avec une étape le matin, un déjeuner abordable, une balade l'après-midi et une solution de repli en intérieur s'il pleut. Demande-moi ma gare de départ avant d'écrire le fichier si je ne l'ai pas précisée.

Testez la nouvelle compétence dans une nouvelle discussion avec une autre destination, et indiquez à l'assistant quoi ajuster si vous souhaitez affiner une étape du déroulement.

Chapitre suivant : [Créer des pages et sites web](../006-Créer-des-pages-et-sites-web/001-Personnaliser-la-page-de-discussion.md?context=tutorial&mode=preview).
