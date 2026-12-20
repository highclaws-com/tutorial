# Conecte o Telegram

## Crie seu bot no Telegram

1. Abra [@BotFather](https://t.me/BotFather), toque em **Iniciar** (Start) e envie `/newbot`.
2. Defina um nome de exibição para o bot e um nome de usuário disponível que termine com `bot`. Guarde o link do seu novo bot e copie o token da API HTTP em sigilo.
3. Para um bot pessoal, envie uma mensagem para [@userinfobot](https://t.me/userinfobot) e copie seu ID numérico de usuário. Nunca envie o token do bot para ele.

## Conecte sua conta

Abra **Conectar → Conectores de mensagens → Conectar → Telegram** (Connect → Messaging Apps → Connect → Telegram). Cole o **Token do bot** (Bot Token) completo, incluindo os dígitos antes dos dois-pontos. Em **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) e digite seu ID de usuário em **Usuários permitidos** (Allowed Users), usando apenas dígitos. O número no início do token identifica o bot.

Quando houver apenas um usuário permitido, o HighClaws usa esse ID como **Canal inicial** (Home Channel) se o campo ficar em branco. Se você liberar acesso para várias pessoas, informe aqui um ID numérico de usuário para receber mensagens agendadas. **Nome do canal inicial** (Home Channel Name) é um rótulo opcional.

![Formulário do Telegram com Token do bot (Bot Token), um ID numérico em Usuários permitidos (Allowed Users) e Permitir que qualquer pessoa use este bot (Let anyone use this bot) desmarcado](images/telegram-private-user.webp)

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview). Abra o link do novo bot, toque em **Iniciar** e envie “Que dia é hoje?”.

## Use o bot em um grupo

Convide o bot para o grupo e responda diretamente a uma das mensagens dele. Se ele ignorar menções comuns com `@`, abra o **@BotFather**, envie `/mybots`, selecione seu bot e escolha **Bot Settings → Group Privacy → Turn off**. Isso permite que o bot veja todas as mensagens do grupo. Remova-o do grupo e adicione-o novamente para que a configuração entre em vigor. Mencione o bot a partir de uma conta autorizada.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
