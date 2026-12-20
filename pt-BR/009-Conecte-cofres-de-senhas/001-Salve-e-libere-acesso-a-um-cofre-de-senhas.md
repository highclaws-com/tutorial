# Salve e libere acesso a um cofre de senhas

Conectar um cofre de senhas permite que um assistente faça login em sites dentro do [navegador compartilhado](../003-Navegador-web-compartilhado/001-Trabalhe-junto-em-uma-aba-do-navegador.md?context=tutorial&mode=preview) sem nunca exibir nem expor suas senhas no chat. O cofre também mantém outras informações sensíveis, como chaves de API, fora do ambiente do assistente, onde poderiam vazar. Antes de preencher as credenciais de login, a camada de execução subjacente do agente verifica se a origem da aba ativa do navegador corresponde à origem da URL do site salva naquele item do cofre.

## Escolha o provedor do seu cofre

Toda configuração de cofre tem duas etapas: primeiro **salve** a conexão do cofre em **Conectar → Cofres de senhas** (Connect → Password Vaults) e depois **libere o acesso** para assistentes específicos em **Sandbox**.

- [Conecte o Bitwarden](002-Conecte-o-Bitwarden.md?context=tutorial&mode=preview)
- [Conecte o 1Password](003-Conecte-o-1Password.md?context=tutorial&mode=preview)
- Ou pule direto para [Conecte seu computador](../010-Conecte-seu-computador/001-Sincronize-arquivos-com-seu-computador.md?context=tutorial&mode=preview)

## Libere um cofre salvo para um assistente

1. Depois de salvar um cofre do Bitwarden ou do 1Password em **Conectar → Cofres de senhas**, abra **Sandbox → ⋮ → Dar acesso a cofres** (Grant Vault Access). Se ainda não houver cofres salvos, **Configurar conectores** (Go to Connectors settings) abre **Cofres de senhas** diretamente para você.
2. Abaixo do assistente que precisa de acesso para fazer login, abra **Selecionar cofres** (Select vaults, 1), marque o cofre e clique em **Conceder** (Grant, 2). Vários assistentes podem compartilhar um mesmo cofre, ou você pode restringir cofres dedicados a assistentes específicos.

![Caixa de diálogo Dar acesso a cofres (Grant Vault Access) com o seletor de cofres (1) e o botão Conceder (Grant, 2) destacados](images/grant-vault-selected.webp)

## Teste o login seguro no navegador e gerencie o acesso

Verifique se o item de login no seu cofre tem uma **URL do site** salva e teste a partir da sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview):

> Abra o navegador compartilhado, acesse meu site de teste e faça login usando as credenciais salvas no meu cofre.

Acompanhe no navegador compartilhado a confirmação do domínio e o preenchimento direto das credenciais na página.

**Revogar o acesso de um assistente**: abra novamente **Sandbox → ⋮ → Dar acesso a cofres**, desmarque o cofre abaixo desse assistente e clique em **Conceder**.

**Renomear ou excluir um cofre salvo**: em **Conectar → Cofres de senhas**, clique no nome de uma conexão para renomeá-la, ou abra o menu ⋮ dela e confirme **Excluir**.
