# Synchroniser des fichiers avec votre ordinateur

Lorsque vous souhaitez monter un worktree de sandbox comme un lecteur local ou transférer des fichiers dépassant la limite d'envoi du navigateur, ouvrez **Synchroniser les fichiers locaux** (Sync Local Files) sur ce worktree.

## Ouvrir la synchronisation de fichiers et choisir un mode

Dépliez votre sandbox et ouvrez **Worktree → ⋮ → Synchroniser les fichiers locaux** (Sync Local Files).

![Menu d'une ligne Worktree avec Synchroniser les fichiers locaux (Sync Local Files) mis en évidence](images/worktree-sync-menu.webp)

Choisissez le mode adapté à vos fichiers et à votre système d'exploitation :

![Fenêtre Synchroniser les fichiers (File Sync) affichant Mode simple (Simple Mode), Mode intermédiaire (Intermediate Mode) et Mode avancé (Advanced Mode)](images/file-sync.webp)

| Mode | Idéal pour | Limite de taille par fichier | Comment se connecter |
|---|---|---|---|
| **Mode simple** (Simple Mode) | Dossiers du quotidien sur macOS ou Windows (WebDAV HTTPS chiffré) | Jusqu'à **50 Mio** par fichier | Copiez **Adresse WebDAV** (WebDAV Address) et **Mot de passe** (Password ; utilisez `rsync` si un nom d'utilisateur est demandé). Sur macOS, ouvrez le Finder → **Aller → Se connecter au serveur**. Sur Windows, ouvrez l'Explorateur de fichiers → clic droit sur **Ce PC** → **Connecter un lecteur réseau** et collez l'adresse HTTPS. |
| **Mode intermédiaire** (Intermediate Mode) | Fichiers multimédias plus volumineux sur macOS (WebDAV HTTP direct, non chiffré) | Jusqu'à **2 Gio** par fichier | Fonctionne nativement dans le Finder sur macOS (**Aller → Se connecter au serveur**). Windows bloque par défaut le WebDAV HTTP non chiffré, sauf si vous modifiez le Registre ; privilégiez donc **Mode simple** ou **Mode avancé** sur Windows. |
| **Mode avancé** (Advanced Mode) | Dossiers volumineux, bases de code ou transferts avec reprise (`rsync`) | Jusqu'au quota de stockage de votre sandbox | Copiez **Commande d'exemple** (Example Command) et exécutez-la dans un terminal où `rsync` est installé, par exemple un shell WSL sur Windows. |

![Mode intermédiaire (Intermediate Mode) avec Adresse WebDAV (WebDAV Address) masquée et mise en évidence](images/file-sync-intermediate.webp)

## Lancer un transfert rsync ou renouveler les identifiants

Utilisez toujours les boutons de copie situés à côté des adresses, des mots de passe et de **Commande d'exemple** (Example Command) afin que rien ne soit tronqué.

![Bouton de copie à côté de la commande d'exemple masquée](images/file-sync-advanced.webp)

Dans **Mode avancé** (Advanced Mode), copiez **Commande d'exemple** (Example Command), collez-la dans votre terminal et appuyez sur Entrée. Elle enregistre votre jeton pour cette fenêtre de terminal et vérifie la connexion en affichant le nom du worktree.

Dans la même fenêtre, essayez les commandes ci-dessous. Remplacez `<url>` par l'adresse commençant par `rsync://` dans votre **Commande d'exemple** et conservez chaque `/` exactement comme indiqué.

**Lister les fichiers du worktree** :

```bash
rsync <url>/
```

**Télécharger tout le worktree** dans un dossier `practice-copy` sur votre ordinateur :

```bash
rsync -av <url>/ ./practice-copy/
```

**Envoyer un fichier** dans le worktree :

```bash
rsync -av ./practice-copy/notes.md <url>/
```

La copie remplace les fichiers portant le même nom, même s'ils sont plus récents : commencez donc par un petit fichier. Pour davantage de commandes, consultez la [documentation officielle de rsync](https://rsync.samba.org/documentation.html).

Cliquez à tout moment sur **Renouveler le jeton** (Rotate Token, ↻) pour obtenir un nouveau mot de passe valable pour WebDAV et `rsync`. L'ancien cesse aussitôt de fonctionner : mettez donc à jour tous vos lecteurs connectés ou scripts.
