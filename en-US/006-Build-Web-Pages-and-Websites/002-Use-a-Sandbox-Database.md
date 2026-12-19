# Use a sandbox database

When a Home Page widget or website needs structured storage (such as a reading list, guestbook, or inventory tracker), create a dedicated PostgreSQL database inside your sandbox.

## Create a database

Open **Sandbox → ⋮ → Data Space → Create Database**, enter a name such as `reading-list`, and confirm. Pick a clear name up front, because databases cannot be renamed later.

![Data Space submenu with Create Database outlined](images/data-space-create-database.webp)

## Hand the connection prompt to your assistant

1. Expand your sandbox row and click **Database** next to `reading-list` to open **Database Details** (or open **Database → ⋮ → Prompt**).
2. Choose your preferred prompt language and click **Copy**. Because the copied text contains live database credentials, paste it only to an assistant inside this sandbox.

![Database Details for reading-list with a masked password and Copy outlined](images/reading-list-database-copy.webp)

3. On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), write a short request and paste the copied database prompt underneath it:

> Build a simple reading list tracker on my Home Page backed by this database, and seed it with two sample books:
>
> `<paste copied database prompt here>`

*(The password in the screenshot below is masked; your pasted prompt includes the real password.)*

![Home Page composer with the reading list request and masked database prompt outlined](images/reading-list-composer-prompt.webp)

## Check your tables and manage the database

Once the assistant finishes, click **Refresh** on **Sandbox**. The database row updates to show the table count and table names (such as **1 Tables** and **books**). Add a new book on your Home Page and refresh the page to confirm entries persist.

![Database row for reading-list with 1 Tables and the books table name outlined](images/reading-list-books-table.webp)

Open the database row's ⋮ menu anytime to copy its **Prompt** again, snapshot it with **Back Up Databases**, or remove a test database with **Delete Database**.
