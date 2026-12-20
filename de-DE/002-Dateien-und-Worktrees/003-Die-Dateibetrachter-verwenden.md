# Die Dateibetrachter verwenden

Wenn du eine Datei in einem [Worktree](001-Worktree-erstellen-und-Datei-öffnen.md?context=tutorial&mode=preview) öffnest, lädt der Betrachter passende Steuerelemente für das jeweilige Format. Die dunkle obere Leiste wirkt sich auf die **Datei** aus, während die Steuerelemente im Inhaltsbereich das **Dokument oder Medium** selbst steuern.

![Obere Leiste des Dateibetrachters mit hervorgehobenen Navigationspfeilen und Dateiaktionen](images/viewer-navigation-and-file-actions.webp)

**Oben links**: Mit **Vorherige Datei** und **Nächste Datei** blätterst du durch die Dateien im aktuellen Ordner.

**Oben rechts (von links nach rechts)**: **Aktualisieren** lädt die Dateivorschau neu, **Herunterladen** speichert eine lokale Kopie auf deinem Gerät, **Vollbild** vergrößert den Betrachter auf das gesamte Fenster (und wechselt zurück in den **Fenstermodus**) und **Schließen** beendet den Betrachter.

## PDFs lesen und Bilder prüfen

Öffne eine mehrseitige PDF-Datei, um mit **Vorherige Seite** und **Nächste Seite** zu blättern oder zwischen **Einzelseite** (Single page) und der Doppelseitenansicht **Zwei Seiten** (Two pages) umzuschalten.

![PDF-Betrachter mit hervorgehobenen Seitensteuerungen sowie dem Umschalter für Einzelseite (Single page) und Zwei Seiten (Two pages)](images/pdf-page-controls-and-two-pages.webp)

Öffne ein Bild und zoome mit **−**, **+** oder dem Mausrad. Ziehe das Bild, um Details zu verschieben, und klicke auf **Zurücksetzen** (Reset), um es wieder vollständig einzupassen.

![Bildbetrachter mit hervorgehobenen Zoom-Steuerelementen und „Zurücksetzen“ (Reset)](images/image-zoom-controls.webp)

## Audio und Video wiedergeben

Im Audioplayer kannst du auf der Zeitleiste zu jeder Stelle springen oder über die Wiedergabesteuerung **Wiedergabe** / **Pause** wählen sowie **15 Sekunden zurück** oder **30 Sekunden vor** springen.

![Audioplayer mit hervorgehobener Zeitleiste sowie Wiedergabe- und Sprungtasten](images/audio-timeline-and-playback-controls.webp)

Im Videoplayer kannst du links oder rechts ins Bild doppelklicken (oder doppelt tippen), um 15 Sekunden in die jeweilige Richtung zu springen. Videos laufen am Ende automatisch in einer Schleife weiter. Rechts in der Player-Leiste findest du:

**Frame aufnehmen** (Kamerasymbol) speichert das aktuelle Videobild als Bild-Download.

**Einstellungen** regelt **Wiedergabegeschwindigkeit** (Play Speed) und **Untertitelversatz** (Subtitle Offset). Liegt eine `.srt`-, `.ass`- oder `.vtt`-Datei mit demselben Namen im selben Ordner (`movie.srt` neben `movie.mp4`), werden Untertitel automatisch geladen.

**Bild-in-Bild** löst das Video in ein schwebendes Fenster in der Ecke, während du andere Dateien durchsuchst.

**Web-Vollbild** und **Vollbild** erweitern die Wiedergabe auf den Browser-Tab oder den gesamten Bildschirm (in Safari auf Apple-Geräten erscheint zusätzlich **AirPlay**).

![Videoplayer mit hervorgehobenen Symbolen für Frame aufnehmen, Einstellungen und Ansichtssteuerung](images/video-player-controls.webp)

![Menü „Einstellungen“ im Videoplayer mit hervorgehobenen Optionen „Play Speed“ und „Subtitle Offset“](images/video-settings-speed-and-subtitle-offset.webp)

## Die Dateibetrachter ausprobieren

Öffne diese Dateien im Worktree dieses Kapitels, um jeden Betrachter auszuprobieren. Der Dateibrowser kann alle sieben Formate öffnen und anzeigen.

- **MP4-Video**: [sample-video.mp4](sample-files/sample-video.mp4?context=tutorial&mode=preview)
- **DOCX-Dokument**: [sample-document.docx](sample-files/sample-document.docx?context=tutorial&mode=preview)
- **PPTX-Präsentation**: [sample-presentation.pptx](sample-files/sample-presentation.pptx?context=tutorial&mode=preview)
- **PDF-Datei**: [sample-itinerary.pdf](sample-files/sample-itinerary.pdf?context=tutorial&mode=preview)
- **MP3-Audio**: [sample-audio.mp3](sample-files/sample-audio.mp3?context=tutorial&mode=preview)
- **JPG-Bild**: [sample-photo.jpg](sample-files/sample-photo.jpg?context=tutorial&mode=preview)
- **XLSX-Tabelle**: [sample-budget.xlsx](sample-files/sample-budget.xlsx?context=tutorial&mode=preview)

## Markdown und mathematische Formeln anzeigen

Markdown-Dateien (`.md`) öffnen sich in **Vorschau** (Preview). Über den Umschalter oben rechts wechselst du zu **Bearbeiten** (Edit) für den Quelltext oder zu **Split**, um Quelltext und Vorschau nebeneinander zu sehen (klicke nach dem Bearbeiten auf **Speichern**).

Die Vorschau rendert außerdem LaTeX-Formeln. Setze Inline-Formeln in einfache Dollarzeichen (`$...$`) und abgesetzte Gleichungen zwischen doppelte Dollarzeichen (`$$`). Die Standardbegrenzer `\(...\)` und `\[...\]` funktionieren ebenfalls. Füge dieses Beispiel zum Ausprobieren in eine `.md`-Datei ein:

```markdown
## Road trip fuel

Each leg uses about $L = \frac{d}{e}$ liters,
where $d$ is the distance and $e$ is the fuel economy.

$$
\text{Total cost} = p \sum_{i=1}^{n} \frac{d_i}{e_i}
$$
```

![Markdown-Betrachter in der Split-Ansicht mit gerenderten Formeln sowie hervorgehobenem Umschalter für Vorschau (Preview), Bearbeiten (Edit) und Split](images/markdown-view-toggle-and-math.webp)

## Dokumente und Designdateien bearbeiten

**Text und Code** öffnen sich im integrierten Texteditor.

**Office-Dokumente** (wie `.docx`, `.xlsx` und `.pptx`) öffnen sich im eingebetteten Office-Editor.

**Bilder mit Ebenen** (wie `.psd` und `.xcf`) öffnen sich im eingebetteten Photopea-Editor.

Nächstes Kapitel: [Gemeinsamer Webbrowser](../003-Gemeinsamer-Webbrowser/001-Gemeinsam-in-einem-Browser-Tab-arbeiten.md?context=tutorial&mode=preview).
