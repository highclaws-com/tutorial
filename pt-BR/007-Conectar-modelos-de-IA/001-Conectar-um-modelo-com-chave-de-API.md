# Conectar um modelo com chave de API

Se você já tem uma chave de API de um provedor de modelos, salve-a em **Conectar → Modelos de IA** (Connect → AI Models) e atribua-a a qualquer assistente. Modelos incluídos no seu plano funcionam na hora sem chave de API — basta escolher um modelo com ícone de presente em **Sandbox → ⋮ → Configurar assistentes de IA**.

## Escolha como conectar um modelo

- Conectar um modelo com chave de API (abaixo)
- [Conectar um modelo com OAuth](002-Conectar-um-modelo-com-OAuth.md?context=tutorial&mode=preview)
- [Conectar um endpoint compatível com OpenAI](003-Conectar-um-endpoint-compatível-com-OpenAI.md?context=tutorial&mode=preview)
- Ou pule direto para [Conecte aplicativos de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview)

## Informe a chave do provedor e o ID do modelo

1. Abra **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) e escolha seu provedor.

![Menu de provedores com OpenRouter destacado no topo](images/provider-picker-openrouter.webp)

2. Cole primeiro a chave do provedor em **Token de API** (API Token) e depois abra **ID do modelo padrão** (Default Model ID) para escolher entre os modelos disponíveis para a sua chave (ou digite manualmente o ID exato do modelo).

