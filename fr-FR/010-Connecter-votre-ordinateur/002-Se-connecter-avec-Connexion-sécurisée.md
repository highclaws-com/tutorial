# Se connecter avec Connexion sécurisée

**Connexion sécurisée** (Safe Connect) offre à votre assistant cloud une connexion chiffrée vers votre ordinateur local. Elle peut remplacer une IA locale en gardant le contexte de vos tâches au même endroit dans le cloud, au lieu de devoir le synchroniser entre vos appareils. La connexion est privée et anonyme.

## Ajouter votre ordinateur dans la console

1. Dans **Sandbox**, ouvrez **Sandbox → ⋮ → Connecter un ordinateur → Connexion sécurisée** (Connect Computer → Safe Connect).

![Sous-menu Connecter un ordinateur (Connect Computer) avec Connexion sécurisée (Safe Connect) mis en évidence](images/connect-computer-safe-connect-menu.webp)

2. Saisissez un nom d'appareil (de 1 à 32 lettres minuscules, chiffres ou tirets, par exemple `my-laptop`) puis cliquez sur **Ajouter** (Add). Créez une entrée distincte pour chaque ordinateur que vous connectez. (Si vous sautez cette étape, l'application de bureau `hc-gui` peut aussi créer automatiquement une entrée par défaut à partir du nom d'hôte de votre ordinateur.)

![Bouton Ajouter (Add) à côté du champ de nom d'appareil](images/safe-connect.webp)

## Se connecter au client de bureau

1. Téléchargez le [client de bureau HighClaws](https://github.com/highclaws-com/cli/releases/latest) pour votre système d'exploitation et ouvrez `hc-gui` sur cet ordinateur.
2. Cliquez sur **Ouvrir le navigateur** (Open Browser), connectez-vous à votre compte HighClaws, cliquez sur **Copier le code** (Copy code) sur la page web, collez-le dans **Code de connexion** (Login code), puis cliquez sur **Se connecter** (Login).

![Client de bureau avec le bouton Ouvrir le navigateur (Open Browser) et le champ Code de connexion (Login code) mis en évidence](images/hc-gui-login.webp)

Utilisez le sélecteur de langue en bas de la fenêtre de connexion si vous souhaitez basculer `hc-gui` dans une autre langue.

## Connecter et vérifier le tunnel

1. Repérez votre sandbox et votre appareil dans `hc-gui`, puis cliquez sur **Connecter** (Connect) ; utilisez **Précédent** (Previous) / **Suivant** (Next) si vous avez beaucoup d'appareils, ou **Réessayer** (Retry) si votre réseau s'est reconnecté.

![Ligne d'appareil du client de bureau avec le bouton Connecter (Connect) mis en évidence](images/hc-gui-connect.webp)

2. Dès que **Connexion…** (Connecting…) passe à **Déconnecter** (Disconnect, 1), le tunnel est actif. Laissez `hc-gui` ouvert (dans sa fenêtre ou dans la zone de notification) tant que vous souhaitez maintenir le tunnel actif ; **Se déconnecter** (Log out, 2) efface votre session sur le client de bureau.

![Client de bureau connecté avec les boutons Déconnecter (Disconnect, 1) et Se déconnecter (Log out, 2) mis en évidence](images/hc-gui-disconnect-and-log-out.webp)

3. Dans la fenêtre **Connexion sécurisée** de la console, vérifiez que le même appareil affiche un point d'état vert.

![Fenêtre Connexion sécurisée (Safe Connect) avec l'appareil connecté et son point d'état vert mis en évidence](images/safe-connect-device-connected.webp)

`hc-gui` n'est qu'un connecteur léger : il maintient le tunnel ouvert depuis sa fenêtre ou la zone de notification. Le point vert signifie que le tunnel est établi. Il ne signifie pas encore que votre assistant peut se connecter à votre ordinateur : c'est ce que vous allez configurer ensuite.

## Autoriser votre assistant à se connecter en SSH

Votre assistant se connecte à votre ordinateur via **SSH**, une méthode standard pour utiliser un ordinateur à distance. SSH doit être activé sur l'ordinateur lui-même. Le plus simple est de demander de l'aide à votre assistant cloud.

Sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview), envoyez :

> Mon ordinateur est connecté via Connexion sécurisée. Aide-moi à activer SSH dessus, puis vérifie que tu peux te connecter. Si SSH n'est pas encore prêt, explique-moi comment le configurer localement.

Votre assistant peut vous demander le nom d'utilisateur et le mot de passe du compte à utiliser. Tant que SSH n'est pas activé, il peut seulement vous guider. Si un agent IA local tourne déjà sur cet ordinateur, dites-le à votre assistant cloud : il pourra vous fournir un prompt à coller dans votre agent local.

**Configuration technique** : sur macOS, activez **Session à distance** dans **Réglages Système → Général → Partage**. Sur Debian ou Ubuntu, exécutez `sudo apt install openssh-server`. Sur Windows, suivez les [étapes du serveur SSH Windows](https://github.com/highclaws-com/cli#windows-ssh-server). Si vous préférez la CLI, déconnectez `hc-gui`, copiez le point de terminaison dans **Connexion sécurisée**, exécutez `hc safe-expose` et collez le point de terminaison lorsqu'il est demandé. Gardez le terminal ouvert tant que la connexion est active.

Demandez ensuite à votre assistant cloud :

> Vérifie que tu peux te connecter à mon ordinateur en SSH.

## Voir votre écran avec Bureau à distance (facultatif)

Une fois que votre assistant peut se connecter, passez à [Utiliser le Bureau à distance](003-Utiliser-le-Bureau-à-distance.md?context=tutorial&mode=preview) pour afficher et contrôler votre bureau depuis le navigateur.

## Gérer la connexion

| Commande | Effet |
|---|---|
| **Déconnecter** (Disconnect) dans `hc-gui` | Ferme le tunnel. Cliquez sur **Connecter** (Connect) pour le rouvrir. |
| **Se déconnecter** (Log out) dans `hc-gui` | Vous déconnecte de l'application. Cela ne ferme pas un tunnel déjà ouvert : cliquez donc d'abord sur **Déconnecter**. |
| **Quitter** (Quit) dans le menu contextuel de l'icône **HighClaws** de la zone de notification | Ferme le tunnel et ferme `hc-gui`. |
| **Renouveler la clé** (Rotate Key, ↻) dans **Connexion sécurisée** | Ferme le tunnel et désactive l'ancienne clé. Pour vous reconnecter en ligne de commande, cliquez à nouveau sur **Copier** (Copy), exécutez `hc safe-expose --reset` et collez la nouvelle valeur. |
| Icône de corbeille dans **Connexion sécurisée** | Ferme le tunnel et retire l'appareil. |
