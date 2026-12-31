# Faça backup de um sandbox

O backup do seu espaço de trabalho funciona em duas camadas: o **Backup de arquivos** (File Backup) arquiva todos os worktrees junto com os snapshots, e os **snapshots de recursos** salvam seus assistentes e logins do navegador no armazenamento de backup do sandbox. Você pode executar ambos enquanto o sandbox continua online.

## Arquive tudo com o Backup de arquivos

Para fazer backup dos seus arquivos sem excluir nada, abra **Worktree → ⋮ → Fazer backup dos arquivos** (Back Up Files) e clique em **Novo backup** (New Backup). Para arquivar todo o sandbox e depois excluí-lo, use a caixa de diálogo **Fazer backup e excluir** (Back Up and Delete). Ela primeiro percorre os snapshots dos seus assistentes, logins do navegador e bancos de dados (se houver), e depois o **Backup de arquivos** salva todos os worktrees junto com esses snapshots. É por isso que há várias etapas em vez de um único botão. Fechar a caixa de diálogo antes de clicar em **Confirmar** (Confirm) mantém seu sandbox em execução e intacto.

1. Abra **Sandbox → ⋮ → Fazer backup e excluir** (Back Up and Delete) e mantenha **Manter backup** (Keep backup) marcado.
2. Em **Assistente de IA** (AI Assistant), **Logins do navegador** (Browser Logins) e **Banco de dados** (Database, exibido apenas quando o sandbox tem um banco de dados), clique em **Novo backup** (New Backup), aguarde o novo snapshot aparecer no topo de **Snapshots de backup mais recentes** (Latest Backup Snapshots) e clique em **Próximo** (Next).

![Caixa de diálogo Fazer backup e excluir (Back Up and Delete) com Próximo (Next) destacado](images/backup-review.webp)

3. Em **Backup de arquivos**, clique em **Novo backup** e aguarde até que o registro de data e hora mostre **concluído** (finished). (**Confirmar** permanece desativado até que o **Backup de arquivos** seja mais recente do que os snapshots que você acabou de criar.) Use **Ver worktrees com backup** (View backed-up worktrees) para confirmar que seus arquivos estão no backup e depois clique em **Confirmar**.

![Etapa Backup de arquivos (File Backup) com Novo backup (New Backup) destacado](images/file-backup.webp)

![Etapa Backup de arquivos (File Backup) concluída com Ver worktrees com backup (View backed-up worktrees) e Confirmar (Confirm) destacados](images/file-backup-ready-to-confirm.webp)

![Navegador de arquivos de backup somente leitura com a pasta do worktree com backup destacada](images/read-only-backup-browser.webp)

4. Quando a exclusão terminar, ative **Todos os registros** (All Records, 1) no topo de **Sandbox** e expanda o item excluído para ver o **Backup de arquivos** retido marcado como **Com backup** (Backed Up, 2).

![Todos os registros (All Records, 1) ativado e o Backup de arquivos retido marcado como Com backup (Backed Up, 2)](images/all-records-file-backup-status.webp)

## Crie snapshots de assistentes e logins do navegador (opcional)

Você pode pular esta seção se usar apenas **Fazer backup e excluir** para arquivar tudo. Use-a se quiser disparar um snapshot manualmente ou ajustar os intervalos de backup e a retenção.

Expanda a linha do seu sandbox e abra o menu ⋮ de cada recurso para capturar seu estado:

**Assistente de IA → ⋮ → Fazer backup dos assistentes** (Back Up Assistants): salva personas, memórias, habilidades, tarefas agendadas, histórico de conversas e configurações dos assistentes. Marque **Backup automático** (Auto backup) para snapshots automáticos — por padrão, a cada 6 horas; altere o intervalo e quantos snapshots manter em **Opções avançadas** (Advanced options) — ou clique em **Novo backup** para capturar um imediatamente em **Snapshots de backup mais recentes**.

![Caixa de diálogo Fazer backup dos assistentes (Back Up Assistants) com Opções avançadas (Advanced options) expandidas e Novo backup (New Backup) destacados](images/backup-assistants.webp)

![Snapshot do assistente recém-criado destacado em Snapshots de backup mais recentes (Latest Backup Snapshots)](images/backup-assistants-done.webp)

**Navegador → ⋮ → Fazer backup dos logins** (Browser → ⋮ → Backup Logins): salva cookies de sessão iniciada e dados do perfil do navegador. Como esse snapshot reinicia brevemente o navegador compartilhado, certifique-se de que nenhum assistente esteja navegando antes de clicar em **Novo backup**.

![Caixa de diálogo Fazer backup dos logins (Backup Logins) com Novo backup (New Backup) destacado](images/backup-logins.webp)

Se o seu sandbox tiver um banco de dados, você pode fazer o backup dele da mesma forma que faz com seus assistentes, em **Banco de dados → ⋮ → Fazer backup dos bancos de dados** (Database → ⋮ → Back Up Databases).
