# Sincronize arquivos com seu computador

Quando quiser montar um worktree do sandbox como uma unidade local ou transferir arquivos maiores do que o limite de envio do navegador, abra **Sincronizar arquivos locais** (Sync Local Files) nesse worktree.

## Abra a sincronização de arquivos e escolha um modo

Expanda seu sandbox e abra **Worktree → ⋮ → Sincronizar arquivos locais** (Sync Local Files).

![Menu da linha do Worktree com Sincronizar arquivos locais (Sync Local Files) destacado](images/worktree-sync-menu.webp)

Escolha o modo mais adequado aos seus arquivos e ao seu sistema operacional:

![Caixa de diálogo Sincronizar arquivos (File Sync) exibindo Modo simples (Simple Mode), Modo intermediário (Intermediate Mode) e Modo avançado (Advanced Mode)](images/file-sync.webp)

| Modo | Ideal para | Limite de tamanho de arquivo | Como conectar |
|---|---|---|---|
| **Modo simples** (Simple Mode) | Pastas do dia a dia no macOS ou Windows (WebDAV HTTPS criptografado) | Até **50 MiB** por arquivo | Copie **Endereço WebDAV** (WebDAV Address) e **Senha** (Password; use `rsync` se for solicitado um nome de usuário). No macOS, abra o Finder → **Ir → Conectar ao Servidor**. No Windows, abra o Explorador de Arquivos → clique com o botão direito em **Este Computador** → **Mapear unidade de rede** e cole o endereço HTTPS. |
| **Modo intermediário** (Intermediate Mode) | Arquivos de mídia maiores no macOS (WebDAV HTTP direto, sem criptografia) | Até **2 GiB** por arquivo | Funciona nativamente no Finder do macOS (**Ir → Conectar ao Servidor**). O Windows bloqueia WebDAV por HTTP simples por padrão, a menos que você altere o Registro, portanto prefira o **Modo simples** ou o **Modo avançado** no Windows. |
| **Modo avançado** (Advanced Mode) | Pastas com muitos arquivos, bases de código ou transferências retomáveis (`rsync`) | Até a cota de armazenamento do seu sandbox | Copie o **Comando de exemplo** (Example Command) e execute-o em um terminal com `rsync` instalado, como um shell WSL no Windows. |

![Modo intermediário (Intermediate Mode) com o Endereço WebDAV (WebDAV Address) mascarado e destacado](images/file-sync-intermediate.webp)

## Execute uma transferência com rsync ou altere as credenciais

Use sempre os botões de copiar ao lado de endereços, senhas e **Comando de exemplo** (Example Command) para que nada fique cortado.

![Botão de copiar ao lado do comando de exemplo mascarado](images/file-sync-advanced.webp)

No **Modo avançado** (Advanced Mode), copie o **Comando de exemplo** (Example Command), cole-o no seu terminal e pressione Enter. Isso salva seu token para aquela janela do terminal e verifica a conexão exibindo o nome do worktree.

Na mesma janela, teste os comandos abaixo. Substitua `<url>` pelo endereço iniciado por `rsync://` no seu **Comando de exemplo** e mantenha cada `/` exatamente como mostrado.

**Listar os arquivos do worktree**:

```bash
rsync <url>/
```

**Baixar todo o worktree** para uma pasta `practice-copy` no seu computador:

```bash
rsync -av <url>/ ./practice-copy/
```

**Enviar um arquivo** para o worktree:

```bash
rsync -av ./practice-copy/notes.md <url>/
```

A cópia substitui arquivos com o mesmo nome, mesmo os mais recentes, portanto teste primeiro com um arquivo pequeno. Para mais comandos, consulte a [documentação oficial do rsync](https://rsync.samba.org/documentation.html).

Clique em **Alterar token** (Rotate Token, ↻) a qualquer momento para obter uma nova senha válida tanto para WebDAV quanto para `rsync`. A anterior deixa de funcionar, então atualize todas as unidades conectadas ou scripts.
