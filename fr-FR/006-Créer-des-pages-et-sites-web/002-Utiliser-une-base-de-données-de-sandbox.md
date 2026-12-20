# Utiliser une base de données de sandbox

Lorsqu'un widget de votre page d'accueil ou un site web a besoin d'un stockage structuré (comme une liste de lecture, un livre d'or ou un suivi d'inventaire), créez une base de données PostgreSQL dédiée dans votre sandbox.

## Créer une base de données

Ouvrez **Sandbox → ⋮ → Espace de données → Créer une base de données** (Data Space → Create Database), saisissez un nom tel que `reading-list`, puis confirmez. Choisissez un nom clair dès le départ, car une base de données ne peut pas être renommée par la suite.

![Sous-menu Espace de données (Data Space) avec Créer une base de données (Create Database) encadré](images/data-space-create-database.webp)

## Transmettre le prompt de connexion à votre assistant

1. Dépliez la ligne de votre sandbox et cliquez sur **Base de données** (Database) à côté de `reading-list` pour ouvrir **Détails de la base de données** (Database Details) — ou ouvrez **Base de données → ⋮ → Prompt**.
2. Choisissez la langue souhaitée pour le prompt et cliquez sur **Copier** (Copy). Comme le texte copié contient des identifiants réels de base de données, ne le collez qu'à un assistant à l'intérieur de cette sandbox.

![Détails de la base de données (Database Details) pour reading-list avec mot de passe masqué et le bouton Copier (Copy) encadré](images/reading-list-database-copy.webp)

3. Sur votre [page d'accueil](../001-Démarrage-rapide/003-Ouvrir-votre-page-d-accueil.md?context=tutorial&mode=preview), rédigez une courte demande et collez le prompt de base de données copié juste en dessous :

> Crée sur ma page d'accueil un outil simple pour gérer ma liste de lecture à l'aide de cette base de données, avec deux livres d'exemple :
>
> `<collez ici le prompt de base de données copié>`

*(Le mot de passe dans la capture ci-dessous est masqué ; le prompt que vous collez contient le vrai mot de passe.)*

![Zone de saisie de la page d'accueil avec la demande de liste de lecture et le prompt de base de données masqué encadrés](images/reading-list-composer-prompt.webp)

## Vérifier vos tables et gérer la base de données

Une fois que l'assistant a terminé, cliquez sur **Actualiser** (Refresh) dans **Sandbox**. La ligne de la base de données se met à jour pour afficher le nombre de tables et leurs noms (par exemple **1 Tables** et **books**). Ajoutez un nouveau livre sur votre page d'accueil puis actualisez la page pour confirmer que les entrées sont bien conservées.

![Ligne de base de données pour reading-list avec 1 Tables et le nom de table books encadré](images/reading-list-books-table.webp)

Ouvrez à tout moment le menu ⋮ de la ligne de base de données pour copier à nouveau son **Prompt**, en créer un instantané avec **Sauvegarder les bases de données**, ou supprimer une base de test avec **Supprimer la base de données**.
