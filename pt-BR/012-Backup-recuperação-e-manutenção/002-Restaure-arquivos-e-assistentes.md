# Restaure arquivos e assistentes

A restauração cria um novo sandbox a partir de um backup retido, trazendo de volta os worktrees e snapshots que você escolher. Use-a para recuperar seu espaço de trabalho depois de substituir ou excluir um sandbox e, em seguida, reconecte contas externas, como modelos e aplicativos de mensagens.

## Crie um novo sandbox a partir de um backup retido

1. Em **Sandbox**, clique em **Criar** (Create), abra **Usar armazenamento de backup** (Use Backup Storage, 1) e escolha o backup arquivado do seu sandbox (use o ícone de limpar se decidir começar em branco).

![Caixa de diálogo Criar sandbox (Create Sandbox) com a lista suspensa Usar armazenamento de backup (Use Backup Storage, 1) aberta mostrando o backup retido](images/restore-select-backup-storage.webp)

2. Digite um **Nome** (Name, 1) e escolha **Unidades de computação** (Compute units) com armazenamento suficiente para seus arquivos arquivados mais espaço livre para trabalhar. Com o backup arquivado selecionado em **Usar armazenamento de backup**, mantenha marcados os snapshots que deseja restaurar em **Backups para restaurar ao iniciar** (Backups to restore at startup). **Modelo de IA inicial** (Initial AI Model) é desativado automaticamente quando você restaura perfis de **Assistente de IA** (AI Assistant). Depois, clique em **Criar** (Create, 2).

![Caixa de diálogo Criar sandbox (Create Sandbox) com um backup selecionado e Nome (Name, 1) e Criar (Create, 2) destacados](images/restore-sandbox-name-and-create.webp)

3. Enquanto o novo sandbox mostra **Criando** (Creating, 1) e depois **Instalando** (Installing), o registro de **Backup de arquivos** (File Backup) muda para **Em uso** (Claimed, 2) para que outro sandbox não possa sobrescrevê-lo. Aguarde até aparecer **Pronto** (Ready).

![Novo sandbox com status Criando (Creating, 1) e o registro de Backup de arquivos com status Em uso (Claimed, 2) destacados](images/restore-creating-and-claimed-status.webp)

## Verifique seu espaço de trabalho restaurado e reconecte as credenciais

1. Expanda o sandbox **Pronto** para confirmar que seus worktrees e bancos de dados voltaram, como o worktree `practice` (1) e o banco de dados `reading-list` (2) com sua tabela `books`.

![Sandbox Pronto (Ready) expandido com o worktree restaurado practice (1) e o banco de dados reading-list (2) destacados](images/restored-worktree-and-database.webp)

2. Reconecte os modelos dos seus assistentes. Os assistentes restaurados mantêm seus nomes, personas, memórias, habilidades, tarefas agendadas e histórico de conversas, mas as credenciais externas são desvinculadas por segurança. Abra **Sandbox → ⋮ → Configurar assistentes de IA** (Configure AI Assistants), escolha um modelo de IA no campo **Selecionar modelo** (Select Model) de cada assistente e clique em **Confirmar** (Confirm); suas conexões salvas continuam prontas em **Conectar** (Connect).

![Caixa de diálogo Configurar assistentes de IA (Configure AI Assistants) com os campos Selecionar modelo (Select Model) dos dois assistentes restaurados destacados](images/restored-assistants-select-model.webp)

3. Reatribua os [aplicativos de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview) e [cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview) que você usava antes.
4. Abra a [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview) do seu novo sandbox para ver suas conversas anteriores em **Recentes** (Recent) na barra lateral, envie uma mensagem rápida de teste e verifique **Tarefas agendadas → Ver e gerenciar** (Scheduled Tasks → View & Manage) antes de contar com tarefas recorrentes.

![Barra lateral da página inicial com as conversas restauradas em Recentes (Recent) destacadas](images/restored-recent-chats-sidebar.webp)

Se parecer que está faltando algum recurso novo, [pergunte aos seus assistentes o que vale a pena atualizar](003-Atualize-seu-sandbox-e-sua-página-inicial.md?context=tutorial&mode=preview).

Depois de verificar que tudo voltou corretamente, você pode remover backups arquivados antigos que não usa mais em **Todos os registros** (All Records) pelo menu ⋮ → **Excluir** (Delete).

## Reinstale ferramentas do sistema após a restauração

Apenas arquivos armazenados em worktrees são mantidos no backup. Ferramentas do sistema e pacotes instalados em outros locais do sandbox não são restaurados, então peça ao seu assistente para reinstalar o que você precisar.
