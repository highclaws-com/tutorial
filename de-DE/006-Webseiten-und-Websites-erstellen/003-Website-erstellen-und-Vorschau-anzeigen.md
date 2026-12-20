# Website erstellen und Vorschau anzeigen

Wenn du eine eigenständige Webseite oder Website brauchst, bitte deinen Assistenten, sie in einem Worktree zu erstellen und passend zu deinem Bedarf bereitzustellen: Ein **Cloudflare Quick Tunnel** liefert dir einen vorübergehenden öffentlichen Link, den jeder öffnen kann, solange der Tunnel läuft; eine Unterroute unter deiner [Startseite](001-Deine-Chat-Seite-anpassen.md?context=tutorial&mode=preview) gibt dir ohne Domainkauf einen dauerhaften privaten Link für dein angemeldetes Konto; und die nächste Lektion zeigt, wie du dauerhaft unter deiner eigenen Domain veröffentlichst.

## Erstellen und mit einem vorübergehenden Link ansehen

**Cloudflare Quick Tunnel** erzeugt einen vorübergehenden öffentlichen `*.trycloudflare.com`-Link, den jede Person mit der URL öffnen kann – ohne Domainkauf und ohne Anmeldung bei der Sandbox. Da der Link nur funktioniert, solange der Tunnel aktiv ist, eignet er sich zum schnellen Teilen statt für dauerhaftes Hosting.

1. Beschreibe auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) die gewünschte Website und nenne dabei:
   - **Zweck und Bereiche** (zum Beispiel ein Willkommensbanner, Rezeptkarten oder eine Fotogalerie).
   - **Einen Worktree** (wie den Worktree `practice` aus [Dateien und Worktrees](../002-Dateien-und-Worktrees/001-Worktree-erstellen-und-Datei-öffnen.md?context=tutorial&mode=preview)), damit deine Dateien dauerhaft gespeichert und gesichert bleiben.
   - **Einen vorübergehenden öffentlichen Vorschaulink**, damit du die Seite sofort öffnen und teilen kannst.
   - **Eine Datenbank** *(optional)*: Erstelle zuerst eine [Sandbox-Datenbank](002-Eine-Sandbox-Datenbank-nutzen.md?context=tutorial&mode=preview), falls deine Website Einträge von Besuchern speichern soll.

> Erstelle eine aufgeräumte persönliche Rezeptseite für Sunny Kitchen mit einem Willkommensbanner, drei Lieblingsrezeptkarten und einem Bereich für kurze Tipps. Speichere sie in meinem Worktree `practice` und gib mir einen vorübergehenden öffentlichen Vorschaulink.

Sobald der Assistent fertig ist, erscheinen die Website-Dateien in deinem Worktree.

![Dateibrowser mit den Website-Dateien in deinem Worktree](images/website-index-html-file.webp)

2. Der Cloud-Assistent schickt dir einen Vorschaulink. Öffne ihn in deinem normalen Browser, um die Seite zu prüfen oder für schnelles Feedback zu teilen, und bitte um Anpassungen an Text, Farben oder Layout, bis alles passt.

## Eine private Website unter deiner Startseite hosten

Wenn du eine Website als **Unterroute** unter der Startseite deiner Sandbox hostest (zum Beispiel `/recipes/` unterhalb der URL deiner Startseite), erhältst du eine dauerhafte private Adresse ohne Domainkauf:

**Stabile URL:** Der Link bleibt dauerhaft gleich, anders als eine vorübergehende Quick-Tunnel-URL.

**Keine Domain und keine Cloudflare-Einrichtung:** Du musst weder einen Domainnamen kaufen noch Cloudflare konfigurieren.

**Zugriff nur nach Anmeldung:** Der Zugriff ist automatisch auf dein angemeldetes Sandbox-Konto beschränkt, sodass die Seite privat bleibt und von außen nicht geöffnet werden kann.

Sende diesen Prompt auf deiner Startseite:

> Binde meine Rezeptseite unter dem Pfad `/recipes/` in meine Sandbox-Startseite ein und schicke mir den Link.

Öffne den `/recipes/`-Link, den dir der Assistent schickt, in deinem normalen Browser, um deine private Website anzusehen.

## Layouts im gemeinsamen Browser debuggen (optional)

Während dein Assistent eine Seite erstellt oder anpasst, startet er sie oft auf einem internen Port (zum Beispiel Port `8080` im Screenshot) im [gemeinsamen Browser](../003-Gemeinsamer-Webbrowser/001-Gemeinsam-in-einem-Browser-Tab-arbeiten.md?context=tutorial&mode=preview), vor allem um Layouts zu prüfen und Fehler zu suchen. Normalerweise brauchst du diese Ansicht nicht, kannst aber jederzeit über **Browser** auf deiner Startseite hineinschauen, wenn du den Fortschritt verfolgen möchtest.

![Symbolleiste des Agent-Browsers (Agent Browser) mit hervorgehobener lokaler Vorschauadresse](images/agent-browser-local-address.webp)

Wenn dir ein vorübergehender Vorschaulink oder eine private Unterroute unter der Startseite ausreicht, kannst du direkt zu [KI-Modelle verbinden](../007-KI-Modelle-verbinden/001-Modell-mit-API-Schlüssel-verbinden.md?context=tutorial&mode=preview) springen. Möchtest du dauerhaft unter deinem eigenen Domainnamen veröffentlichen, mache mit der nächsten Lektion weiter.
