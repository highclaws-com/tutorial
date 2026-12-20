# Utiliser le Bureau à distance

Une fois que votre assistant peut se connecter à votre ordinateur en SSH via [Connexion sécurisée](002-Se-connecter-avec-Connexion-sécurisée.md?context=tutorial&mode=preview), vous et votre assistant pouvez également afficher et contrôler le bureau de cet ordinateur grâce à la passerelle facultative **Bureau à distance** (Remote Desktop) de votre sandbox.

## Activer le Bureau à distance et associer votre ordinateur

1. Ouvrez **Sandbox → ⋮ → Connecter un ordinateur → Bureau à distance** (Connect Computer → Remote Desktop) et activez **Autoriser le proxy de bureau à distance du sandbox** (Allow sandbox to proxy remote desktop).

![Fenêtre Bureau à distance (Remote Desktop) avec l'interrupteur du proxy mis en évidence](images/remote-desktop.webp)

2. Patientez quelques secondes jusqu'à ce que **Panneau de configuration** (Control Panel) devienne actif, puis cliquez sur le bouton de copie à côté du prompt de configuration, collez ce prompt sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview) et envoyez-le à votre assistant.

![Bouton de copie à côté du prompt de configuration du Bureau à distance](images/remote-desktop-controls.webp)

3. Demandez à votre assistant de configurer le partage d'écran ou la connexion de bureau à distance sur votre ordinateur. L'assistant dispose des instructions adaptées à votre système d'exploitation et peut vous demander le nom d'utilisateur ou le mot de passe de votre ordinateur avant de continuer.
4. Cliquez sur **Panneau de configuration** (Control Panel) dans la fenêtre **Bureau à distance**, puis sélectionnez la connexion créée par votre assistant pour vérifier que vous voyez et contrôlez l'écran de votre ordinateur dans le navigateur.

![Page du Bureau à distance listant les connexions sous Connexions récentes (Recent Connections) et Toutes les connexions (All Connections)](images/remote-desktop-connections.webp)

## Désactiver le Bureau à distance lorsque vous avez terminé

Comme le Bureau à distance diffuse l'écran de votre ordinateur en temps réel et consomme davantage de mémoire dans la sandbox lorsqu'il tourne, fermez l'onglet du bureau, vérifiez que votre assistant a terminé sa tâche et désactivez **Autoriser le proxy de bureau à distance du sandbox** dès que vous avez fini. Vos configurations de connexion enregistrées restent prêtes pour la prochaine fois.
