# Utiliser les visionneuses de fichiers

Ouvrir un fichier dans un [worktree](001-Créer-un-worktree-et-ouvrir-un-fichier.md?context=tutorial&mode=preview) charge des commandes adaptées à son format dans la visionneuse. La barre supérieure sombre agit sur le **fichier**, tandis que les commandes dans la zone d'affichage agissent sur le **document ou le média** lui-même.

![Barre supérieure de la visionneuse avec les flèches de navigation et les actions sur le fichier mises en évidence](images/viewer-navigation-and-file-actions.webp)

**En haut à gauche** : **Fichier précédent** et **Fichier suivant** permettent de passer d'un fichier à l'autre dans le dossier courant.

**En haut à droite (de gauche à droite)** : **Actualiser** recharge l'aperçu du fichier, **Télécharger** enregistre une copie locale sur votre appareil, **Plein écran** agrandit la visionneuse à toute la fenêtre (et revient en mode **Fenêtré**) et **Fermer** quitte la visionneuse.

## Lire des PDF et inspecter des images

Ouvrez un PDF de plusieurs pages pour naviguer avec **Page précédente** et **Page suivante**, ou basculez entre **Page simple** (Single page) et l'affichage en double page **Deux pages** (Two pages).

![Visionneuse PDF avec les commandes de page et le sélecteur Page simple (Single page) / Deux pages (Two pages) mis en évidence](images/pdf-page-controls-and-two-pages.webp)

Ouvrez une image et zoomez avec **−**, **+** ou la molette de la souris. Faites glisser l'image pour explorer les détails, puis cliquez sur **Réinitialiser** (Reset) pour la réajuster à l'écran.

![Visionneuse d'images avec les commandes de zoom et le bouton Réinitialiser (Reset) mis en évidence](images/image-zoom-controls.webp)

## Lire des fichiers audio et vidéo

Dans le lecteur audio, faites glisser la barre de progression pour vous déplacer dans la piste, ou utilisez les commandes de lecture pour cliquer sur **Lecture** / **Pause** et **Reculer de 15 secondes** ou **Avancer de 30 secondes**.

![Lecteur audio avec la barre de progression ainsi que les commandes de lecture et de saut mises en évidence](images/audio-timeline-and-playback-controls.webp)

Dans le lecteur vidéo, double-cliquez (ou appuyez deux fois) sur le côté gauche ou droit de l'image pour avancer ou reculer de 15 secondes. Les vidéos repartent automatiquement en boucle à la fin. Sur le côté droit de la barre du lecteur :

**Capturer une image** (icône d'appareil photo) télécharge l'image actuelle de la vidéo.

**Paramètres** ajuste **Vitesse de lecture** (Play Speed) et **Décalage des sous-titres** (Subtitle Offset). Si un fichier `.srt`, `.ass` ou `.vtt` porte le même nom que la vidéo dans le même dossier (`movie.srt` à côté de `movie.mp4`), les sous-titres se chargent automatiquement.

**Image dans l'image** place la vidéo dans une fenêtre flottante dans un coin pendant que vous parcourez d'autres fichiers.

**Plein écran web** et **Plein écran** agrandissent la lecture à l'onglet du navigateur ou à tout votre écran (Safari sur les appareils Apple affiche aussi **AirPlay**).

![Lecteur vidéo avec les boutons Capturer une image, Paramètres et d'affichage mis en évidence](images/video-player-controls.webp)

![Menu Paramètres du lecteur vidéo avec Play Speed et Subtitle Offset mis en évidence](images/video-settings-speed-and-subtitle-offset.webp)

## Essayer les visionneuses de fichiers

Ouvrez ces fichiers dans le worktree de ce chapitre pour tester chaque visionneuse. Le gestionnaire de fichiers peut accéder aux sept formats et les prévisualiser.

- **Vidéo MP4** : [sample-video.mp4](sample-files/sample-video.mp4?context=tutorial&mode=preview)
- **Document DOCX** : [sample-document.docx](sample-files/sample-document.docx?context=tutorial&mode=preview)
- **Présentation PPTX** : [sample-presentation.pptx](sample-files/sample-presentation.pptx?context=tutorial&mode=preview)
- **Fichier PDF** : [sample-itinerary.pdf](sample-files/sample-itinerary.pdf?context=tutorial&mode=preview)
- **Audio MP3** : [sample-audio.mp3](sample-files/sample-audio.mp3?context=tutorial&mode=preview)
- **Image JPG** : [sample-photo.jpg](sample-files/sample-photo.jpg?context=tutorial&mode=preview)
- **Feuille de calcul XLSX** : [sample-budget.xlsx](sample-files/sample-budget.xlsx?context=tutorial&mode=preview)

## Prévisualiser du Markdown et des formules mathématiques

Les fichiers Markdown (`.md`) s'ouvrent en mode **Aperçu** (Preview). Utilisez le sélecteur en haut à droite pour passer à **Modifier** (Edit) afin d'éditer le texte source, ou à **Split** (vue scindée) pour afficher la source et l'aperçu côte à côte (cliquez sur **Enregistrer** après modification).

L'aperçu affiche aussi les formules mathématiques LaTeX. Entourez les formules en ligne de signes dollar simples (`$...$`) et placez les équations en bloc entre doubles signes dollar (`$$`). Les délimiteurs standard `\(...\)` et `\[...\]` fonctionnent également. Collez cet exemple dans un fichier `.md` pour essayer :

```markdown
## Road trip fuel

Each leg uses about $L = \frac{d}{e}$ liters,
where $d$ is the distance and $e$ is the fuel economy.

$$
\text{Total cost} = p \sum_{i=1}^{n} \frac{d_i}{e_i}
$$
```

![Visionneuse Markdown en vue scindée avec formules mathématiques rendues et le sélecteur Aperçu (Preview), Modifier (Edit) et Split mis en évidence](images/markdown-view-toggle-and-math.webp)

## Modifier des documents et des fichiers graphiques

**Texte et code** s'ouvrent dans l'éditeur de texte intégré.

**Documents Office** (tels que `.docx`, `.xlsx` et `.pptx`) s'ouvrent dans l'éditeur Office intégré.

**Images avec calques** (telles que `.psd` et `.xcf`) s'ouvrent dans l'éditeur Photopea intégré.

Chapitre suivant : [Navigateur web partagé](../003-Navigateur-web-partagé/001-Travailler-ensemble-dans-un-onglet-du-navigateur.md?context=tutorial&mode=preview).
