# Conectar um modelo com OAuth

Algumas assinaturas de modelos permitem entrar com a sua conta existente do provedor em vez de criar uma chave de API. Abra **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) e escolha seu provedor.

## OpenAI Codex

1. Selecione **OpenAI Codex (OAuth)**, clique em **Abrir a página de login** (Open the sign-in page) e aprove o acesso na sua conta da OpenAI.
2. Depois que você aprovar, o navegador redireciona para `http://localhost:1455/auth/callback?code=...` e mostra uma página **"Não é possível acessar esse site"**. **Essa página de erro é normal e esperada.** Não feche a aba: copie a URL inteira da barra de endereços do navegador, cole-a em **URL de retorno** (Callback URL) no console e clique em **Continuar** (Continue).

![Diálogo de login do OpenAI Codex com o campo URL de retorno (Callback URL) destacado acima de Continuar (Continue)](images/codex-callback-url-field.webp)

3. Depois que ela for aceita, abra **ID do modelo padrão** (Default Model ID) e escolha um dos modelos `openai/...` retornados.

Esta conexão também permite [falar com seu assistente por voz](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview).

## xAI Grok

1. Selecione **xAI Grok (OAuth)**, clique em **Abrir a página de login** (Open the sign-in page) e anote o código de dispositivo de uso único exibido logo abaixo.
2. Entre na sua conta da xAI e aprove esse código; depois volte para o console e clique em **Continuar** (Continue).

![Formulário do xAI Grok com Abrir a página de login (Open the sign-in page) destacado acima de um código de dispositivo de exemplo](images/grok-open-sign-in-page.webp)

Se aparecer **O login ainda não foi aprovado** (Sign-in is not approved yet), termine de confirmar na aba da xAI e clique em **Continuar** novamente.

![Diálogo do xAI Grok com a mensagem de aprovação pendente destacada acima de Continuar (Continue)](images/grok-approval-pending-message.webp)

3. Escolha um identificador `grok-...` em **ID do modelo padrão** (Default Model ID).

## Teste e atribua o modelo

Clique em **Testar conexão** (Test Connection) e depois em **Conectar** (Connect) assim que o teste passar. Por fim, [atribua o modelo salvo ao seu assistente](001-Conectar-um-modelo-com-chave-de-API.md?context=tutorial&mode=preview) e envie uma mensagem de teste na sua página inicial. Se você revogar o acesso na conta do provedor no futuro, basta criar uma nova conexão OAuth e atribuí-la novamente.

Terminou de conectar um modelo? Continue para [Conecte aplicativos de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).
