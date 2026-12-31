# Reinicie e verifique seu sandbox

Use estes controles quando seu sandbox ou o navegador parar de responder. Uma causa comum é ficar sem memória; a próxima seção mostra como verificar CPU, memória e armazenamento.

## Reinicie um sandbox ou o navegador dele

Abra **Sandbox → ⋮ → Reiniciar sandbox** (Restart Sandbox).

![Menu do sandbox com Reiniciar sandbox (Restart Sandbox) destacado](images/restart-menu.webp)

- Se um assistente ou a página inicial travar, deixe **Forçar reinicialização** (Force restart) desmarcado. Apenas os assistentes e a página inicial são reiniciados; o navegador e os bancos de dados continuam em execução.
- Se todo o sandbox estiver congelado, marque **Forçar reinicialização** (Force restart). Isso reinicia o sandbox inteiro, incluindo o navegador e os bancos de dados, leva cerca de 3 a 5 minutos e pode fazer você perder trabalho não salvo.

Clique em **Confirmar** (Confirm) e aguarde o status voltar para **Pronto** (Ready).

![Caixa de diálogo Reiniciar sandbox (Restart Sandbox) com Forçar reinicialização (Force restart) marcado, o aviso e o botão Confirmar (Confirm) destacado](images/restart-confirm.webp)

Se apenas o navegador compartilhado precisar ser reiniciado (ou se você quiser liberar memória do sandbox), use **Sandbox → ⋮ → Fechar navegador** (Close Browser) ou **Iniciar navegador** (Start Browser) sem reiniciar o sandbox inteiro. Ao desativar um sandbox, use **Fazer backup e excluir** (Back Up and Delete) para criar antes um snapshot do que deseja manter.

## Verifique CPU, memória e armazenamento em tempo real

Abra **Sandbox → ⋮ → Monitor de recursos** (Resource monitor) e alterne entre **10 min**, **1 hora** (1 hour), **24 horas** (24 hours) e **3 dias** (3 days). Passe o cursor sobre o gráfico para ler os horários exatos, clique em **Atualizar** (Refresh, ↻) para obter a medição mais recente ou clique no ID do sandbox ao lado dos intervalos de tempo para copiá-lo. O uso de disco dos worktrees também aparece diretamente em cada linha **Worktree** expandida.

Se a pressão de CPU, memória ou armazenamento continuar alta, escolha mais **Unidades de computação** (Compute units) em [Conta → Alterar plano](003-Altere-ou-cancele-seu-plano.md?context=tutorial&mode=preview), [faça backup do sandbox atual](../012-Backup-recuperação-e-manutenção/001-Faça-backup-de-um-sandbox.md?context=tutorial&mode=preview) e crie um novo sandbox com a alocação maior.

![Caixa de diálogo Monitor de recursos (Resource monitor) com as abas de intervalo de tempo destacadas](images/resource-monitor.webp)
