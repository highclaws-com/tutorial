# Organize, pesquise e visualize arquivos

Depois que você tiver arquivos em um [worktree](001-Crie-um-worktree-e-abra-um-arquivo.md?context=tutorial&mode=preview), poderá organizá-los, pesquisar por palavras exatas ou por significado, adicionar etiquetas e editar arquivos de texto diretamente no navegador.

## Mova, renomeie e etiquete arquivos

Selecione qualquer linha de arquivo para exibir a barra de ações do item:

**Ações de arquivo**: use **Baixar**, **Copiar** (1), **Recortar**, **Renomear** ou **Excluir** no arquivo selecionado. Depois de **Copiar** ou **Recortar**, abra a pasta de destino e clique em **Colar** (use `..` ou **Subir** para sair de uma subpasta vazia).

**Copiar caminho** copia o caminho legível pelo assistente (por exemplo, `/worktrees/practice/notes.md`) para que você possa apontar o arquivo exato no chat.

**Etiquetas de caminho** (2) anexa até três etiquetas separadas por vírgulas (cada uma com até 12 letras minúsculas, dígitos ou hífens, como `travel`). Como as etiquetas acompanham o caminho do arquivo, aplique-as novamente se você renomear ou mover o arquivo depois.

![Lista de viagem selecionada com Copiar (1) e Etiquetas de caminho (2) destacados](images/selected-file-copy-and-path-tags.webp)

Na janela **Etiquetas de caminho** (Path tags), digite suas etiquetas e clique em **Salvar** (Save).

![Janela Etiquetas de caminho (Path tags) com o campo de etiquetas e Salvar (Save) destacados](images/path-tags-field-and-save.webp)

## Pesquise por palavra-chave, significado ou etiqueta

Clique em **Pesquisar arquivos locais** (Search local files), digite o que está procurando e pressione Enter. Por padrão, a pesquisa procura tanto palavras exatas quanto significados relacionados. Você também pode adicionar atalhos para refinar a busca.

![Barra de pesquisa com os atalhos /semantic e /keywords destacados](images/search-semantic-and-keywords.webp)

Em um sandbox novo, sua primeira pesquisa inicia a indexação dos arquivos, o que pode levar algum tempo. Se a primeira busca não trouxer resultados, aguarde a conclusão da indexação e pesquise novamente.

| Sintaxe de pesquisa | Exemplo | O que encontra |
|---|---|---|
| `/semantic` | `/semantic weekend trip essentials` | Conceitos relacionados mesmo quando as palavras exatas são diferentes. |
| `/keywords` | `/keywords rain jacket` | Palavras exatas nos nomes de arquivos ou no texto. |
| `[ext:...]` | `[ext:.md]` | Apenas arquivos com essa extensão. |
| `[filename:...]` | `[filename:packing-list.md]` | Arquivos que correspondem a esse nome. |
| `[tag]` | `[travel]` | Caminhos marcados com `travel`. |

Passe o mouse sobre o ícone de livro ao lado de um arquivo para ver o status de indexação (**Arquivo indexado** quando tanto o nome quanto o conteúdo podem ser pesquisados, ou **Nome do arquivo indexado** quando apenas o nome foi indexado). Clique em **Limpar** (×) na caixa de pesquisa para voltar à lista da pasta.

## Visualize e edite arquivos de texto

Clique duas vezes em um arquivo para abri-lo. Arquivos de texto, código e Markdown abrem no editor integrado. Clique em **Salvar** ou pressione Ctrl+S (Command+S no Mac) antes de fechar, ou escolha **Descartar alterações** caso apareça um aviso de edições não salvas.

Quando o cursor estiver fora do editor, as teclas de seta para a esquerda e para a direita navegam entre os arquivos da pasta, e Esc fecha o visualizador. Se um formato de arquivo não tiver prévia integrada, clique em **Baixar arquivo** para abri-lo no seu computador.
