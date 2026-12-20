# Conecte o Buzz

Baixe o Buzz no site oficial [buzz.xyz](https://buzz.xyz/) se você ainda não o tiver. O Buzz é de código aberto e oferece aplicativos clientes para a maioria das plataformas.

Peça a um administrador da comunidade um convite novo do Buzz para o seu assistente e acesso a um canal onde vocês possam testar juntos. Salvar o convite faz o bot entrar na comunidade, e atribuir o conector inicia a participação do assistente na conversa.

## Entre com uma identidade dedicada

1. Abra **Conectar → Conectores de mensagens → Conectar → Buzz** (Connect → Messaging Apps → Connect → Buzz). Cole o link HTTPS completo do convite em **URL do convite** (Invite URL). Ele deve incluir `/invite/` seguido do código de convite.
2. Expanda **Opções avançadas** (Advanced options). Deixe **Chave privada Nostr** (Nostr Private Key) em branco para criar uma nova identidade para o assistente. Use uma chave `nsec1…` existente apenas se ela pertencer a um bot dedicado.
3. Para acesso privado, desmarque **Permitir que qualquer pessoa use este bot** (Let anyone use this bot). Cole a sua própria chave pública (`npub…` ou hexadecimal) em **Usuários permitidos** (Allowed Users). Peça sua chave pública ao administrador da comunidade se não conseguir encontrá-la. Nunca coloque chaves privadas neste campo.
4. Deixe **Canais monitorados** (Watched Channels) vazio para monitorar todos os canais em que o bot entrou. Para limitar, peça os IDs de canal (UUIDs) e separe-os por vírgulas. **Canal inicial** (Home Channel) define o destino das postagens agendadas e usa por padrão o primeiro canal listado explicitamente.

![Campo URL do convite (Invite URL) do Buzz com um convite de comunidade de exemplo e Opções avançadas (Advanced options) abaixo](images/buzz-community-invite.webp)

Revise as condições do Block Buzz disponíveis no link do formulário. Clique em **Conectar** (Connect) e depois [atribua o conector salvo ao seu assistente](001-Salve-e-atribua-um-aplicativo-de-mensagens.md?context=tutorial&mode=preview).

## Verifique se há resposta

Em um canal em que o bot entrou, digite `@`, selecione o bot e pergunte “Você consegue ver este canal?”. Um remetente autorizado também pode enviar uma mensagem direta sem menção. Se falhar ao salvar, verifique o convite com o administrador. Se salvou mas o bot não responde, verifique **Sandboxes vinculados** (Linked Sandboxes), a chave pública do remetente e os IDs dos canais monitorados.

Continue para [Conecte cofres de senhas](../009-Conecte-cofres-de-senhas/001-Salve-e-libere-acesso-a-um-cofre-de-senhas.md?context=tutorial&mode=preview).
