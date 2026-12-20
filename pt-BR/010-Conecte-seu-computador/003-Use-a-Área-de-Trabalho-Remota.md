# Use a Área de Trabalho Remota

Assim que seu assistente conseguir entrar no seu computador por SSH usando a [Conexão segura](002-Conecte-se-com-Conexão-segura.md?context=tutorial&mode=preview), você e seu assistente também poderão visualizar e controlar a área de trabalho desse computador por meio do gateway opcional **Área de Trabalho Remota** (Remote Desktop) do seu sandbox.

## Ative a Área de Trabalho Remota e pareie seu computador

1. Abra **Sandbox → ⋮ → Conectar computador → Área de Trabalho Remota** (Connect Computer → Remote Desktop) e ative **Permitir que a sandbox atue como proxy da área de trabalho remota** (Allow sandbox to proxy remote desktop).

![Caixa de diálogo Área de Trabalho Remota (Remote Desktop) com o botão de alternância do proxy destacado](images/remote-desktop.webp)

2. Aguarde alguns segundos até **Painel de Controle** (Control Panel) ficar ativo, clique no botão de copiar ao lado do prompt de configuração e cole e envie esse prompt para o seu assistente na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview).

![Botão de copiar ao lado do prompt de configuração da Área de Trabalho Remota](images/remote-desktop-controls.webp)

3. Peça ao seu assistente para configurar o compartilhamento de tela ou a conexão de área de trabalho remota no seu computador. O assistente tem as instruções necessárias para o seu sistema operacional e pode pedir o nome de usuário ou a senha do seu computador antes de continuar.
4. Clique em **Painel de Controle** (Control Panel) na caixa de diálogo **Área de Trabalho Remota** e selecione a conexão que o assistente criou para verificar se você consegue ver e operar a tela do seu computador no navegador.

![Página da Área de Trabalho Remota listando conexões em Conexões recentes (Recent Connections) e Todas as conexões (All Connections)](images/remote-desktop-connections.webp)

## Desative a Área de Trabalho Remota ao terminar

Como a Área de Trabalho Remota transmite a tela do seu computador em tempo real e usa memória extra do sandbox enquanto está em execução, feche a aba da área de trabalho, confirme que seu assistente concluiu a tarefa e desative **Permitir que a sandbox atue como proxy da área de trabalho remota** sempre que terminar. Suas configurações de conexão salvas continuam prontas para a próxima vez.
