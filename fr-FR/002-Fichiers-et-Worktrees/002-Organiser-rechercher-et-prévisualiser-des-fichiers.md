# Organiser, rechercher et prévisualiser des fichiers

Une fois vos fichiers dans un [worktree](001-Créer-un-worktree-et-ouvrir-un-fichier.md?context=tutorial&mode=preview), vous pouvez les organiser, les rechercher par mots exacts ou par sens, leur ajouter des tags et modifier des fichiers texte directement dans le navigateur.

## Déplacer, renommer et taguer des fichiers

Sélectionnez n'importe quelle ligne de fichier pour afficher la barre d'actions :

**Actions sur le fichier** : utilisez **Télécharger**, **Copier** (1), **Couper**, **Renommer** ou **Supprimer** sur le fichier sélectionné. Après **Copier** ou **Couper**, ouvrez le dossier de destination et cliquez sur **Coller** (utilisez `..` ou **Remonter** pour quitter un sous-dossier vide).

**Copier le chemin** copie le chemin lisible par l'assistant (par exemple `/worktrees/practice/notes.md`) afin que vous puissiez désigner précisément ce fichier dans le chat.

**Tags de chemin** (2) associe jusqu'à trois tags séparés par des virgules (chacun pouvant contenir jusqu'à 12 lettres minuscules, chiffres ou tirets, comme `travel`). Comme les tags sont liés au chemin du fichier, appliquez-les de nouveau si vous le renommez ou le déplacez plus tard.

![Liste d'affaires sélectionnée avec les icônes Copier (1) et Tags de chemin (2) mises en évidence](images/selected-file-copy-and-path-tags.webp)

Dans la boîte de dialogue **Tags de chemin** (Path tags), saisissez vos tags et cliquez sur **Enregistrer** (Save).

![Boîte de dialogue Tags de chemin (Path tags) avec le champ de tags et le bouton Enregistrer (Save) mis en évidence](images/path-tags-field-and-save.webp)

## Rechercher par mot-clé, par sens ou par tag

Cliquez sur **Rechercher des fichiers locaux** (Search local files), saisissez ce que vous cherchez et appuyez sur Entrée. Par défaut, la recherche tient compte à la fois des mots exacts et du sens. Vous pouvez aussi ajouter des raccourcis pour affiner les résultats.

![Barre de recherche avec les raccourcis /semantic et /keywords mis en évidence](images/search-semantic-and-keywords.webp)

Dans une nouvelle sandbox, votre première recherche lance l'indexation des fichiers, ce qui peut prendre un peu de temps. Si cette première recherche ne renvoie aucun résultat, attendez la fin de l'indexation puis relancez-la.

| Syntaxe de recherche | Exemple | Ce qui est trouvé |
|---|---|---|
| `/semantic` | `/semantic weekend trip essentials` | Des notions proches, même si les mots exacts diffèrent. |
| `/keywords` | `/keywords rain jacket` | Les mots exacts dans les noms de fichiers ou leur contenu. |
| `[ext:...]` | `[ext:.md]` | Uniquement les fichiers portant cette extension. |
| `[filename:...]` | `[filename:packing-list.md]` | Les fichiers correspondant à ce nom. |
| `[tag]` | `[travel]` | Les chemins associés au tag `travel`. |

Survolez l'icône de livre à côté d'un fichier pour vérifier son état d'indexation (**Fichier indexé** lorsque le nom et le contenu sont tous deux consultables, ou **Nom du fichier indexé** lorsque seul le nom est indexé). Cliquez sur **Effacer** (×) dans le champ de recherche pour revenir à la liste du dossier.

## Prévisualiser et modifier des fichiers texte

Double-cliquez sur un fichier pour l'ouvrir. Les fichiers texte, code et Markdown s'ouvrent dans l'éditeur intégré. Cliquez sur **Enregistrer** ou appuyez sur Ctrl+S (Command+S sur Mac) avant de fermer, ou choisissez **Abandonner les modifications** si une alerte de modifications non enregistrées s'affiche.

Lorsque votre curseur se trouve en dehors de l'éditeur, les flèches gauche et droite permettent de passer d'un fichier à l'autre dans le dossier, et Échap ferme la visionneuse. Si un format de fichier n'a pas d'aperçu intégré, cliquez sur **Télécharger le fichier** pour l'ouvrir sur votre ordinateur.
