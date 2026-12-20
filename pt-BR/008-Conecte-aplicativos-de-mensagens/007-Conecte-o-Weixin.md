# Conecte o Weixin

Use o aplicativo pessoal do Weixin (WeChat) no seu celular. O WeCom é um serviço separado. Deixe o HighClaws aberto no seu computador.

## Confirme a conexão no celular

1. Abra **Conectar → Conectores de mensagens → Conectar** (Connect → Messaging Apps → Connect). Escolha **Weixin (微信)** e clique em **Conectar** (Connect). O HighClaws abrirá **Vincular Weixin** (Bind Weixin).

![Weixin selecionado em Criar conector (Create Connector) com instruções para ler um código QR depois de clicar em Conectar (Connect)](images/weixin-qr-login-choice.webp)

2. No Weixin, toque em **+ → Escanear** (Scan), leia o código exibido no computador e confirme no celular. Deixe a caixa de diálogo aberta até ela fechar sozinha e **Weixin** aparecer em **Conectores de mensagens** (Messaging Apps). Se o código expirar, feche a caixa de diálogo e recomece.

A leitura do código fornece os dados da conta e o destino das mensagens enviadas: não há token para colar nem lista de remetentes para preencher.

## Teste a conversa

[Atribua o conector salvo do Weixin ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview). No celular que confirmou a leitura, abra a conversa com o bot e envie “Você consegue responder aqui?”. Envie uma mensagem primeiro para que o bot tenha uma conversa à qual responder.

Se o conector já estiver salvo, verifique **Sandboxes vinculados** (Linked Sandboxes) antes de escanear novamente. Se o login tiver expirado, desconecte e exclua a entrada antiga, repita a leitura do código e atribua a nova entrada.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
