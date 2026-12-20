# Conecte o Discord

Você precisa de permissão para adicionar aplicativos a um servidor do Discord. Comece em um canal onde você possa ver e enviar mensagens.

## Crie o bot

1. No [Discord Developer Portal](https://discord.com/developers/applications), escolha **New Application**, dê um nome, aceite os termos e clique em **Create**.
2. Abra **Bot → Privileged Gateway Intents**. Ative **Server Members Intent** e **Message Content Intent** e clique em **Save Changes**. Você pode deixar **Presence Intent** desativado.
3. Em **Bot**, localize **Token**. Para um bot novo, clique em **Reset Token** e copie o token na hora. Redefinir um token existente invalida o anterior.

## Adicione o bot ao seu servidor

1. Abra **Installation**, ative **Guild Install** e escolha **Discord Provided Link** em **Install Link**.
2. Em **Default Install Settings → Guild Install**, selecione `applications.commands` e `bot`. Conceda ao bot **View Channels**, **Send Messages** e **Read Message History**. Adicione **Send Messages in Threads** se pretender usar tópicos (threads).

![Tela Default Install Settings do Discord mostrando applications.commands e bot em Guild Install com Send Messages selecionado](images/discord-guild-install-scopes.webp)

O [exemplo do Discord](https://docs.discord.com/developers/quick-start/getting-started) mostra onde definir os escopos. Adicione as outras permissões acima, salve as alterações e copie o **Install Link**. Abra o link, escolha **Add to Server**, selecione seu servidor e autorize o bot.

## Escolha quem pode conversar

1. No aplicativo de desktop do Discord, ative **Configurações de usuário → Avançado → Modo desenvolvedor** (User Settings → Advanced → Developer Mode). Clique com o botão direito no seu nome e escolha **Copiar ID do usuário** (Copy User ID). Para restringir o bot a um canal, clique com o botão direito nesse canal e escolha **Copiar ID do canal** (Copy Channel ID).
2. Abra **Conectar → Conectores de mensagens → Conectar → Discord** (Connect → Messaging Apps → Connect → Discord). Cole o **Token do bot** (Bot Token). Em **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) e cole seu ID numérico em **Usuários permitidos** (Allowed Users).
3. Deixe **Cargos permitidos** (Allowed Roles) em branco para uso pessoal. Para liberar acesso por cargo, informe IDs numéricos de cargo. **Canais permitidos** (Allowed Channels) restringe onde o bot responde. **Canal inicial** (Home Channel) é o destino numérico para postagens agendadas.

![Opções avançadas (Advanced options) do Discord com um ID de usuário permitido e campos separados para Cargos permitidos (Allowed Roles) e Canais permitidos (Allowed Channels)](images/discord-user-and-channel-access.webp)

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).

No canal do servidor, digite `@`, escolha seu bot e pergunte “Você consegue ver esta mensagem?”. O HighClaws reserva as mensagens diretas do Discord para o pareamento; até usuários aprovados conversam no servidor. Se o bot estiver offline, confira o token e os dois intents. Se estiver online mas sem responder, verifique as permissões do canal e seus IDs de usuário e de canal.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
