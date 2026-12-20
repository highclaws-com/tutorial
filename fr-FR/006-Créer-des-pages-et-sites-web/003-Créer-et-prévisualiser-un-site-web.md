# Créer et prévisualiser un site web

Lorsque vous souhaitez une page ou un site web autonome, demandez à votre assistant de le construire dans un worktree et de l'exposer selon votre besoin : un **Cloudflare Quick Tunnel** vous fournit un lien public temporaire accessible à toute personne tant que le tunnel est actif, une sous-route sous votre [page d'accueil](001-Personnaliser-la-page-de-discussion.md?context=tutorial&mode=preview) vous offre un lien privé stable réservé à votre compte connecté sans acheter de domaine, et la leçon suivante explique comment publier durablement sur votre propre domaine.

## Construire et prévisualiser avec un lien temporaire

**Cloudflare Quick Tunnel** crée un lien public temporaire `*.trycloudflare.com` que toute personne disposant de l'URL peut ouvrir, sans achat de domaine ni connexion à la sandbox. Comme le lien ne fonctionne que pendant l'exécution du tunnel, il est pensé pour un partage rapide plutôt que pour un hébergement permanent.

1. Sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview), décrivez le site que vous souhaitez en précisant :
   - **L'objectif et les sections** (par exemple une bannière de bienvenue, des fiches de recettes ou une galerie photo).
   - **Un worktree** (comme le worktree `practice` de [Fichiers et Worktrees](../002-Fichiers-et-Worktrees/001-Créer-un-worktree-et-ouvrir-un-fichier.md?context=tutorial&mode=preview)) afin que vos fichiers restent persistants et sauvegardés.
   - **Un lien public temporaire d'aperçu** pour pouvoir ouvrir et partager le site immédiatement.
   - **Une base de données** *(facultatif)* : créez d'abord une [base de données de sandbox](002-Utiliser-une-base-de-données-de-sandbox.md?context=tutorial&mode=preview) si votre site enregistre des contributions de visiteurs.

> Crée une page personnelle de recettes épurée pour Sunny Kitchen avec une bannière de bienvenue, trois fiches de recettes favorites et une section d'astuces rapides. Enregistre-la dans mon worktree `practice` et donne-moi un lien public temporaire d'aperçu.

Une fois que l'assistant a terminé, les fichiers du site apparaissent dans votre worktree.

![Explorateur de fichiers affichant les fichiers du site web dans votre worktree](images/website-index-html-file.webp)

2. L'assistant cloud vous envoie un lien d'aperçu. Ouvrez-le dans votre navigateur habituel pour vérifier la page ou la partager afin de recueillir un retour rapide, puis demandez des ajustements de texte, de couleurs ou de mise en page jusqu'à ce que le résultat vous convienne.

## Héberger un site privé sous votre page d'accueil

Héberger un site en tant que **sous-route** sous la page d'accueil de votre sandbox (par exemple `/recipes/` à partir de l'URL de votre page d'accueil) vous offre une adresse privée permanente sans acheter de domaine :

**URL stable :** Le lien reste identique dans le temps, contrairement à une URL Quick Tunnel temporaire.

**Aucun domaine ni configuration Cloudflare :** Vous n'avez ni à acheter de nom de domaine ni à configurer Cloudflare.

**Accès réservé au compte connecté :** L'accès est automatiquement limité à votre compte sandbox connecté ; le site reste privé et inaccessible aux visiteurs extérieurs.

Envoyez ce prompt sur votre page d'accueil :

> Rends mon site de recettes accessible depuis le chemin `/recipes/` de la page d'accueil de ma sandbox et envoie-moi le lien.

Ouvrez le lien `/recipes/` envoyé par l'assistant dans votre navigateur habituel pour consulter votre site privé.

## Déboguer la mise en page dans le navigateur partagé (facultatif)

Pendant qu'il crée ou ajuste une page, votre assistant peut l'exécuter sur un port interne (par exemple le port `8080` dans la capture d'écran) dans le [navigateur partagé](../003-Navigateur-web-partagé/001-Travailler-ensemble-dans-un-onglet-du-navigateur.md?context=tutorial&mode=preview), surtout pour inspecter et déboguer la mise en page. Vous aurez rarement besoin de cette vue, mais vous pouvez y jeter un œil à tout moment via **Navigateur** sur votre page d'accueil si vous souhaitez suivre l'avancement.

![Barre d'outils du Navigateur Agent (Agent Browser) avec l'adresse d'aperçu locale encadrée](images/agent-browser-local-address.webp)

Si un lien d'aperçu temporaire ou une sous-route privée sous la page d'accueil vous suffit, vous pouvez passer directement à [Connecter des modèles IA](../007-Connecter-des-modèles-IA/001-Connecter-un-modèle-avec-une-clé-API.md?context=tutorial&mode=preview). Pour publier durablement sous votre propre nom de domaine, poursuivez avec la leçon suivante.
