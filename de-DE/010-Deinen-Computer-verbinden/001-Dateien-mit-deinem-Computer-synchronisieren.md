# Dateien mit deinem Computer synchronisieren

Wenn du einen Sandbox-Worktree wie ein lokales Laufwerk einbinden oder Dateien übertragen möchtest, die größer sind als das Upload-Limit im Browser, öffne für diesen Worktree **Lokale Dateien synchronisieren** (Sync Local Files).

## Dateisynchronisierung öffnen und einen Modus wählen

Klappe deine Sandbox auf und öffne **Worktree → ⋮ → Lokale Dateien synchronisieren** (Sync Local Files).

![Menü einer Worktree-Zeile mit hervorgehobenem Eintrag „Lokale Dateien synchronisieren“ (Sync Local Files)](images/worktree-sync-menu.webp)

Wähle den Modus, der zu deinen Dateien und deinem Betriebssystem passt:

![Dialog „Dateisynchronisierung“ (File Sync) mit den Modi „Einfacher Modus“ (Simple Mode), „Mittlerer Modus“ (Intermediate Mode) und „Erweiterter Modus“ (Advanced Mode)](images/file-sync.webp)

| Modus | Am besten geeignet für | Dateigrößenlimit | So stellst du die Verbindung her |
|---|---|---|---|
| **Einfacher Modus** (Simple Mode) | Alltägliche Ordner unter macOS oder Windows (verschlüsseltes HTTPS-WebDAV) | Bis zu **50 MiB** pro Datei | Kopiere **WebDAV-Adresse** (WebDAV Address) und **Passwort** (Password; gib `rsync` ein, falls nach einem Benutzernamen gefragt wird). Öffne unter macOS den Finder → **Gehe zu → Mit Server verbinden**. Öffne unter Windows den Datei-Explorer → Rechtsklick auf **Dieser PC** → **Netzlaufwerk verbinden** und füge die HTTPS-Adresse ein. |
| **Mittlerer Modus** (Intermediate Mode) | Größere Mediendateien unter macOS (direktes, unverschlüsseltes HTTP-WebDAV) | Bis zu **2 GiB** pro Datei | Funktioniert nativ im macOS-Finder (**Gehe zu → Mit Server verbinden**). Windows blockiert unverschlüsseltes HTTP-WebDAV standardmäßig, solange die Registry nicht angepasst wird; wähle unter Windows daher besser **Einfacher Modus** oder **Erweiterter Modus**. |
| **Erweiterter Modus** (Advanced Mode) | Große Ordner, Codebasen oder fortsetzbare Übertragungen (`rsync`) | Bis zu deinem Sandbox-Speicherkontingent | Kopiere den **Beispielbefehl** (Example Command) und führe ihn in einem Terminal mit installiertem `rsync` aus, etwa in einer WSL-Shell unter Windows. |

![Mittlerer Modus (Intermediate Mode) mit hervorgehobener, maskierter WebDAV-Adresse (WebDAV Address)](images/file-sync-intermediate.webp)

## Eine rsync-Übertragung ausführen oder Zugangsdaten erneuern

Verwende immer die Kopieren-Buttons neben Adressen, Passwörtern und **Beispielbefehl** (Example Command), damit nichts abgeschnitten wird.

![Kopieren-Button neben dem maskierten Beispielbefehl (Example Command)](images/file-sync-advanced.webp)

Kopiere unter **Erweiterter Modus** (Advanced Mode) den **Beispielbefehl** (Example Command), füge ihn in dein Terminal ein und drücke die Eingabetaste. Damit wird dein Token für dieses Terminalfenster gespeichert und die Verbindung geprüft, indem der Name des Worktrees angezeigt wird.

Probiere im selben Fenster die folgenden Befehle aus. Ersetze `<url>` durch die mit `rsync://` beginnende Adresse aus deinem **Beispielbefehl** und behalte jedes `/` genau wie gezeigt bei.

**Dateien im Worktree auflisten**:

```bash
rsync <url>/
```

**Den gesamten Worktree** in einen Ordner `practice-copy` auf deinem Computer herunterladen:

```bash
rsync -av <url>/ ./practice-copy/
```

**Eine Datei** in den Worktree hochladen:

```bash
rsync -av ./practice-copy/notes.md <url>/
```

Beim Kopieren werden gleichnamige Dateien überschrieben – selbst dann, wenn die vorhandene Datei neuer ist. Teste daher zuerst mit einer kleinen Datei. Weitere Befehle findest du in der [offiziellen rsync-Dokumentation](https://rsync.samba.org/documentation.html).

Klicke jederzeit auf **Token erneuern** (Rotate Token, ↻), um ein neues Passwort für WebDAV und `rsync` zu erhalten. Das alte funktioniert danach nicht mehr, aktualisiere also alle verbundenen Laufwerke oder Skripte.
