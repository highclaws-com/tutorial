# Use um banco de dados do sandbox

Quando um widget da página inicial ou um site precisar de armazenamento estruturado (como uma lista de leitura, livro de visitas ou controle de estoque), crie um banco de dados PostgreSQL dedicado dentro do seu sandbox.

## Crie um banco de dados

Abra **Sandbox → ⋮ → Espaço de dados → Criar banco de dados** (Data Space → Create Database), digite um nome como `reading-list` e confirme. Escolha um nome claro desde o início, pois os bancos de dados não podem ser renomeados depois.

![Submenu Espaço de dados (Data Space) com Criar banco de dados (Create Database) destacado](images/data-space-create-database.webp)

## Envie o prompt de conexão para o seu assistente

1. Expanda a linha do seu sandbox e clique em **Banco de dados** (Database) ao lado de `reading-list` para abrir **Detalhes do banco de dados** (Database Details) — ou abra **Banco de dados → ⋮ → Prompt**.
2. Escolha o idioma de sua preferência para o prompt e clique em **Copiar** (Copy). Como o texto copiado contém credenciais reais do banco de dados, cole-o apenas na conversa com um assistente deste sandbox.

![Detalhes do banco de dados (Database Details) de reading-list com senha mascarada e o botão Copiar (Copy) destacado](images/reading-list-database-copy.webp)

3. Na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview), escreva um pedido curto e cole o prompt do banco de dados copiado logo abaixo:

> Crie um rastreador simples de lista de leitura na minha página inicial usando este banco de dados e preencha com dois livros de exemplo:
>
> `<cole aqui o prompt do banco de dados copiado>`

*(A senha na captura de tela abaixo está mascarada; o prompt que você colar inclui a senha real.)*

![Caixa de mensagem da página inicial com o pedido da lista de leitura e o prompt do banco de dados mascarado destacados](images/reading-list-composer-prompt.webp)

## Verifique suas tabelas e gerencie o banco de dados

Quando o assistente terminar, clique em **Atualizar** (Refresh) em **Sandbox**. A linha do banco de dados é atualizada para mostrar a quantidade e os nomes das tabelas, como **1 tabelas** (1 Tables) e **books**. Adicione um novo livro na sua página inicial e atualize a página para confirmar que os registros permanecem salvos.

![Linha do banco de dados reading-list com 1 tabelas (1 Tables) e o nome da tabela books destacado](images/reading-list-books-table.webp)

Abra o menu ⋮ da linha do banco de dados quando quiser para copiar o **Prompt** novamente, criar um snapshot com **Fazer backup dos bancos de dados** ou remover um banco de teste com **Excluir banco de dados**.
