# Publique no seu próprio domínio

Quando o seu site estiver do jeito que você quer em [Crie e visualize um site](003-Crie-e-visualize-um-site.md?context=tutorial&mode=preview), você pode publicá-lo no seu próprio nome de domínio usando o **Cloudflare Tunnel**. A Cloudflare cuida automaticamente dos certificados HTTPS e do roteamento, sem regras de firewall nem configuração de servidor.

## Leve um domínio para a Cloudflare

Se o seu domínio já está ativo na Cloudflare, pule direto para **Conecte seu domínio com o Cloudflare Tunnel**.

**Precisa de um domínio?** O [Cloudflare Registrar](https://dash.cloudflare.com) (**Domain Registration → Register Domains**) vende domínios a preço de custo e os adiciona diretamente à Cloudflare sem nenhuma configuração de DNS. Registradores acessíveis como [Porkbun](https://porkbun.com), [Spaceship](https://www.spaceship.com) e [Namecheap](https://www.namecheap.com) também funcionam muito bem. Sempre confira o **preço de renovação** além das promoções do primeiro ano.

**Comprou seu domínio em outro lugar?** Entre na [Cloudflare](https://dash.cloudflare.com), clique em **Adicionar um domínio** (Add a domain), informe seu domínio no plano **Free** e copie os **dois servidores de nomes da Cloudflare** exibidos. Cole esses dois endereços em **Servidores de nomes personalizados** (Custom nameservers) no seu registrador, salve e aguarde até a Cloudflare marcar o domínio como **Ativo** (Active).

## Conecte seu domínio com o Cloudflare Tunnel

1. Na barra lateral do painel da Cloudflare, abra **Zero Trust** (o plano Free funciona), acesse **Networks → Connectors** (ou **Tunnels**) e clique em **Create a tunnel**.
2. Escolha **Cloudflared**, dê um nome ao túnel (como `my-website`) e salve.
3. Na tela de instalação, selecione **Linux** / **Debian** e copie apenas o token do túnel: a sequência longa `eyJ...` logo após `--token`. Trate esse token como uma senha.
4. Envie este prompt na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview):

> Publique meu site em `/worktrees/practice/my-website` usando este token do Cloudflare Tunnel:
>
> `<cole aqui o seu token do túnel>`
>
> Mantenha tanto o servidor do site quanto o Cloudflare Tunnel rodando automaticamente mesmo após reinicializações do sandbox, e me diga qual porta localhost devo informar na Cloudflare.

5. Quando o assistente confirmar que o túnel está ativo e a Cloudflare exibir **Healthy** (ou **Connected**), abra **Published application routes** (ou **Public Hostname**), clique em **Add a published application route** e salve:

| Campo | O que informar |
|---|---|
| **Subdomínio** (Subdomain) | Deixe em branco para o domínio raiz (`example.com`), ou digite `www` / `blog` para um subdomínio. |
| **Domínio** (Domain) | Selecione seu domínio ativo na Cloudflare. |
| **Tipo de serviço** (Service Type) | `HTTP` |
| **URL** | `localhost:` seguido da porta informada pelo assistente (por exemplo, `localhost:8080`). |

Abra `https://yourdomain.com` em qualquer navegador para ver seu site HTTPS no ar.

## Atualize seu site ou renove um token de túnel

Para atualizar seu site publicado mais tarde, descreva a alteração na página inicial e recarregue a página do seu site no navegador:

> Adicione uma seção de sobremesas de fim de semana em `/worktrees/practice/my-website` e recarregue o servidor web se necessário.

Seu site permanece online sempre que o sandbox estiver em execução. Se um token de túnel chegar a vazar, exclua esse túnel na Cloudflare, crie um novo e envie o novo token ao assistente.

Próximo capítulo: [Conectar modelos de IA](../007-Conectar-modelos-de-IA/001-Conectar-um-modelo-com-chave-de-API.md?context=tutorial&mode=preview).
