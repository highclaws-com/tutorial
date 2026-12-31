# Atualize seu sandbox e sua página inicial

Um sandbox permanece na versão em que foi criado, e reiniciá-lo não o atualiza. Para obter a versão mais recente, mude para um novo sandbox. Se algum recurso novo ainda estiver faltando por lá, seus assistentes podem ajudar a adicioná-lo.

## Verifique quais atualizações estão faltando

Um ícone azul ⓘ aparece na linha do seu sandbox na página **Sandbox** apenas quando temos atualizações importantes que podem afetar seu uso atual. Clique nele para abrir **Atualizações** (Upgrade Info). Se nenhuma das atualizações listadas importar para você, você pode continuar usando o sandbox atual.

![Linha do sandbox com o ícone azul de Atualizações destacado](images/upgrade-info-icon.webp)

![Caixa de diálogo Atualizações (Upgrade Info) listando novidades recentes](images/upgrade-info-dialog.webp)

## Mude para um novo sandbox

1. [Faça backup e exclua](001-Faça-backup-de-um-sandbox.md?context=tutorial&mode=preview) seu sandbox atual com **Manter backup** (Keep backup) marcado.
2. [Crie um novo sandbox a partir desse backup](002-Restaure-arquivos-e-assistentes.md?context=tutorial&mode=preview) e reconecte seus modelos de IA e aplicativos de mensagens.

## Pergunte aos assistentes o que vale a pena atualizar

Você não precisa fazer isso toda vez que cria um novo sandbox. Faça apenas quando parecer que falta um recurso esperado ou quando **Atualizações** listar uma mudança que afeta como você usa seu sandbox.

Depois da mudança, seus assistentes funcionam como antes, mas algumas ferramentas e recursos novos ficam desativados até você pedir por eles. Isso é proposital. Cada assistente guarda suas configurações em um arquivo chamado `config.yaml`, que também armazena as alterações feitas por você e pelo assistente, como um plugin ativado. Substituí-lo por um arquivo mais novo apagaria essas alterações, então nunca fazemos isso. Em vez disso, colocamos as configurações padrão mais recentes ao lado dele como `config.bundled.yaml`, e você decide quando adicionar algo novo.

1. Abra sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview) e peça conselho a um dos seus assistentes:

> Compare seu arquivo Hermes `config.yaml` com `config.bundled.yaml` na mesma pasta. Diga-me brevemente o que mudou no pacote mais recente e o que vale a pena atualizar. Você sugere que eu atualize? Não mude nada ainda.

2. Se nada na lista for útil para você, pare por aqui. Caso contrário, peça ao assistente para adicionar o que ele sugeriu, ou cite apenas os itens desejados:

> Adicione o que você sugeriu. Salve uma cópia de `config.yaml` primeiro, mantenha minhas próprias alterações e não mexa nas configurações de modelo, provedor ou fuso horário. Faça o mesmo para todos os outros assistentes neste sandbox. Depois diga-me o que você alterou e pergunte antes de reiniciar o sandbox.

![Assistente listando o que adicionou e o que manteve, e perguntando antes de reiniciar](images/settings-updated-reply.webp)

3. Diga ao assistente para reiniciar o sandbox. Isso interrompe brevemente todos os assistentes e serviços em execução. Sua mensagem pode mostrar ❌ porque o reinício corta a resposta; isso é esperado. Aguarde cerca de um minuto e experimente seu novo recurso.

## Atualize uma página inicial personalizada

Você pode pular esta parte se nunca alterou sua página inicial, pois um novo sandbox já vem com a versão mais recente.

Quando você [personaliza sua página inicial](../006-Crie-páginas-e-sites-web/001-Personalize-a-página-onde-você-conversa.md?context=tutorial&mode=preview), seu assistente edita uma cópia que pertence a você. Depois de mudar para um novo sandbox, você continua vendo sua cópia, e não o original mais recente. Isso também é proposital. Substituir sua cópia apagaria seu design e as seções adicionadas, então nunca fazemos isso. Em vez disso, colocamos o original mais recente em `/home/agent/home-ui-default/`. Sua versão pode não acompanhar as novidades, mas sempre que quiser mesclar novos recursos da nossa página inicial oficial, basta pedir ao seu assistente:

> Compare minha página inicial com o original mais recente em `/home/agent/home-ui-default/`. Diga-me quais novos recursos valem a pena adicionar e depois adicione os que eu escolher. Mantenha meu design e as seções que adicionei.

Se preferir descartar sua versão e voltar para a página inicial oficial, envie isto em vez disso. Depois disso, todo novo sandbox mostrará a versão oficial mais recente:

> Volte minha página inicial para a oficial em `/home/agent/home-ui-default/`. Não apague minha cópia personalizada, caso eu queira usá-la novamente.
