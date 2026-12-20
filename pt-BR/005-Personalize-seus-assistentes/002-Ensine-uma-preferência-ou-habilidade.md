# Ensine uma preferência ou habilidade

Além de um prompt de persona geral, você pode ensinar a cada assistente dois tipos de conhecimento duradouro direto no chat: **preferências** (fatos e hábitos que ele lembra sobre você) e **habilidades** (fluxos de trabalho passo a passo repetíveis).

## Salve uma preferência pessoal

Cada assistente mantém a própria memória; por isso, clique no avatar do assistente no canto inferior esquerdo da caixa de mensagem (**Conversando com**) na sua [página inicial](../001-Início-rápido/003-Abra-sua-página-inicial.md?context=tutorial&mode=preview) e escolha o assistente certo antes de enviar. A caixa de mensagem é atualizada para mostrar com quem você está falando, por exemplo **Mensagem para Travel_Buddy…** (Message Travel_Buddy...).

![Página inicial com o avatar do assistente e a opção Travel_Buddy destacados](images/home-switch-to-travel-buddy.webp)

Envie uma preferência curta que você quer manter nas próximas conversas:

> Lembre-se de que eu prefiro viagens de trem panorâmicas e cafés acessíveis.

![Assistente confirmando no chat que salvou a preferência](images/preference-saved-reply.webp)

Assim que o assistente confirmar que salvou sua preferência, clique em **Novo chat** (New chat) com esse mesmo assistente e peça uma ideia rápida de passeio de fim de semana para verificar se ele lembra sem precisar de lembrete:

> Sugira um passeio tranquilo de um dia no fim de semana perto de Seattle.

## Ensine uma habilidade reutilizável

Use uma **habilidade** sempre que tiver uma rotina com várias etapas que você repete com frequência. Inclua quais informações o assistente deve pedir, como estruturar o resultado e onde salvar qualquer arquivo de saída:

> Salve uma habilidade reutilizável chamada `day-trip-plan`. Sempre que eu pedir um bate-volta para uma cidade, monte um plano de uma página em `/worktrees/practice/` com uma parada pela manhã, um lugar acessível para almoçar, uma caminhada à tarde e uma opção em local fechado caso chova. Pergunte qual é a minha estação de partida antes de escrever o arquivo se eu não tiver mencionado.

Teste a nova habilidade em um chat novo com outro destino e diga ao assistente o que ajustar se quiser refinar alguma etapa do fluxo.

Próximo capítulo: [Crie páginas e sites web](../006-Crie-páginas-e-sites-web/001-Personalize-a-página-onde-você-conversa.md?context=tutorial&mode=preview).
