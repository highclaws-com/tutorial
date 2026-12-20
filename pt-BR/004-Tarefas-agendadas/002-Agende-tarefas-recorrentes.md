# Agende tarefas recorrentes

Depois de testar uma [tarefa única](001-Execute-uma-tarefa-uma-vez.md?context=tutorial&mode=preview), você pode configurar tarefas que se repetem em uma programação diária ou semanal.

## Defina primeiro o fuso horário do seu sandbox

Abra **Sandbox → ⋮ → Tarefas agendadas → Definir fuso horário** (Set Timezone), escolha sua cidade ou região em **Fuso horário** (Timezone) e clique em **Confirmar** (Confirm). Tanto as tarefas agendadas quanto o navegador compartilhado usam esse relógio.

![Janela Definir fuso horário (Set Timezone) com o seletor de fuso horário e Confirmar (Confirm) destacados](images/set-timezone-select-and-confirm.webp)

## Crie uma programação recorrente

Informe ao seu assistente o nome da tarefa, com que frequência ela deve rodar e tudo o que ele precisa saber (como qual pasta ler ou onde salvar):

> Todo sábado às 9h00, execute uma tarefa chamada Weekend ideas que sugira três atividades ou receitas para o fim de semana. Mantenha o resultado em Tarefas agendadas.

Aguarde até o assistente confirmar que a tarefa foi agendada e abra **Sandbox → ⋮ → Tarefas agendadas → Ver e gerenciar** para conferir. Tarefas recorrentes mostram o horário da próxima execução e a recorrência — como **Às 09:00, somente no sábado** (At 09:00, only on Saturday) — e permanecem no estado **Agendada** (Scheduled) entre uma execução e outra.

![Linha Weekend ideas com o próximo horário de execução, a recorrência e o estado Agendada (Scheduled) destacados](images/weekend-ideas-next-run-and-state.webp)

## Receba resultados automaticamente com um aplicativo de mensagens

As tarefas agendadas não conseguem enviar notificações ativas para o navegador web. Se você mantiver os resultados em **Ver e gerenciar**, eles ficam salvos lá até você abrir o painel e conferir por conta própria.

Para que uma tarefa agendada entregue resultados automaticamente para você, conecte e atribua primeiro pelo menos um [aplicativo de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview) com um destino configurado. Depois de conectado, você pode pedir ao assistente para enviar os resultados direto para o chat:

> Atualize a tarefa Weekend ideas para que cada execução de sábado envie o resultado para o meu chat do Telegram.

Você também pode pedir, de dentro de uma conversa no aplicativo de mensagens, que os próximos resultados agendados sejam enviados de volta para o mesmo chat.

Se quiser escolher livremente qual canal recebe as atualizações agendadas, evite restringir canais durante a configuração:

- Nas configurações do bot do seu aplicativo de mensagens, verifique se o bot foi convidado para os canais que você pretende usar e tem permissão para ver canais e enviar mensagens neles (por exemplo, **Ver canais** e **Enviar mensagens** no Discord).
- Em **Opções avançadas** no formulário do conector, deixe **Canais permitidos** (Discord) ou **Canais monitorados** (Buzz) em branco para que o assistente possa responder em qualquer canal em que entrar. Definir **Canal inicial** apenas escolhe um destino padrão e não prende você a um único canal.
