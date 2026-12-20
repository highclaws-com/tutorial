# Conecte-se com Conexão segura

**Conexão segura** (Safe Connect) oferece ao seu assistente na nuvem uma conexão criptografada com o seu computador local. Ela pode substituir uma IA local, mantendo o contexto das suas tarefas em um só lugar na nuvem em vez de sincronizá-lo entre dispositivos. A conexão é privada e anônima.

## Adicione seu computador no console

1. Em **Sandbox**, abra **Sandbox → ⋮ → Conectar computador → Conexão segura** (Connect Computer → Safe Connect).

![Submenu Conectar computador (Connect Computer) com Conexão segura (Safe Connect) destacado](images/connect-computer-safe-connect-menu.webp)

2. Digite um rótulo para o dispositivo (de 1 a 32 letras minúsculas, dígitos ou hifens, como `my-laptop`) e clique em **Adicionar** (Add). Crie uma entrada separada para cada computador que conectar. (Se pular a criação prévia, o aplicativo desktop `hc-gui` também pode criar uma entrada padrão usando o nome de host do seu computador.)

![Botão Adicionar (Add) ao lado do campo de nome do dispositivo](images/safe-connect.webp)

## Entre no cliente desktop

1. Baixe o [cliente desktop do HighClaws](https://github.com/highclaws-com/cli/releases/latest) para o seu sistema operacional e abra o `hc-gui` nesse computador.
2. Clique em **Abrir navegador** (Open Browser), entre na sua conta do HighClaws, clique em **Copiar código** (Copy code) na página web, cole-o em **Código de login** (Login code) e clique em **Entrar** (Login).

![Cliente desktop com Abrir navegador (Open Browser) e o campo Código de login (Login code) destacados](images/hc-gui-login.webp)

Use o seletor de idioma na parte inferior da janela de login se quiser mudar o `hc-gui` para outro idioma.

## Conecte e verifique o túnel

1. Encontre seu sandbox e seu dispositivo no `hc-gui` e clique em **Conectar** (Connect) — use **Anterior** (Previous) / **Próxima** (Next) se tiver muitos dispositivos, ou **Tentar novamente** (Retry) se a sua rede tiver reconectado.

![Linha de dispositivo no cliente desktop com Conectar (Connect) destacado](images/hc-gui-connect.webp)

2. Assim que **Conectando…** (Connecting…) mudar para **Desconectar** (Disconnect, 1), o túnel estará ativo. Mantenha o `hc-gui` em execução (na janela ou na bandeja do sistema) enquanto quiser manter o túnel ativo; **Sair da conta** (Log out, 2) encerra sua sessão no cliente desktop.

![Cliente desktop conectado com Desconectar (Disconnect, 1) e Sair da conta (Log out, 2) destacados](images/hc-gui-disconnect-and-log-out.webp)

3. Na caixa de diálogo **Conexão segura** do console, verifique se o mesmo dispositivo exibe um ponto de status verde.

![Caixa de diálogo Conexão segura (Safe Connect) com o dispositivo conectado e seu ponto de status verde destacados](images/safe-connect-device-connected.webp)

O `hc-gui` é apenas um conector leve: ele mantém o túnel aberto pela janela ou pela bandeja do sistema. O ponto verde indica que o túnel está ativo, mas ainda não significa que seu assistente pode entrar no computador — você vai configurar isso a seguir.

## Permita que seu assistente entre por SSH

Seu assistente acessa o seu computador por **SSH**, uma forma padrão de usar um computador remotamente. O SSH precisa estar ativado no próprio computador. A maneira mais fácil é pedir ajuda ao seu assistente na nuvem.

Na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview), envie:

> Meu computador está conectado pela Conexão segura. Ajude-me a ativar o SSH nele e depois verifique se você consegue entrar. Se o meu SSH não estiver pronto, explique-me como configurá-lo localmente.

Seu assistente pode pedir o nome de usuário e a senha da conta que deve usar. Enquanto o SSH não estiver ativado, ele só poderá orientar você. Se houver um agente de IA local nesse computador, avise o assistente na nuvem; ele pode fornecer um prompt para você colar no agente local.

**Configuração técnica**: no macOS, ative **Acesso Remoto** em **Ajustes do Sistema → Geral → Compartilhamento**. No Debian ou Ubuntu, execute `sudo apt install openssh-server`. No Windows, siga as [etapas do servidor SSH no Windows](https://github.com/highclaws-com/cli#windows-ssh-server). Se preferir a CLI, desconecte o `hc-gui`, copie o endpoint em **Conexão segura**, execute `hc safe-expose` e cole o endpoint quando solicitado. Mantenha o terminal aberto enquanto estiver conectado.

Depois, pergunte ao seu assistente na nuvem:

> Verifique se você consegue entrar no meu computador por SSH.

## Veja sua tela com Área de Trabalho Remota (opcional)

Assim que seu assistente conseguir entrar, siga para [Use a Área de Trabalho Remota](003-Use-a-Área-de-Trabalho-Remota.md?context=tutorial&mode=preview) para visualizar e controlar sua área de trabalho pelo navegador.

## Gerencie a conexão

| Controle | O que faz |
|---|---|
| **Desconectar** (Disconnect) no `hc-gui` | Fecha o túnel. Clique em **Conectar** (Connect) para abri-lo novamente. |
| **Sair da conta** (Log out) no `hc-gui` | Sai da sua conta no aplicativo. Isso não fecha um túnel aberto, então clique em **Desconectar** primeiro. |
| **Sair** (Quit) no menu de clique com o botão direito do ícone **HighClaws** na bandeja do sistema | Fecha o túnel e encerra o `hc-gui`. |
| **Alterar chave** (Rotate Key, ↻) em **Conexão segura** | Fecha o túnel e impede que a chave antiga continue funcionando. Para reconectar pela linha de comando, clique em **Copiar** (Copy) novamente, execute `hc safe-expose --reset` e cole o novo valor. |
| Ícone de lixeira em **Conexão segura** | Fecha o túnel e remove o dispositivo. |
