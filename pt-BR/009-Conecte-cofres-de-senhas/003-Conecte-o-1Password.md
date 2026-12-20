# Conecte o 1Password

Conecte uma **conta de serviço** (Service Account) do 1Password restrita a um cofre compartilhado dedicado, para que seu assistente só possa acessar os logins de sites colocados nesse cofre.

## Crie uma conta de serviço do 1Password

Faça login em [1Password.com](https://my.1password.com/), crie uma **conta de serviço** (Service Account) para seu assistente, conceda permissão de leitura apenas ao cofre que contém os logins que você deseja compartilhar e copie o token da conta de serviço `ops_...` quando ele for exibido.

## Salve a conexão do 1Password

Abra **Conectar → Cofres de senhas → Conectar** (Connect → Password Vaults → Connect), selecione **1Password**, cole o token `ops_...` em **Token da conta de serviço** (Service Account Token) e clique em **Conectar** (Connect).

![Formulário do 1Password preenchido com um token de exemplo e o botão Conectar (Connect) destacado](images/1password-filled.webp)

Seu cofre salvo (1) aparece em **Cofres de senhas** exibindo apenas o início e o final do token.

![Entrada salva do 1Password (1) destacada em Cofres de senhas (Password Vaults)](images/1password-saved.webp)

## Libere o acesso e faça um teste

[Libere o cofre salvo para seu assistente](001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview) em **Sandbox → ⋮ → Dar acesso a cofres** (Grant Vault Access) e peça ao assistente para fazer login em um site salvo nesse cofre. Se um item não for encontrado, verifique se a conta de serviço tem acesso de leitura a esse cofre e se o item de login inclui uma **URL do site**. Ao excluir uma conexão do 1Password mais tarde, revogue também o token da conta de serviço no 1Password se quiser desativá-lo por completo.

Próximo capítulo: [Conecte seu computador](../010-Conecte-seu-computador/001-Sincronize-arquivos-com-seu-computador.md?context=tutorial&mode=preview).
