# Conecte o Slack

Você precisa de permissão para instalar aplicativos no seu workspace do Slack. Deixe o Slack e o HighClaws abertos em abas separadas, pois você vai copiar dois tokens diferentes do mesmo aplicativo.

## Crie um aplicativo do Slack para mensagens em canais

O **Manifesto do aplicativo Slack** (Slack App Manifest) exibido no HighClaws usa a visualização mais antiga de Assistant do Slack. Para um aplicativo novo, use a opção **From scratch** do Slack e escolha **Agent** caso o Slack pergunte qual experiência de mensagens deseja usar.

1. Abra [Your Apps](https://api.slack.com/apps) e escolha **Create New App → From scratch**. Dê um nome ao bot, escolha o workspace e clique em **Create App**.
2. Acesse **OAuth & Permissions → Scopes → Bot Token Scopes**. Adicione `chat:write` para responder, `app_mentions:read` para menções e `channels:read`, `channels:history` e `users:read` para canais públicos e membros. Adicione `groups:history` para canais privados. Para arquivos, adicione `files:read` e `files:write`.
3. Em **Socket Mode**, ative **Enable Socket Mode**. Dê ao token de nível de aplicativo o nome `bot-socket`, adicione `connections:write` e clique em **Generate**. Copie o token `xapp-`. Se não aparecer a janela para gerá-lo, use **Basic Information → App-Level Tokens**.
4. Em **Event Subscriptions**, ative **Enable Events**. Em **Subscribe to bot events**, adicione `app_mention` e `message.channels`. Adicione `message.groups` para canais privados. Clique em **Save Changes**.
5. Abra **Install App → Install to Workspace** e clique em **Allow**. Copie o **Bot User OAuth Token** que começa com `xoxb-` em **OAuth & Permissions**. Se o Slack pedir aprovação de um administrador, aguarde a aprovação antes de continuar.

## Preencha os tokens correspondentes no HighClaws

Abra **Conectar → Conectores de mensagens → Conectar → Slack** (Connect → Messaging Apps → Connect → Slack). Cole `xoxb-…` em **Token do bot** (Bot Token) e `xapp-…` em **Token do aplicativo** (App Token).

No Slack, abra seu perfil e escolha **⋮ → Copiar ID do membro** (Copy member ID). Em **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) e cole esse ID `U…` ou `W…` em **Usuários permitidos** (Allowed Users). Para postagens agendadas, clique no nome do canal do Slack e copie o ID do canal em **Canal inicial** (Home Channel).

![Conector do Slack com xoxb em Token do bot (Bot Token), xapp em Token do aplicativo (App Token) e um ID de membro em Usuários permitidos (Allowed Users)](images/slack-bot-app-tokens-and-member.webp)

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview). No Slack, convide o bot com `/invite @your-bot`, escolhendo o nome real dele. Mencione o bot e pergunte “Quanto é dois mais dois?”. Se ele não responder, confira se está no canal, o Socket Mode e o evento de canal. Reinstale o aplicativo do Slack sempre que alterar permissões ou eventos.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
