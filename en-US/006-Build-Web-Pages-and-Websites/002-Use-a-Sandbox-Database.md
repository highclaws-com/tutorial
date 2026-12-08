# Use a sandbox database

When a Home Page widget or website needs structured storage (such as a reading list, guestbook, or inventory tracker), create a dedicated PostgreSQL database inside your sandbox.

## Create a database

Open **Sandbox → ⋮ → Data Space** (1) **→ Create Database** (2), enter a name such as `reading-list`, and confirm. Pick a clear name up front, because databases cannot be renamed later.

![Data Space (1) and Create Database (2) highlighted in the sandbox menu](images/create-database.webp)

## Hand the connection prompt to your assistant

1. Expand your sandbox row and click the `reading-list` database row to open **Database Details** (or open **Database → ⋮ → Prompt**).
2. Choose your preferred prompt language and click **Copy**. Because the copied text contains live database credentials, paste it only to an assistant inside this sandbox.

![Database Details dialog with Copy highlighted and credentials masked](images/database-details.webp)

3. On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), write a short request and paste the copied database prompt underneath it:

> Build a simple reading list tracker on my Home Page backed by this database, and seed it with two sample books:
>
> `<paste copied database prompt here>`

*(The password in the screenshot below is masked; your pasted prompt includes the real password.)*

![Home Page composer with the pasted database connection prompt highlighted](images/database-prompt-in-chat.webp)

## Check your tables and manage the database

Once the assistant finishes, click **Refresh** on **Sandbox**. The database row updates to show the table count and table names (such as **1 Tables** and **books**). Add a new book on your Home Page and refresh the page to confirm entries persist.

![Database row displaying 1 Tables and the books table](images/database-table-count.webp)

Open the database row's ⋮ menu anytime to copy its **Prompt** again, snapshot it with **Back Up Databases**, or remove a test database with **Delete Database**.
