# Conecte o Bitwarden

Conecte um cofre do Bitwarden para que seu assistente possa preencher logins em sites no navegador compartilhado. Use um cofre ou uma conta dedicada contendo apenas os logins de que seu assistente precisa.

## Copie sua chave de API do Bitwarden

Faça login no cofre web do Bitwarden, abra **Configurações → Segurança → Chaves → Ver chave de API** (Settings → Security → Keys → View API Key) e informe sua senha mestra para visualizar suas credenciais pessoais de API.

## Salve a conexão do Bitwarden

Abra **Conectar → Cofres de senhas → Conectar** (Connect → Password Vaults → Connect) e escolha **Bitwarden**:

| Campo | O que informar |
|---|---|
| **Client ID** | ID de cliente de API pessoal que começa com `user.`. |
| **Client Secret** | Segredo de cliente de API pessoal correspondente. |
| **Senha mestra** (Master Password) | Senha mestra que desbloqueia este cofre (clique no ícone de olho para conferir o que você colou). |
| **URL do servidor** (Server URL), em **Opções avançadas** (Advanced options) | Mantenha o valor padrão para a nuvem do Bitwarden nos EUA ou informe a URL HTTPS do seu cofre do Bitwarden na UE ou auto-hospedado. |

![Formulário do Bitwarden preenchido com valores de exemplo e o botão Conectar (Connect) destacado](images/bitwarden-filled.webp)

Clique em **Conectar** (Connect) para salvar o cofre, depois [libere o acesso ao cofre para seu assistente](001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview) e teste um item de login que tenha uma URL de site salva. Se uma sessão do Bitwarden expirar mais tarde, abra novamente **Sandbox → ⋮ → Dar acesso a cofres** e clique em **Conceder** para renová-la.

Terminou de conectar um cofre de senhas? Siga para [Conecte seu computador](../010-Conecte-seu-computador/001-Sincronize-arquivos-com-seu-computador.md?context=tutorial&mode=preview).
