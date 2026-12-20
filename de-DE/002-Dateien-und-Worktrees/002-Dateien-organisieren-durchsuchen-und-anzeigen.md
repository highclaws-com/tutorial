# Dateien organisieren, durchsuchen und anzeigen

Sobald sich Dateien in einem [Worktree](001-Worktree-erstellen-und-Datei-öffnen.md?context=tutorial&mode=preview) befinden, kannst du sie organisieren, nach genauen Wörtern oder nach Bedeutung durchsuchen, mit Tags versehen und Textdateien direkt im Browser bearbeiten.

## Dateien verschieben, umbenennen und mit Tags versehen

Wähle eine beliebige Dateizeile aus, um die Aktionsleiste einzublenden:

**Dateiaktionen**: Nutze **Herunterladen**, **Kopieren** (1), **Ausschneiden**, **Umbenennen** oder **Löschen** für die ausgewählte Datei. Nach **Kopieren** oder **Ausschneiden** öffnest du den Zielordner und klickst auf **Einfügen** (nutze `..` oder **Nach oben**, um einen leeren Unterordner zu verlassen).

**Pfad kopieren** kopiert den für deinen Assistenten lesbaren Pfad (zum Beispiel `/worktrees/practice/notes.md`), damit du im Chat genau auf diese Datei verweisen kannst.

**Pfad-Tags** (2) fügt bis zu drei durch Kommas getrennte Tags hinzu (jeweils bis zu 12 Kleinbuchstaben, Ziffern oder Bindestriche, wie `travel`). Da Tags am Dateipfad hängen, musst du sie neu vergeben, falls du die Datei später umbenennst oder verschiebst.

![Ausgewählte Packliste mit hervorgehobenen Symbolen „Kopieren“ (1) und „Pfad-Tags“ (2)](images/selected-file-copy-and-path-tags.webp)

Gib im Dialog **Pfad-Tags** (Path tags) deine Tags ein und klicke auf **Speichern** (Save).

![Dialog „Pfad-Tags“ (Path tags) mit hervorgehobenem Tag-Feld und der Schaltfläche „Speichern“ (Save)](images/path-tags-field-and-save.webp)

## Nach Stichwort, Bedeutung oder Tag suchen

Klicke auf **Lokale Dateien durchsuchen** (Search local files), gib ein, wonach du suchst, und drücke die Eingabetaste. Standardmäßig berücksichtigt die Suche sowohl exakte Wörter als auch verwandte Bedeutungen. Du kannst außerdem Kürzel hinzufügen, um die Suche einzugrenzen.

![Suchleiste mit hervorgehobenen Kürzeln /semantic und /keywords](images/search-semantic-and-keywords.webp)

In einer neuen Sandbox startet deine erste Suche die Indizierung deiner Dateien. Das kann einen Moment dauern. Wenn die erste Suche keine Ergebnisse liefert, warte, bis die Indizierung abgeschlossen ist, und starte die Suche erneut.

| Suchsyntax | Beispiel | Was gefunden wird |
|---|---|---|
| `/semantic` | `/semantic weekend trip essentials` | Verwandte Konzepte, auch wenn andere Wörter verwendet werden. |
| `/keywords` | `/keywords rain jacket` | Exakte Wörter in Dateinamen oder Texten. |
| `[ext:...]` | `[ext:.md]` | Nur Dateien mit dieser Endung. |
| `[filename:...]` | `[filename:packing-list.md]` | Dateien mit diesem Namen. |
| `[tag]` | `[travel]` | Pfade mit dem Tag `travel`. |

Fahre mit der Maus über das Buchsymbol neben einer Datei, um ihren Indizierungsstatus zu prüfen (**Datei indiziert**, wenn Name und Inhalt durchsuchbar sind, oder **Dateiname indiziert**, wenn nur der Name indiziert ist). Klicke im Suchfeld auf **Leeren** (×), um zur Ordnerliste zurückzukehren.

## Textdateien anzeigen und bearbeiten

Doppelklicke auf eine Datei, um sie zu öffnen. Text-, Code- und Markdown-Dateien öffnen sich im integrierten Editor. Klicke vor dem Schließen auf **Speichern** oder drücke Strg+S (Command+S auf dem Mac), oder wähle **Änderungen verwerfen**, falls du nach ungespeicherten Änderungen gefragt wirst.

Wenn dein Cursor außerhalb des Editors steht, wechselst du mit der linken und rechten Pfeiltaste zwischen den Dateien im Ordner und schließt den Betrachter mit Esc. Falls ein Dateiformat keine integrierte Vorschau hat, klicke auf **Datei herunterladen**, um es auf deinem Computer zu öffnen.
