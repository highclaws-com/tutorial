# Leia registros e gerencie tarefas

Abra **Sandbox → ⋮ → Tarefas agendadas → Ver e gerenciar**, selecione seu assistente e clique no nome de qualquer tarefa para ver o que ela executou e por quê.

## Inspecione resultados e registros de execução

O painel de histórico abre com o **Prompt** ou **Script** da tarefa, seguido das execuções anteriores. Atividades não lidas exibem um ponto indicador tanto na linha da tarefa quanto no menu **⋮** do sandbox.

**Resultado da execução** (Run Result) mostra a resposta do assistente naquela execução.

**Parâmetros detalhados da execução** (Detailed run parameters) expande os detalhes técnicos, e **Processo de raciocínio** permite inspecionar **Uso de ferramentas**, **Metadados**, **Raciocínio da IA** ou o registro completo da execução quando disponível.

**Execução silenciosa** aparece quando uma verificação roda conforme o agendado, não encontra novidades para relatar e deixa de enviar uma notificação.

**Execuções com falha** registram quando a execução aconteceu e o que deu errado. Peça ao seu assistente no chat para ajustar a tarefa e acompanhe a próxima execução.

![Resultado concluído de Evening reminder com Parâmetros detalhados da execução (Detailed run parameters) destacado](images/evening-reminder-run-result.webp)

![Detalhes de execução expandidos com os campos silent e success destacados](images/run-details-silent-and-success.webp)

## Pause, acompanhe ou limpe tarefas

Abra o menu **⋮** na linha de uma tarefa (ou use o indicador de leitura ao lado da linha) para gerenciá-la:

![Menu da linha de tarefa com Pausar tarefa (Pause task) destacado](images/task-menu-pause-task.webp)

| Controle | O que faz |
|---|---|
| **Pausar tarefa** (Pause task) / **Retomar tarefa** | Interrompe ou reinicia futuras execuções agendadas. Ative **Incluir tarefas interrompidas** (Include Stopped Tasks) para ver tarefas pausadas. Tarefas únicas concluídas não podem ser retomadas; peça uma nova ao seu assistente. |
| **Acompanhar tarefa** (Watch task) / **Parar de acompanhar** (Unwatch task) | Inicia ou interrompe o registro de novas atualizações de execução neste painel. Parar de acompanhar **não** impede o agendamento de continuar rodando, e os registros anteriores continuam disponíveis. |
| **Marcar como lido** / **Marcar como não lido** | Clique no círculo ao lado de uma linha para alternar o ponto de não lido sem abrir o painel, ou clique em **Marcar tudo como lido** (Mark all as read) no topo para limpar todos os avisos não lidos daquele assistente. |
| **Excluir tarefa** (Delete task) | Remove permanentemente o agendamento após confirmar o nome da tarefa. |

![Lista de tarefas com o círculo de leitura ao lado de uma linha e o botão Marcar tudo como lido (Mark all as read) destacados](images/task-read-circle-and-mark-all.webp)

![Menu de uma tarefa não acompanhada com Acompanhar tarefa (Watch task) destacado](images/task-menu-watch-task.webp)

Clique em **Atualizar** (Refresh) sempre que modificar tarefas pelo chat para que a lista mostre o estado mais recente.

Próximo capítulo: [Personalize seus assistentes](../005-Personalize-seus-assistentes/001-Crie-um-assistente-e-defina-um-papel.md?context=tutorial&mode=preview).
