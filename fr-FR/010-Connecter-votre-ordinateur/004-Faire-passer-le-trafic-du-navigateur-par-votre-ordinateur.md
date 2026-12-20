# Faire passer le trafic du navigateur par votre ordinateur

Certains sites web bloquent les adresses IP issues de centres de données cloud ou affichent des pages propres à une région. **Proxy de sortie** (Egress Proxy) fait passer le [navigateur partagé](../003-Navigateur-web-partagé/001-Travailler-ensemble-dans-un-onglet-du-navigateur.md?context=tutorial&mode=preview) de votre sandbox par la connexion Internet de votre propre ordinateur via un tunnel WireGuard chiffré.

Choisissez l'une des deux méthodes de configuration ci-dessous : demander à votre assistant ou tout configurer vous-même.

## Demander à votre assistant de configurer le proxy de sortie

Commencez par [connecter votre ordinateur avec Connexion sécurisée](002-Se-connecter-avec-Connexion-sécurisée.md?context=tutorial&mode=preview) et vérifiez que votre assistant peut s'y connecter. Envoyez ensuite ce prompt sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) :

> Configure le proxy de sortie afin que le navigateur partagé utilise la connexion Internet de mon ordinateur connecté. Dis-moi si tu as besoin de quoi que ce soit, puis vérifie que les sites web voient bien l'adresse IP de mon ordinateur.

Votre assistant démarre le proxy sur votre ordinateur et y bascule le navigateur partagé. Il peut d'abord demander si cet ordinateur dispose de son propre agent IA, ou demander une information de connexion issue de la console. Le navigateur partagé redémarre pendant le basculement : terminez donc d'abord ce que vous y avez d'ouvert.

Gardez votre ordinateur allumé et connecté à Internet tant que vous utilisez le proxy de sortie, sinon le navigateur partagé ne pourra plus charger de pages. Lorsque vous avez terminé, ouvrez **Navigateur Web → ⋮ → Proxy de sortie** (Browser → ⋮ → Egress Proxy) et désactivez **Commutateur du proxy de sortie** (Egress Switch). Arrêtez ensuite le proxy sur votre ordinateur : demandez à votre assistant de l'arrêter ou arrêtez vous-même `hc proxy` si vous l'avez lancé dans un terminal.

## Configurer le proxy de sortie vous-même

1. Installez l'outil en ligne de commande `hc` depuis les [versions de la CLI HighClaws](https://github.com/highclaws-com/cli/releases/latest) sur l'ordinateur dont vous souhaitez partager la connexion réseau.
2. Dans **Sandbox**, dépliez la ligne de votre sandbox et ouvrez **Navigateur Web → ⋮ → Proxy de sortie** (Browser → ⋮ → Egress Proxy).

![Menu de la ligne Navigateur Web (Browser) avec Proxy de sortie (Egress Proxy) mis en évidence](images/browser-menu.webp)

3. Exécutez `hc proxy` dans un terminal sur votre ordinateur. Lorsque l'outil vous y invite, copiez et collez **Point de terminaison WireGuard du serveur** (Server WireGuard Endpoint) et **Clé publique WireGuard du serveur** (Server WireGuard Public Key) depuis la fenêtre de la console dans votre terminal. S'il demande aussi une **Clé pré-partagée de WireGuard** (WireGuard Preshared Key), appuyez sur Entrée pour ignorer cette clé facultative.
4. `hc proxy` affiche une clé **Client WireGuard Public Key**. Collez-la dans le champ **Clé publique WireGuard du client** (Client WireGuard Public Key) de la fenêtre, activez **Commutateur du proxy de sortie** (Egress Switch) et attendez que le badge d'état affiche **Connecté** (Connected). Vous pouvez laisser la section **Options avancées** (Advanced options) repliée : elle ne contient que la clé pré-partagée facultative.

![Fenêtre Proxy de sortie (Egress Proxy) avec Commutateur du proxy de sortie (Egress Switch) mis en évidence au-dessus de la section Options avancées (Advanced options) repliée](images/egress-proxy.webp)

Ouvrez un onglet dans le navigateur partagé et visitez une page de vérification d'adresse IP pour confirmer que le trafic sort désormais par le réseau de votre ordinateur. Lorsque vous avez terminé, désactivez **Commutateur du proxy de sortie** et arrêtez `hc proxy` dans votre terminal.

## Autres actions de la ligne Navigateur Web

Le même menu ⋮ de la ligne **Navigateur Web** propose également :

- **Flux brut** (Raw Stream) : ouvre directement le flux vidéo en direct du navigateur sans l'interface du lecteur.
- **Fermer tous les onglets** (Close All Tabs) : ferme après confirmation tous les onglets ouverts dans le navigateur partagé (vérifiez d'abord que votre assistant n'est pas en pleine tâche).

Chapitre suivant : [Gérer votre sandbox et votre compte](../011-Gérer-votre-sandbox-et-votre-compte/001-Redémarrer-et-vérifier-votre-sandbox.md?context=tutorial&mode=preview).
