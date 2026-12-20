# Conecte o LINE

O LINE envia as mensagens recebidas para um endereço HTTPS público chamado webhook. Primeiro você configura a conta e depois obtém esse endereço no seu sandbox em execução.

## Crie o canal da Messaging API

1. Siga o [guia de configuração de conta do LINE](https://developers.line.biz/en/docs/messaging-api/getting-started/) para criar uma LINE Official Account ou selecione uma que você já gerencie no [LINE Official Account Manager](https://manager.line.biz/).
2. Em **Settings → Messaging API**, ative a Messaging API. Escolha com cuidado o provedor (provider) dono do canal, pois o LINE torna essa escolha permanente.
3. Entre no [LINE Developers Console](https://developers.line.biz/console/) com a mesma conta, selecione esse provedor e abra o canal da Messaging API recém-criado.
4. Em **Basic settings**, copie **Channel secret** e **Your user ID**. Em **Messaging API → Channel access token (long-lived)**, clique em **Issue** e copie o token.

## Salve as credenciais

Abra **Conectar → Conectores de mensagens → Conectar → LINE** (Connect → Messaging Apps → Connect → LINE). Cole o token em **Token de acesso do canal** (Channel Access Token) e o segredo em **Segredo do canal** (Channel Secret). Em **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot) e digite seu ID de usuário `U…` em **Usuários permitidos** (Allowed Users). Use o mesmo ID em **Canal inicial** (Home Channel) se quiser receber mensagens agendadas.

![Formulário do LINE com Token de acesso do canal (Channel Access Token), Segredo do canal (Channel Secret) e um ID de usuário LINE de exemplo em Usuários permitidos (Allowed Users)](images/line-channel-credentials-and-user.webp)

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).

## Informe o endereço do webhook ao LINE

Peça ao assistente atribuído no HighClaws para ajudar com o endereço público. Por exemplo:

> Verifique se meu webhook do LINE está ouvindo na porta 8646 em `/line/webhook`. Confirme a porta e o caminho reais e crie um túnel HTTPS temporário apenas para esse listener. Envie a URL completa do webhook e mantenha o túnel rodando para o meu teste.

1. Em **Messaging API → Webhook settings**, salve a URL completa, por exemplo `https://line.example.com/line/webhook`. Clique em **Verify** e ative **Use webhook**. Se a verificação falhar, confira se o túnel está ativo e se o endereço inclui o caminho exatamente uma vez.
2. Desative **Auto-reply messages** e **Greeting messages** nas configurações da Official Account. Leia o código QR para adicionar a conta como amiga na aba **Messaging API** com o LINE, adicione-a e envie “Olá”.
3. Um endereço temporário para de funcionar quando o túnel é fechado. Para uso contínuo, [publique no seu próprio domínio](../006-Crie-páginas-e-sites-web/004-Publique-no-seu-próprio-domínio.md?context=tutorial&mode=preview), atualize a URL do webhook e faça a verificação novamente.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
