# Roteie o tráfego do navegador pelo seu computador

Alguns sites bloqueiam endereços IP de data centers em nuvem ou exibem páginas específicas por região. O **Proxy de saída** (Egress Proxy) roteia o [navegador compartilhado](../003-Navegador-web-compartilhado/001-Trabalhe-junto-em-uma-aba-do-navegador.md?context=tutorial&mode=preview) do seu sandbox pela conexão de internet do seu próprio computador por meio de um túnel WireGuard criptografado.

Escolha um dos dois métodos de configuração abaixo: peça ao seu assistente ou configure por conta própria.

## Peça ao assistente para configurar o Proxy de saída

Primeiro, [conecte seu computador com a Conexão segura](002-Conecte-se-com-Conexão-segura.md?context=tutorial&mode=preview) e verifique se o assistente consegue entrar nele. Depois, envie este prompt na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview):

> Configure o proxy de saída para que o navegador compartilhado use a conexão de internet do meu computador conectado. Avise-me se precisar de alguma coisa da minha parte e depois verifique se os sites veem o endereço IP do meu computador.

Seu assistente inicia o proxy no seu computador e muda o navegador compartilhado para usá-lo. Ele pode perguntar primeiro se esse computador tem um agente de IA próprio ou pedir algum dado de conexão do console. O navegador compartilhado reinicia durante a troca, então conclua antes o que estiver aberto nele.

Mantenha seu computador ligado e online enquanto usa o Proxy de saída, ou o navegador compartilhado não conseguirá carregar páginas. Ao terminar, abra **Navegador → ⋮ → Proxy de saída** (Browser → ⋮ → Egress Proxy) e desative **Alternância do proxy de saída** (Egress Switch). Em seguida, pare o proxy no seu computador: peça ao assistente para pará-lo ou pare o `hc proxy` manualmente se você o tiver iniciado em um terminal.

## Configure o Proxy de saída por conta própria

1. Instale a ferramenta de linha de comando `hc` a partir dos [lançamentos da CLI do HighClaws](https://github.com/highclaws-com/cli/releases/latest) no computador cuja conexão de rede você deseja compartilhar.
2. Em **Sandbox**, expanda a linha do seu sandbox e abra **Navegador → ⋮ → Proxy de saída** (Browser → ⋮ → Egress Proxy).

![Menu da linha do Navegador (Browser) com Proxy de saída (Egress Proxy) destacado](images/browser-menu.webp)

3. Execute `hc proxy` em um terminal no seu computador. Quando solicitado, copie e cole **Endpoint WireGuard do servidor** (Server WireGuard Endpoint) e **Chave pública WireGuard do servidor** (Server WireGuard Public Key) da caixa de diálogo do console no seu terminal. Se ele também pedir uma **Chave pré-compartilhada do WireGuard** (WireGuard Preshared Key), pressione Enter para pular essa chave opcional.
4. O `hc proxy` exibe uma **Client WireGuard Public Key**. Cole essa chave em **Chave pública WireGuard do cliente** (Client WireGuard Public Key) na caixa de diálogo, ative **Alternância do proxy de saída** (Egress Switch) e aguarde o selo de status mostrar **Conectado** (Connected). Você pode deixar a seção **Opções avançadas** (Advanced options) recolhida; ela contém apenas a chave pré-compartilhada opcional.

![Caixa de diálogo Proxy de saída (Egress Proxy) com Alternância do proxy de saída (Egress Switch) destacada acima da seção Opções avançadas (Advanced options) recolhida](images/egress-proxy.webp)

Abra uma aba no navegador compartilhado e acesse uma página de verificação de IP para confirmar que o tráfego agora sai pela rede do seu computador. Ao terminar, desative **Alternância do proxy de saída** e pare o `hc proxy` no seu terminal.

## Outras ações da linha Navegador

O mesmo menu ⋮ da linha **Navegador** também oferece:

- **Transmissão bruta** (Raw Stream): abre o vídeo ao vivo do navegador diretamente, sem a interface do visualizador.
- **Fechar todas as abas** (Close All Tabs): fecha todas as abas abertas no navegador compartilhado após confirmação (verifique primeiro se o assistente não está no meio de uma tarefa).

Próximo capítulo: [Gerencie seu sandbox e sua conta](../011-Gerencie-seu-sandbox-e-sua-conta/001-Reinicie-e-verifique-seu-sandbox.md?context=tutorial&mode=preview).
