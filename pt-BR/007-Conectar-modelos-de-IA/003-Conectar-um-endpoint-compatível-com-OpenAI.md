# Conectar um endpoint compatível com OpenAI

Se sua equipe ou provedor hospeda uma API de Chat Completions compatível com OpenAI, você pode conectá-la diretamente.

## Informe os dados do endpoint

Abra **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) e selecione **OpenAI-compatible**:

| Campo | O que informar |
|---|---|
| **URL base** (Base URL) | Endereço HTTPS público do endpoint. Inclua `/v1` quando exigido pelo seu provedor (por exemplo `https://models.example.com/v1`). |
| **Token de API** (API Token) | Chave Bearer emitida para esse endpoint. |
| **ID do modelo padrão** (Default Model ID) | Identificador exato do modelo esperado nas solicitações à API (por exemplo `research-model`). |

Se o seu provedor oferecer suporte, você pode alternar para a **Responses API** em **Opções avançadas → Protocolo da API** (Advanced options → API protocol).

![Formulário OpenAI-compatible com uma URL base (Base URL) de exemplo e o botão Testar conexão (Test Connection) destacado](images/compatible-endpoint-test-connection.webp)

## Teste e atribua o endpoint

Seu endpoint precisa estar acessível pela internet via HTTPS (endereços de rede local privados são rejeitados durante o teste). Recomenda-se também que ofereça suporte a chamadas de ferramentas (tool calling) e tenha uma janela de contexto suficiente para tarefas do assistente.

Clique em **Testar conexão** (Test Connection) e depois em **Conectar** (Connect) quando a verificação passar. [Atribua a conexão salva a um assistente](001-Conectar-um-modelo-com-chave-de-API.md?context=tutorial&mode=preview) e envie uma mensagem de teste na sua página inicial para confirmar que ele responde.

Próximo capítulo: [Conecte aplicativos de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).
