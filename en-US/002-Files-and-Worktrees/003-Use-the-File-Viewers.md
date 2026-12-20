# Use the file viewers

Opening a file in a [worktree](001-Create-a-Worktree-and-Open-a-File.md?context=tutorial&mode=preview) loads format-specific controls inside the viewer. The dark top bar acts on the **file**, while controls inside the canvas act on the **document or media** itself.

![File viewer top bar with the file navigation arrows and file actions highlighted](images/viewer-navigation-and-file-actions.webp)

**Top-left**: **Previous file** and **Next file** step through files in the current folder.

**Top-right (left to right)**: **Refresh** reloads the file preview, **Download** saves a local copy to your device, **Fullscreen** expands the viewer to fill the window (and toggles back to **Windowed**), and **Close** exits the viewer.

## Read PDFs and inspect images

Open a multi-page PDF to step through pages with **Previous page** and **Next page**, or toggle between **Single page** and **Two pages** spread view.

![PDF viewer with the page controls and the Single page and Two pages toggle highlighted](images/pdf-page-controls-and-two-pages.webp)

Open an image and zoom with **−**, **+**, or your mouse wheel. Drag to pan around details, then click **Reset** to fit the image back in view.

![Image viewer with zoom controls and Reset highlighted](images/image-zoom-controls.webp)

## Play audio and video

In the audio player, drag the timeline to scrub through the track, or use the playback controls to click **Play** / **Pause** and jump **15 seconds back** or **30 seconds forward**.

![Audio player with the timeline and the playback and skip controls highlighted](images/audio-timeline-and-playback-controls.webp)

In the video player, double-click (or double-tap) the left or right side of the picture to skip 15 seconds in either direction. Videos loop automatically at the end. Along the right side of the player bar:

**Capture frame** (camera icon) saves the current video frame as an image download.

**Settings** adjusts **Play Speed** and **Subtitle Offset**. If a `.srt`, `.ass`, or `.vtt` file shares the video's name in the same folder (`movie.srt` beside `movie.mp4`), subtitles load automatically.

**Picture-in-picture** pops the video into a floating corner window while you browse other files.

**Web fullscreen** and **Fullscreen** expand playback to the browser tab or your whole screen (Safari on Apple devices also shows **AirPlay**).

![Video player with the Capture frame, Settings, and view controls highlighted](images/video-player-controls.webp)

![Video Settings menu with Play Speed and Subtitle Offset highlighted](images/video-settings-speed-and-subtitle-offset.webp)

## Try the file viewers

Open these files in this chapter's worktree to try each viewer. The file browser can access and preview all seven types.

- **MP4 video**: [sample-video.mp4](sample-files/sample-video.mp4?context=tutorial&mode=preview)
- **DOCX document**: [sample-document.docx](sample-files/sample-document.docx?context=tutorial&mode=preview)
- **PPTX presentation**: [sample-presentation.pptx](sample-files/sample-presentation.pptx?context=tutorial&mode=preview)
- **PDF file**: [sample-itinerary.pdf](sample-files/sample-itinerary.pdf?context=tutorial&mode=preview)
- **MP3 audio**: [sample-audio.mp3](sample-files/sample-audio.mp3?context=tutorial&mode=preview)
- **JPG image**: [sample-photo.jpg](sample-files/sample-photo.jpg?context=tutorial&mode=preview)
- **XLSX spreadsheet**: [sample-budget.xlsx](sample-files/sample-budget.xlsx?context=tutorial&mode=preview)

## Preview Markdown and math formulas

Markdown (`.md`) files open in **Preview**. Use the toggle in the top-right corner to switch to **Edit** for the source text, or **Split** to see the source and preview side by side (click **Save** after editing).

The preview also renders LaTeX math. Wrap inline math in single dollar signs (`$...$`) and put block equations between double dollar signs (`$$`). The standard `\(...\)` and `\[...\]` delimiters work too. Paste this into a `.md` file to try it:

```markdown
## Road trip fuel

Each leg uses about $L = \frac{d}{e}$ liters,
where $d$ is the distance and $e$ is the fuel economy.

$$
\text{Total cost} = p \sum_{i=1}^{n} \frac{d_i}{e_i}
$$
```

![Markdown viewer in Split view with rendered math and the Preview, Edit, and Split toggle highlighted](images/markdown-view-toggle-and-math.webp)

## Edit documents and design files

**Text and code** open in the built-in text editor.

**Office documents** (such as `.docx`, `.xlsx`, and `.pptx`) open in the embedded Office editor.

**Layered images** (such as `.psd` and `.xcf`) open in the embedded Photopea editor.

Next chapter: [Shared Web Browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview).
