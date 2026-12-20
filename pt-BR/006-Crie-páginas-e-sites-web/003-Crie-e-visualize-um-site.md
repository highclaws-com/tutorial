# Crie e visualize um site

Quando você quiser uma página ou um site independente, peça ao assistente para construí-lo em um worktree e expô-lo do jeito que melhor atender à sua necessidade: um **Cloudflare Quick Tunnel** gera um link público temporário que qualquer pessoa pode abrir enquanto o túnel estiver ativo, uma subrota na sua [página inicial](001-Personalize-a-página-onde-você-conversa.md?context=tutorial&mode=preview) oferece um link privado estável para a sua conta conectada sem precisar comprar um domínio, e a próxima lição mostra como publicar permanentemente no seu próprio domínio.

## Crie e visualize com um link temporário

O **Cloudflare Quick Tunnel** cria um link público temporário `*.trycloudflare.com` que qualquer pessoa com a URL pode abrir — sem comprar domínio nem fazer login no sandbox. Como o link só funciona enquanto o túnel está em execução, ele serve para compartilhamento rápido, não para hospedagem permanente.

1. Na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview), descreva o site que você quer e inclua:
   - **Objetivo e seções** (como um banner de boas-vindas, cartões de receitas ou uma galeria de fotos).
   - **Um worktree** (como o worktree `practice` de [Arquivos e worktrees](../002-Arquivos-e-worktrees/001-Crie-um-worktree-e-abra-um-arquivo.md?context=tutorial&mode=preview)) para que seus arquivos fiquem salvos e incluídos nos backups.
   - **Um link público temporário de visualização** para abrir e compartilhar o site na hora.
   - **Um banco de dados** *(opcional)*: crie antes um [banco de dados do sandbox](002-Use-um-banco-de-dados-do-sandbox.md?context=tutorial&mode=preview) se o site armazenar envios de visitantes.

> Crie uma página pessoal de receitas limpa para a Sunny Kitchen com um banner de boas-vindas, três cartões de receitas favoritas e uma seção de dicas rápidas. Salve no meu worktree `practice` e me envie um link público temporário de visualização.

Quando o assistente terminar, os arquivos do site aparecem no seu worktree.

![Navegador de arquivos mostrando os arquivos do site no seu worktree](images/website-index-html-file.webp)

2. O assistente na nuvem envia um link de visualização. Abra o link no seu navegador normal para revisar a página ou compartilhar para receber feedback rápido, e peça ajustes de texto, cores ou layout até ficar do jeito que você quer.

## Hospede um site privado na sua página inicial

Hospedar um site como **subrota** sob a página inicial do seu sandbox (por exemplo, `/recipes/` na URL da sua página inicial) oferece um endereço privado permanente sem comprar domínio:

**URL estável:** O link continua o mesmo ao longo do tempo, diferente de uma URL temporária do Quick Tunnel.

**Sem domínio nem configuração na Cloudflare:** Você não precisa comprar um nome de domínio nem configurar a Cloudflare.

**Acesso apenas com login:** O acesso fica automaticamente restrito à sua conta conectada no sandbox, mantendo o site privado e fechado para visitantes externos.

Envie este prompt na sua página inicial:

> Monte meu site de receitas como uma subrota sob a página inicial do meu sandbox em `/recipes/` e me envie o link.

Abra o link `/recipes/` enviado pelo assistente no seu navegador normal para ver o site privado.

## Depure o layout no navegador compartilhado (opcional)

Enquanto cria ou ajusta uma página, o assistente pode executá-la em uma porta interna (por exemplo, a porta `8080` na captura de tela) dentro do [navegador compartilhado](../003-Navegador-web-compartilhado/001-Trabalhe-junto-em-uma-aba-do-navegador.md?context=tutorial&mode=preview), principalmente para inspecionar e depurar o layout. Você raramente precisará dessa tela, mas pode dar uma olhada a qualquer momento em **Navegador** na sua página inicial se quiser acompanhar o andamento.

![Barra de ferramentas do Navegador do agente (Agent Browser) com o endereço local de visualização destacado](images/agent-browser-local-address.webp)

Se um link temporário de visualização ou uma subrota privada na página inicial já for suficiente, você pode pular direto para [Conectar modelos de IA](../007-Conectar-modelos-de-IA/001-Conectar-um-modelo-com-chave-de-API.md?context=tutorial&mode=preview). Para publicar permanentemente no seu próprio nome de domínio, siga para a próxima lição.
