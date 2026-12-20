# Browser-Datenverkehr über deinen Computer leiten

Manche Websites blockieren IP-Adressen aus Cloud-Rechenzentren oder zeigen regionsspezifische Seiten an. **Ausgangsproxy** (Egress Proxy) leitet den [gemeinsamen Browser](../003-Gemeinsamer-Webbrowser/001-Gemeinsam-in-einem-Browser-Tab-arbeiten.md?context=tutorial&mode=preview) deiner Sandbox über einen verschlüsselten WireGuard-Tunnel durch die Internetverbindung deines eigenen Computers.

Wähle eine der beiden folgenden Einrichtungsmethoden: Bitte deinen Assistenten darum oder richte den Proxy selbst ein.

## Deinen Assistenten den Ausgangsproxy einrichten lassen

[Verbinde zuerst deinen Computer über „Sicher verbinden“](002-Sicher-verbinden-nutzen.md?context=tutorial&mode=preview) und prüfe, ob sich dein Assistent dort anmelden kann. Sende dann auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) diesen Prompt:

> Richte den Ausgangsproxy ein, damit der gemeinsame Browser die Internetverbindung meines verbundenen Computers nutzt. Sag mir Bescheid, wenn du etwas von mir brauchst, und prüfe anschließend, ob Websites die IP-Adresse meines Computers sehen.

Dein Assistent startet den Proxy auf deinem Computer und stellt den gemeinsamen Browser darauf um. Möglicherweise fragt er zuerst, ob auf dem Computer ein eigener KI-Agent läuft, oder nach einer Verbindungsangabe aus der Konsole. Während der Umstellung wird der gemeinsame Browser neu gestartet – schließe also vorher alle offenen Aufgaben dort ab.

Lasse deinen Computer eingeschaltet und online, solange du den Ausgangsproxy nutzt, da der gemeinsame Browser sonst keine Seiten laden kann. Wenn du fertig bist, öffne **Browser → ⋮ → Ausgangsproxy** (Egress Proxy) und schalte **Ausgangsproxy-Schalter** (Egress Switch) aus. Beende anschließend den Proxy auf deinem Computer: Bitte deinen Assistenten, ihn zu stoppen, oder beende `hc proxy` selbst, wenn du es im Terminal gestartet hast.

## Den Ausgangsproxy selbst einrichten

1. Installiere das Befehlszeilentool `hc` von den [HighClaws-CLI-Releases](https://github.com/highclaws-com/cli/releases/latest) auf dem Computer, dessen Netzwerkverbindung du teilen möchtest.
2. Klappe unter **Sandbox** deine Sandbox-Zeile auf und öffne **Browser → ⋮ → Ausgangsproxy** (Egress Proxy).

![Menü der Browser-Zeile mit hervorgehobenem Eintrag „Ausgangsproxy“ (Egress Proxy)](images/browser-menu.webp)

3. Führe in einem Terminal auf deinem Computer `hc proxy` aus. Kopiere bei entsprechender Aufforderung **Server-WireGuard-Endpunkt** (Server WireGuard Endpoint) und **Öffentlicher WireGuard-Serverschlüssel** (Server WireGuard Public Key) aus dem Konsolendialog und füge sie im Terminal ein. Falls zusätzlich nach **Vorab vereinbarter WireGuard-Schlüssel** (WireGuard Preshared Key) gefragt wird, drücke die Eingabetaste, um diesen optionalen Schlüssel zu überspringen.
4. `hc proxy` gibt einen **Client WireGuard Public Key** aus. Füge diesen Schlüssel im Dialog unter **Öffentlicher WireGuard-Schlüssel des Clients** (Client WireGuard Public Key) ein, schalte **Ausgangsproxy-Schalter** (Egress Switch) ein und warte, bis die Statusanzeige **Verbunden** (Connected) zeigt. **Erweiterte Optionen** (Advanced options) kannst du zugeklappt lassen – dort befindet sich nur der optionale vorab vereinbarte Schlüssel.

![Dialog „Ausgangsproxy“ (Egress Proxy) mit hervorgehobenem „Ausgangsproxy-Schalter“ (Egress Switch) über dem zugeklappten Bereich „Erweiterte Optionen“ (Advanced options)](images/egress-proxy.webp)

Öffne einen Tab im gemeinsamen Browser und rufe eine Seite zur IP-Prüfung auf, um zu bestätigen, dass der Datenverkehr nun über das Netzwerk deines Computers läuft. Wenn du fertig bist, schalte **Ausgangsproxy-Schalter** aus und beende `hc proxy` in deinem Terminal.

## Weitere Aktionen im Browser-Zeilenmenü

Das ⋮-Menü derselben **Browser**-Zeile bietet außerdem:

- **Rohstream** (Raw Stream): Öffnet das Live-Videobild des Browsers direkt ohne die umgebende Viewer-Oberfläche.
- **Alle Tabs schließen** (Close All Tabs): Schließt nach einer Bestätigung alle geöffneten Tabs im gemeinsamen Browser (prüfe zuerst, dass dein Assistent nicht gerade mitten in einer Aufgabe steckt).

Nächstes Kapitel: [Sandbox und Konto verwalten](../011-Sandbox-und-Konto-verwalten/001-Sandbox-neu-starten-und-prüfen.md?context=tutorial&mode=preview).