| Provedor | Onde obter a chave e o ID do modelo |
|---|---|
| **OpenRouter** | Crie uma chave em [OpenRouter Keys](https://openrouter.ai/settings/keys) e copie o slug `organization/model` (como `openai/gpt-4o-mini`) no [catálogo de modelos](https://openrouter.ai/models). |
| **OpenCode Go** | Entre no [OpenCode Console](https://opencode.ai/console/go), abra seu espaço Go, copie uma chave de API e escolha um ID na tabela **Models** do Go. ([Documentação](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Entre no [OpenCode Zen](https://opencode.ai/zen), abra seu espaço Zen, copie a chave de API e use a coluna **Model ID** do catálogo Zen. ([Documentação](https://opencode.ai/docs/zen/)) |
| **Command Code** | Com um plano que inclua acesso à Provider API, crie uma chave no [Studio](https://commandcode.ai/studio/) e escolha um ID de modelo de Chat Completions. ([Documentação](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Crie uma chave no [Nous Portal](https://portal.nousresearch.com/) e copie o ID completo `organization/model`. |
| **Mimo (Token Plan)** | Ative o plano de tokens no [Xiaomi MiMo](https://platform.xiaomimimo.com/), copie a chave de API e escolha um ID de modelo coberto pelo plano. |
| **HighClaws** | Use uma chave de API de modelo da HighClaws e um ID de modelo caso tenha recebido um (os modelos incluídos no plano não exigem chave de API e aparecem diretamente em **Configurar assistentes de IA** com um ícone de presente). |

## Teste e salve a conexão

Clique em **Testar conexão** (Test Connection) para verificar a chave e o ID do modelo antes de salvar.

![Formulário do OpenRouter com um Token de API (API Token) de exemplo, ID do modelo padrão (Default Model ID) e o botão Testar conexão (Test Connection) destacado](images/openrouter-test-connection.webp)

Se o teste falhar, a caixa de diálogo mostra a mensagem de erro exata do provedor:

**`HTTP 401` (não autorizado)**: A chave de API está digitada errada, incompleta ou foi revogada.

**Modelo não encontrado / erro de permissão**: Confira com atenção o prefixo e as letras maiúsculas e minúsculas do modelo, e confirme se a sua chave tem permissão para acessá-lo.

![Formulário do OpenRouter com a mensagem de erro HTTP 401 de chave de API inválida destacada](images/openrouter-invalid-key-error.webp)

Quando o teste for bem-sucedido, o botão muda para **Conectar** (Connect). Clique em **Conectar** para salvar a conexão.

## Atribua uma conexão salva a um assistente

1. Em **Sandbox**, abra **Sandbox → ⋮ → Configurar assistentes de IA** (Configure AI Assistants) — ou clique diretamente na linha **Assistente de IA** com o sandbox expandido.

![Menu do sandbox com Configurar assistentes de IA (Configure AI Assistants) destacado](images/sandbox-configure-ai-assistants.webp)

2. Abra o menu suspenso de modelo abaixo do nome do assistente e escolha a conexão salva (use a caixa de busca para filtrar). O selo em forma de caixa mostra quantos sandboxes usam cada conexão no momento, e um ícone de presente indica modelos incluídos no plano.

![Seletor de modelos com Travel-model e a contagem de sandboxes destacados](images/assistant-model-picker-travel.webp)

3. No campo de ID do modelo logo abaixo, mantenha o ID padrão da conexão ou informe outro ID aceito por ela e clique em **Confirmar** (Confirm). (Se aparecer **Nenhum modelo de IA foi conectado ainda**, clique em **Ir para as configurações de modelos** para abrir **Conectar → Modelos de IA**, adicione um modelo e volte aqui.)

![Diálogo Configurar assistentes de IA (Configure AI Assistants) com Travel-model selecionado e Confirmar (Confirm) destacado](images/assistant-model-confirm-selection.webp)

4. Uma breve mensagem `Os assistentes de IA foram configurados com sucesso.` confirma a alteração. Expanda o sandbox: o ícone do modelo escolhido agora aparece na linha **Assistente de IA** (AI Assistant) — passe o mouse sobre ele para conferir qual assistente usa qual modelo. Abra sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview) e envie uma mensagem rápida para confirmar que ele responde.

![Linha Assistente de IA (AI Assistant) com o ícone do OpenRouter destacado](images/assistant-openrouter-icon.webp)

## Gerencie conexões de modelos salvas

Abra **Conectar → Modelos de IA** (pelo menu superior esquerdo do console) para gerenciar suas conexões salvas:

**Renomear**: Clique no nome de uma conexão, edite-o e pressione Enter.

**Excluir**: Você pode excluir uma conexão mesmo enquanto ela estiver em uso, e os sandboxes listados em **Sandboxes vinculados** (Linked Sandboxes) ainda poderão continuar usando-a. Se quiser que eles parem de usá-la, anote os sandboxes afetados em **Sandboxes vinculados** antes de excluir a conexão. Em seguida, abra o menu ⋮ da conexão e escolha **Excluir** (Delete); depois, abra **Sandbox → ⋮ → Configurar assistentes de IA** em cada sandbox afetado, limpe o modelo (×) e clique em **Confirmar**.

**Verificar uso**: Abra **Conta** (Account) para conferir a cota de modelos do plano e o consumo de tokens.

![Lista Modelos de IA com Travel destacado em Sandboxes vinculados (Linked Sandboxes) para Travel-model](images/model-linked-sandbox-travel.webp)

## Desconecte todos os modelos de um sandbox

Se um modelo começar a se comportar de forma inesperada, você pode usar esta opção para desconectar todos os assistentes do sandbox de seus modelos de uma só vez.

Expanda o sandbox e escolha **Assistente de IA → ⋮ → Desconectar todos** (AI Assistant → ⋮ → Disconnect All).

![Menu Assistente de IA com Desconectar todos (Disconnect All) destacado](images/assistant-disconnect-all-menu.webp)

Clique em **Confirmar** (Confirm) para remover as atribuições de modelo de todos os assistentes deste sandbox, ou em **Cancelar** (Cancel) para mantê-las.

![Diálogo Desconectar todos (Disconnect All) com Confirmar (Confirm) destacado ao lado de Cancelar (Cancel)](images/disconnect-all-confirmation.webp)

Terminou de conectar um modelo? Continue para [Conecte aplicativos de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).
