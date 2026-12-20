# Crie um assistente e defina um papel

Você pode executar vários assistentes dentro do mesmo sandbox (por exemplo, um ajudante geral mais um planejador de viagens ou pesquisador), cada um com nome, modelo, persona, memória e contas conectadas próprios.

## Adicione um assistente especialista

1. Abra **Sandbox → ⋮ → Configurar assistentes de IA** (Configure AI Assistants) e clique no cartão **+** (**Adicionar assistente de IA**).
2. Digite um nome usando letras, dígitos, hífens ou sublinhados (como `Travel_Buddy`), escolha uma conexão de modelo (e substitua o ID do modelo se precisar) e clique em **Confirmar** (Confirm).

![Cartões de assistentes com modelos selecionados e o botão Confirmar (Confirm) destacado](images/configure-travel-buddy-and-confirm.webp)

Use as setas esquerda e direita do carrossel quando tiver vários assistentes, ou clique no ícone de remover no cartão de um assistente personalizado para excluí-lo.

## Defina um prompt de persona (opcional)

O prompt de persona é opcional. Ele define o papel, o tom e os hábitos padrão de um assistente em todas as conversas:

1. Expanda seu sandbox, abra **Assistente de IA → ⋮ → Prompt de persona** (AI Assistant → ⋮ → Persona Prompt) e escolha seu assistente.

![Menu da linha Assistente de IA com Prompt de persona (Persona Prompt) destacado](images/assistant-menu-persona-prompt.webp)

2. Escreva suas instruções na caixa de prompt (até 800 palavras):

> Você me ajuda a planejar viagens e passeios do dia a dia. Sugira opções simples e práticas com tempo estimado de deslocamento e avise se houver algo que eu precise reservar com antecedência.

3. Mantenha **Salvar como predefinição** (Save as preset) marcado para guardar esse prompt, assim da próxima vez você pode escolhê-lo em **Predefinições de persona** (Persona Presets) e aplicá-lo a outros assistentes. Depois clique em **Confirmar**.

![Editor Prompt de persona (Persona Prompt) para Travel_Buddy com a caixa de instruções e Confirmar (Confirm) destacados](images/persona-prompt-for-travel-buddy.webp)

## Experimente seu novo assistente

Abra sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview), clique no avatar do assistente no canto inferior esquerdo da caixa de mensagem (**Conversando com**), escolha `Travel_Buddy` e envie uma mensagem rápida de teste. Você também pode vincular um [aplicativo de mensagens](../008-Conecte-aplicativos-de-mensagens/001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview) ou [cofre de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview) ao assistente cujo papel combine com ele, como um chat de viagens para `Travel_Buddy`. Cada assistente mantém memória e conversas próprias.
