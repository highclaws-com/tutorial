# Publier sur votre propre domaine

Une fois que votre site vous convient dans [Créer et prévisualiser un site web](003-Créer-et-prévisualiser-un-site-web.md?context=tutorial&mode=preview), vous pouvez le publier sous votre propre nom de domaine avec **Cloudflare Tunnel**. Cloudflare gère automatiquement les certificats HTTPS et le routage, sans règles de pare-feu ni configuration serveur.

## Configurer un domaine dans Cloudflare

Si votre domaine est déjà actif dans Cloudflare, passez directement à **Connecter votre domaine avec Cloudflare Tunnel**.

**Besoin d'un domaine ?** [Cloudflare Registrar](https://dash.cloudflare.com) (**Domain Registration → Register Domains**) vend des domaines à prix coûtant et les ajoute directement à Cloudflare sans aucune configuration DNS. Des bureaux d'enregistrement abordables comme [Porkbun](https://porkbun.com), [Spaceship](https://www.spaceship.com) et [Namecheap](https://www.namecheap.com) conviennent aussi très bien. Vérifiez toujours le **tarif de renouvellement** en plus des promotions de première année.

**Vous avez acheté votre domaine ailleurs ?** Connectez-vous à [Cloudflare](https://dash.cloudflare.com), cliquez sur **Ajouter un domaine** (Add a domain), saisissez votre domaine sur le forfait **Free** et copiez les **deux serveurs de noms Cloudflare** affichés. Collez ces deux serveurs de noms dans la section **Serveurs de noms personnalisés** (Custom nameservers) chez votre bureau d'enregistrement, enregistrez, puis attendez que Cloudflare indique que le domaine est **Actif** (Active).

## Connecter votre domaine avec Cloudflare Tunnel

1. Dans la barre latérale du tableau de bord Cloudflare, ouvrez **Zero Trust** (le forfait Free suffit), allez dans **Networks → Connectors** (ou **Tunnels**) et cliquez sur **Create a tunnel**.
2. Choisissez **Cloudflared**, donnez un nom au tunnel (par exemple `my-website`), puis enregistrez.
3. Sur l'écran d'installation, sélectionnez **Linux** / **Debian** et copiez uniquement le jeton du tunnel : la longue chaîne `eyJ...` située après `--token`. Traitez ce jeton comme un mot de passe.
4. Envoyez ce prompt sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) :

> Publie mon site web situé dans `/worktrees/practice/my-website` à l'aide de ce jeton Cloudflare Tunnel :
>
> `<collez ici votre jeton de tunnel>`
>
> Maintiens le serveur du site et Cloudflare Tunnel actifs automatiquement après chaque redémarrage de la sandbox, et indique-moi quel port localhost saisir dans Cloudflare.

5. Une fois que l'assistant confirme que le tunnel est actif et que Cloudflare affiche **Healthy** (ou **Connected**), ouvrez **Published application routes** (ou **Public Hostname**), cliquez sur **Add a published application route**, puis enregistrez :

| Champ | Valeur à saisir |
|---|---|
| **Sous-domaine** (Subdomain) | Laissez vide pour votre domaine racine (`example.com`), ou saisissez `www` / `blog` pour un sous-domaine. |
| **Domaine** (Domain) | Sélectionnez votre domaine Cloudflare actif. |
| **Type de service** (Service Type) | `HTTP` |
| **URL** | `localhost:` suivi du port indiqué par votre assistant (par exemple `localhost:8080`). |

Ouvrez `https://yourdomain.com` dans n'importe quel navigateur pour voir votre site HTTPS en ligne.

## Mettre à jour votre site ou renouveler un jeton de tunnel

Pour mettre à jour votre site publié plus tard, décrivez la modification sur votre page d'accueil puis actualisez la page de votre site dans votre navigateur :

> Ajoute une section de desserts du week-end à `/worktrees/practice/my-website` et recharge le serveur web si nécessaire.

Votre site reste en ligne tant que votre sandbox fonctionne. Si un jeton de tunnel venait à être exposé, supprimez ce tunnel dans Cloudflare, créez-en un nouveau et envoyez le nouveau jeton à votre assistant.

Chapitre suivant : [Connecter des modèles IA](../007-Connecter-des-modèles-IA/001-Connecter-un-modèle-avec-une-clé-API.md?context=tutorial&mode=preview).
