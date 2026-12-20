# Use os visualizadores de arquivos

Abrir um arquivo em um [worktree](001-Crie-um-worktree-e-abra-um-arquivo.md?context=tutorial&mode=preview) carrega controles específicos para o formato dentro do visualizador. A barra superior escura atua sobre o **arquivo**, enquanto os controles na área de exibição atuam sobre o próprio **documento ou mídia**.

![Barra superior do visualizador de arquivos com as setas de navegação e ações de arquivo destacadas](images/viewer-navigation-and-file-actions.webp)

**Canto superior esquerdo**: **Arquivo anterior** e **Próximo arquivo** avançam ou voltam entre os arquivos da pasta atual.

**Canto superior direito (da esquerda para a direita)**: **Atualizar** recarrega a prévia do arquivo, **Baixar** salva uma cópia local no seu dispositivo, **Tela cheia** expande o visualizador para preencher a janela (e alterna de volta para **Em janela**) e **Fechar** sai do visualizador.

## Leia PDFs e inspecione imagens

Abra um PDF de várias páginas para navegar com **Página anterior** e **Próxima página**, ou alterne entre **Página única** (Single page) e o modo lado a lado **Duas páginas** (Two pages).

![Visualizador de PDF com os controles de página e o alternador Página única (Single page) e Duas páginas (Two pages) destacados](images/pdf-page-controls-and-two-pages.webp)

Abra uma imagem e dê zoom com **−**, **+** ou a roda do mouse. Arraste para explorar detalhes e clique em **Redefinir** (Reset) para enquadrar a imagem novamente.

![Visualizador de imagens com controles de zoom e o botão Redefinir (Reset) destacados](images/image-zoom-controls.webp)

## Reproduza áudio e vídeo

No player de áudio, arraste a linha do tempo para avançar ou voltar pela faixa, ou use os controles de reprodução para clicar em **Reproduzir** / **Pausar** e **Voltar 15 segundos** ou **Avançar 30 segundos**.

![Player de áudio com a linha do tempo e os controles de reprodução e avanço destacados](images/audio-timeline-and-playback-controls.webp)

No player de vídeo, dê um clique duplo (ou toque duas vezes) no lado esquerdo ou direito da imagem para pular 15 segundos em qualquer direção. Os vídeos entram em repetição automática ao chegar ao final. No lado direito da barra do player:

**Capturar quadro** (ícone de câmera) salva o quadro atual do vídeo como download de imagem.

**Configurações** ajusta **Velocidade de reprodução** (Play Speed) e **Atraso da legenda** (Subtitle Offset). Se um arquivo `.srt`, `.ass` ou `.vtt` tiver o mesmo nome do vídeo na mesma pasta (`movie.srt` ao lado de `movie.mp4`), as legendas carregam automaticamente.

**Picture-in-picture** coloca o vídeo em uma janela flutuante no canto enquanto você navega por outros arquivos.

**Tela cheia na web** e **Tela cheia** expandem a reprodução para a aba do navegador ou para a tela inteira (o Safari em dispositivos Apple também exibe **AirPlay**).

![Player de vídeo com os botões Capturar quadro, Configurações e controles de exibição destacados](images/video-player-controls.webp)

![Menu Configurações do vídeo com Play Speed e Subtitle Offset destacados](images/video-settings-speed-and-subtitle-offset.webp)

## Experimente os visualizadores de arquivos

Abra estes arquivos no worktree deste capítulo para testar cada visualizador. O navegador de arquivos acessa e exibe prévia de todos os sete formatos.

- **Vídeo MP4**: [sample-video.mp4](sample-files/sample-video.mp4?context=tutorial&mode=preview)
- **Documento DOCX**: [sample-document.docx](sample-files/sample-document.docx?context=tutorial&mode=preview)
- **Apresentação PPTX**: [sample-presentation.pptx](sample-files/sample-presentation.pptx?context=tutorial&mode=preview)
- **Arquivo PDF**: [sample-itinerary.pdf](sample-files/sample-itinerary.pdf?context=tutorial&mode=preview)
- **Áudio MP3**: [sample-audio.mp3](sample-files/sample-audio.mp3?context=tutorial&mode=preview)
- **Imagem JPG**: [sample-photo.jpg](sample-files/sample-photo.jpg?context=tutorial&mode=preview)
- **Planilha XLSX**: [sample-budget.xlsx](sample-files/sample-budget.xlsx?context=tutorial&mode=preview)

## Visualize Markdown e fórmulas matemáticas

Arquivos Markdown (`.md`) abrem em **Visualizar** (Preview). Use o alternador no canto superior direito para mudar para **Editar** (Edit) e ver o texto-fonte, ou para **Dividido** (Split) para ver código-fonte e prévia lado a lado (clique em **Salvar** após editar).

A prévia também renderiza matemática em LaTeX. Envolva fórmulas na mesma linha com cifrão simples (`$...$`) e coloque equações em bloco entre cifrões duplos (`$$`). Os delimitadores padrão `\(...\)` e `\[...\]` também funcionam. Cole este exemplo em um arquivo `.md` para testar:

```markdown
## Road trip fuel

Each leg uses about $L = \frac{d}{e}$ liters,
where $d$ is the distance and $e$ is the fuel economy.

$$
\text{Total cost} = p \sum_{i=1}^{n} \frac{d_i}{e_i}
$$
```

![Visualizador de Markdown no modo Dividido com fórmulas renderizadas e o alternador Visualizar (Preview), Editar (Edit) e Dividido (Split) destacado](images/markdown-view-toggle-and-math.webp)

## Edite documentos e arquivos de design

**Texto e código** abrem no editor de texto integrado.

**Documentos do Office** (como `.docx`, `.xlsx` e `.pptx`) abrem no editor Office integrado.

**Imagens em camadas** (como `.psd` e `.xcf`) abrem no editor Photopea integrado.

Próximo capítulo: [Navegador web compartilhado](../003-Navegador-web-compartilhado/001-Trabalhe-junto-em-uma-aba-do-navegador.md?context=tutorial&mode=preview).
