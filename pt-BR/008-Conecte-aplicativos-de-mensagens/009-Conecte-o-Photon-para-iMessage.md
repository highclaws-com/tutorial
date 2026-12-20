# Conecte o Photon para iMessage

Você precisa de um número de telefone com o iMessage ativado e de um projeto do Photon Spectrum. O Photon fornece a linha do iMessage pela qual seu assistente responde.

## Encontre os dois números e as credenciais do projeto

1. Abra o [Photon](https://app.photon.codes/). Crie ou selecione um projeto com o **Spectrum** ativado.
2. Cadastre seu próprio número de iMessage como usuário do Spectrum e anote a linha que o Photon atribui a esse usuário: seu celular envia a mensagem e a linha atribuída a recebe.
3. Localize o **ID do projeto Spectrum** (normalmente `sp-…`) e o **segredo do projeto**. O ID do projeto exibido no painel é um valor diferente. Se você só vir o ID do painel, peça ao responsável pelo projeto as credenciais do Spectrum e a linha atribuída a você.

## Conecte e teste

Abra **Conectar → Conectores de mensagens → Conectar → Photon (iMessage)** (Connect → Messaging Apps → Connect → Photon (iMessage)). Informe o ID do Spectrum em **ID do projeto** (Project ID) e o segredo em **Segredo do projeto** (Project Secret).

Em **Opções avançadas** (Advanced options), desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot). Em **Usuários permitidos** (Allowed Users), digite seu número cadastrado com `+` e código do país, como `+12025550123`, sem espaços, parênteses ou hífens. Deixe **Canal inicial** (Home Channel) em branco para o primeiro teste.

![Formulário do Photon com ID do projeto (Project ID), Segredo do projeto (Project Secret) e o número internacional do remetente em Usuários permitidos (Allowed Users)](images/photon-spectrum-and-sender-number.webp)

Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview). No app **Mensagens**, inicie um novo iMessage para a linha atribuída e envie “Você consegue responder aqui?”. Se não houver resposta, verifique se o iMessage está enviando a partir do número de telefone cadastrado em vez de um endereço de e-mail e se o número corresponde ao que está em **Usuários permitidos**.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
