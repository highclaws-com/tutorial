# Conecte o Lark ou Feishu

Use o console de desenvolvedor correspondente ao seu workspace: [Lark](https://open.larksuite.com/app) ou [Feishu](https://open.feishu.cn/app). Talvez seja necessária a aprovação de um administrador para publicar o aplicativo.

## Crie o aplicativo e conecte-o antes de assinar eventos

1. Crie um aplicativo interno corporativo, dê um nome a ele e adicione o recurso **Bot**.
2. Em **Permission Management**, solicite `im:message` para receber mensagens e `im:message:send_as_bot` para responder. Adicione `im:resource` para anexos e `im:chat` e `im:chat:readonly` para detalhes de grupos.
3. Abra **Credentials & Basic Info**. Copie o **App ID** que começa com `cli_` e o **App Secret**.
4. No HighClaws, abra **Conectar → Conectores de mensagens → Conectar → 飞书/Lark** (Connect → Messaging Apps → Connect → 飞书/Lark). **Domínio** (Domain) começa em **飞书**: para um workspace internacional, mude para **Lark**. Cole os dois valores do mesmo aplicativo em **ID do aplicativo** (App ID) e **Segredo do aplicativo** (App Secret).

![Domínio internacional Lark selecionado ao lado de 飞书 com os campos ID do aplicativo (App ID) e Segredo do aplicativo (App Secret)](images/lark-domain-and-app-credentials.webp)

Para acesso privado, expanda **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) e digite seu Open ID `ou_…` em **Usuários permitidos** (Allowed Users). Peça ao administrador do aplicativo o ID referente a este app específico. Para uso em grupos, inclua o Open ID de cada remetente autorizado. **Canal inicial** (Home Channel) aceita um ID de chat `oc_…` para postagens agendadas.

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview). Deixe o sandbox em execução: o console de desenvolvedor verifica se há uma conexão ativa quando você salva a assinatura.

## Assine os eventos e publique

1. De volta a **Events and Callbacks → Event Configuration**, escolha a opção de conexão persistente (**WebSocket**). Assine `im.message.receive_v1` e salve.
2. Se você usar cartões interativos de aprovação, abra **Callback Configuration**, escolha o mesmo tipo de conexão e adicione `card.action.trigger`.
3. Crie e publique uma versão. Inclua você e os testadores no escopo de disponibilidade e aguarde qualquer aprovação necessária. Publique novamente sempre que alterar permissões ou assinaturas no futuro.

Envie uma mensagem direta ao bot. Para testar em grupo, adicione o bot ao grupo e mencione-o com `@` a partir de uma conta autorizada. Se não conseguir salvar a conexão, verifique primeiro **Domínio** (Domain), as credenciais do aplicativo e **Sandboxes vinculados** (Linked Sandboxes).

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
