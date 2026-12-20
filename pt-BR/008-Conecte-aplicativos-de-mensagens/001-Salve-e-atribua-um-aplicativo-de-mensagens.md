# Salve e atribua um aplicativo de mensagens

Um conector salva os dados de que o HighClaws precisa para se conectar ao seu bot. Em **Sandbox**, você escolhe qual assistente responde por ele. Antes de testar, certifique-se de ter um sandbox no status **Pronto** (Ready) com um assistente funcionando.

## Escolha um aplicativo de mensagens

Abra o guia do seu aplicativo em uma segunda aba. Ele mostra passo a passo como obter os dados necessários e enviar sua primeira mensagem.

- [Conecte o Discord](002-Conecte-o-Discord.md?context=tutorial&mode=preview)
- [Conecte o Buzz](003-Conecte-o-Buzz.md?context=tutorial&mode=preview)
- [Conecte o Telegram](004-Conecte-o-Telegram.md?context=tutorial&mode=preview)
- [Conecte o Slack](005-Conecte-o-Slack.md?context=tutorial&mode=preview)
- [Conecte o Lark ou Feishu](006-Conecte-o-Lark-ou-Feishu.md?context=tutorial&mode=preview)
- [Conecte o Weixin](007-Conecte-o-Weixin.md?context=tutorial&mode=preview)
- [Conecte o LINE](008-Conecte-o-LINE.md?context=tutorial&mode=preview)
- [Conecte o Photon para iMessage](009-Conecte-o-Photon-para-iMessage.md?context=tutorial&mode=preview)
- Ou pule direto para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview)

## Salve o conector

1. Abra **Conectar → Conectores de mensagens** (Connect → Messaging Apps) e clique em **Conectar** (Connect) ao lado de **Atualizar** (Refresh).
2. Escolha **Provedor** (Provider) e siga o guia do seu aplicativo. Mantenha tokens e segredos em sigilo: o formulário pode exibi-los enquanto você digita.
3. Onde disponível, expanda **Opções avançadas** (Advanced options). **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) vem marcado por padrão. Para um bot privado, desmarque a opção e informe seu próprio ID em **Usuários permitidos** (Allowed Users). Separe vários IDs por vírgula, sem espaços. **Canal inicial** (Home Channel) define o destino das mensagens agendadas e não controla o acesso.
4. Clique em **Conectar** (Connect). No Weixin, conclua a confirmação no celular. Quando a nova linha aparecer, clique no nome dela, digite um rótulo como `Travel-bot` e pressione **Enter**.

![Tela Conectores de mensagens (Messaging Apps) mostrando Travel-bot com token ocultado e a coluna Sandboxes vinculados (Linked Sandboxes) vazia](images/telegram-saved-before-assignment.webp)

## Atribua o conector a um assistente

1. Em **Sandbox**, abra **⋮** na linha do sandbox desejado e escolha **Conectar app de mensagens** (Connect Messaging App).
2. Abaixo do nome do assistente, abra **Selecionar conector** (Select Connector) e marque o nome salvo. Mantenha marcados os outros aplicativos que esse assistente também deve continuar usando. Feche a lista e clique em **Confirmar** (Confirm).

![Diálogo Conectar mensagens (Connect Messaging App) com Travel-bot selecionado em Travel assistant e Confirmar (Confirm) abaixo](images/assistant-with-telegram-selected.webp)

Volte ao seu aplicativo e envie a mensagem de teste indicada no guia para confirmar que o bot responde.

## Mova ou remova um bot

Um sandbox pode usar vários bots distribuídos entre seus assistentes, mas um mesmo bot só pode pertencer a um assistente por vez, mesmo entre sandboxes diferentes. Para mover um bot, desmarque-o no assistente antigo, selecione-o no novo e clique em **Confirmar**. Para removê-lo, desmarque-o e clique em **Confirmar**. Para apagar também o cadastro salvo, abra **Conectar → Conectores de mensagens**, encontre a linha e escolha **⋮ → Excluir → Confirmar**. Renomear altera apenas o rótulo; para trocar credenciais ou configurações de acesso, exclua o cadastro antigo, salve um novo e atribua-o.
