# Mettre à jour votre sandbox et votre page d'accueil

Une sandbox reste sur la version avec laquelle elle a été créée, et la redémarrer ne la met pas à niveau. Pour obtenir la dernière version, passez à une nouvelle sandbox. Si une nouvelle fonctionnalité y manque encore, vos assistants peuvent vous aider à l'ajouter.

## Vérifier les mises à jour qui vous manquent

Une icône bleue ⓘ apparaît sur la ligne de votre sandbox dans la page **Sandbox** uniquement lorsque nous avons des mises à jour importantes susceptibles d'affecter votre utilisation actuelle. Cliquez dessus pour ouvrir **Infos de mise à jour** (Upgrade Info). Si aucune des mises à jour listées ne vous concerne, vous pouvez continuer à utiliser votre sandbox actuelle.

![Ligne de la sandbox avec l'icône bleue Infos de mise à jour mise en évidence](images/upgrade-info-icon.webp)

![Boîte de dialogue Infos de mise à jour (Upgrade Info) listant les mises à jour récentes](images/upgrade-info-dialog.webp)

## Passer à une nouvelle sandbox

1. [Sauvegardez et supprimez](001-Sauvegarder-une-sandbox.md?context=tutorial&mode=preview) votre sandbox actuelle en laissant **Conserver la sauvegarde** (Keep backup) coché.
2. [Créez une nouvelle sandbox à partir de cette sauvegarde](002-Restaurer-des-fichiers-et-des-assistants.md?context=tutorial&mode=preview), puis reconnectez vos modèles d'IA et vos applications de messagerie.

## Demander à vos assistants ce qu'il vaut la peine de mettre à jour

Vous n'avez pas besoin de le faire à chaque fois que vous créez une nouvelle sandbox. Faites-le uniquement lorsqu'une fonctionnalité attendue semble manquer, ou lorsque **Infos de mise à jour** mentionnait une mise à jour qui affecte votre façon d'utiliser la sandbox.

Après la migration, vos assistants fonctionnent comme avant, mais certains nouveaux outils et fonctionnalités restent désactivés jusqu'à ce que vous les demandiez. C'est volontaire. Chaque assistant conserve ses réglages dans un fichier nommé `config.yaml`, qui contient aussi les modifications que vous et votre assistant avez faites, comme une extension activée. Le remplacer par un fichier plus récent effacerait ces modifications, c'est pourquoi nous ne le faisons jamais. À la place, nous plaçons les derniers réglages par défaut juste à côté dans `config.bundled.yaml`, et vous décidez quand ajouter quelque chose de nouveau.

1. Ouvrez votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) et demandez conseil à l'un de vos assistants :

> Compare ton fichier Hermes `config.yaml` avec `config.bundled.yaml` dans le même dossier. Dis-moi brièvement ce qui a changé dans la dernière version fournie et ce qu'il vaut la peine de mettre à jour. Me conseilles-tu de mettre à jour ? Ne modifie rien pour l'instant.

2. Si rien dans la liste ne vous est utile, arrêtez-vous là. Sinon, demandez à l'assistant d'ajouter ce qu'il a suggéré, ou précisez uniquement les éléments souhaités :

> Ajoute ce que tu as suggéré. Enregistre d'abord une copie de `config.yaml`, garde mes propres modifications et ne touche pas aux réglages du modèle, du fournisseur ni du fuseau horaire. Fais la même chose pour chaque autre assistant de cette sandbox. Dis-moi ensuite ce que tu as changé et demande-moi avant de redémarrer la sandbox.

![Assistant listant ce qu'il a ajouté et conservé, puis demandant confirmation avant le redémarrage](images/settings-updated-reply.webp)

3. Dites à l'assistant de redémarrer la sandbox. Cela arrête brièvement tous les assistants et services en cours d'exécution. Votre message peut afficher ❌ parce que le redémarrage coupe la réponse ; c'est normal. Attendez environ une minute, puis essayez votre nouvelle fonctionnalité.

## Mettre à jour une page d'accueil personnalisée

Vous pouvez passer cette section si vous n'avez jamais modifié votre page d'accueil, car une nouvelle sandbox est fournie avec la dernière version.

Lorsque vous [personnalisez votre page d'accueil](../006-Créer-des-pages-et-sites-web/001-Personnaliser-la-page-de-discussion.md?context=tutorial&mode=preview), votre assistant modifie une copie qui vous appartient. Après être passé à une nouvelle sandbox, vous continuez à voir votre copie, pas le dernier original. C'est également volontaire. Remplacer votre copie effacerait votre design et les sections que vous avez ajoutées, nous ne le faisons donc jamais. À la place, nous plaçons le dernier original dans `/home/agent/home-ui-default/`. Votre version risque de ne pas être à jour, mais dès que vous souhaitez intégrer de nouvelles fonctionnalités de notre page d'accueil officielle, demandez simplement à votre assistant :

> Compare ma page d'accueil avec le dernier original dans `/home/agent/home-ui-default/`. Dis-moi quelles nouvelles fonctionnalités valent la peine d'être ajoutées, puis ajoute celles que je choisis. Garde mon design et les sections que j'ai ajoutées.

Si vous préférez abandonner votre version et revenir à la page d'accueil officielle, envoyez plutôt ceci. Ensuite, chaque nouvelle sandbox affichera la dernière version officielle :

> Remets ma page d'accueil sur la version officielle dans `/home/agent/home-ui-default/`. Ne supprime pas ma copie personnalisée, au cas où je voudrais la reprendre.
