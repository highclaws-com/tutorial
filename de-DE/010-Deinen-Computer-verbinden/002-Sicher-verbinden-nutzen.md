# „Sicher verbinden“ nutzen

Mit **Sicher verbinden** (Safe Connect) erhält dein Cloud-Assistent eine verschlüsselte Verbindung zu deinem lokalen Computer. Das kann eine lokale KI ersetzen und hält deinen Aufgabenkontext zentral an einem Ort in der Cloud, statt ihn über mehrere Geräte synchronisieren zu müssen. Die Verbindung ist privat und anonym.

## Deinen Computer in der Konsole hinzufügen

1. Öffne unter **Sandbox** den Menüpfad **Sandbox → ⋮ → Computer verbinden → Sicher verbinden** (Connect Computer → Safe Connect).

![Untermenü „Computer verbinden“ (Connect Computer) mit hervorgehobenem Eintrag „Sicher verbinden“ (Safe Connect)](images/connect-computer-safe-connect-menu.webp)

2. Gib eine Gerätebezeichnung ein (1–32 Kleinbuchstaben, Ziffern oder Bindestriche, z. B. `my-laptop`) und klicke auf **Hinzufügen** (Add). Lege für jeden Computer, den du verbindest, einen eigenen Eintrag an. (Wenn du vorher keinen Eintrag anlegst, kann die Desktop-App `hc-gui` auch automatisch einen Standardeintrag aus dem Hostnamen deines Computers erstellen.)

![Button „Hinzufügen“ (Add) neben dem Eingabefeld für den Gerätenamen](images/safe-connect.webp)

## In der Desktop-App anmelden

1. Lade den [HighClaws-Desktop-Client](https://github.com/highclaws-com/cli/releases/latest) für dein Betriebssystem herunter und öffne `hc-gui` auf diesem Computer.
2. Klicke auf **Browser öffnen** (Open Browser), melde dich in deinem HighClaws-Konto an, klicke auf der Webseite auf **Code kopieren** (Copy code), füge ihn in **Anmeldecode** (Login code) ein und klicke auf **Anmelden** (Login).

![Desktop-Client mit hervorgehobenem Button „Browser öffnen“ (Open Browser) und Eingabefeld „Anmeldecode“ (Login code)](images/hc-gui-login.webp)

Über die Sprachauswahl unten im Anmeldefenster kannst du `hc-gui` jederzeit in eine andere Sprache umstellen.

## Tunnel verbinden und prüfen

1. Suche deine Sandbox und dein Gerät in `hc-gui` und klicke auf **Verbinden** (Connect). Falls du viele Geräte hast, blättere mit **Zurück** (Previous) und **Weiter** (Next), oder klicke auf **Erneut versuchen** (Retry), nachdem deine Netzwerkverbindung wiederhergestellt wurde.

![Gerätezeile im Desktop-Client mit hervorgehobenem Button „Verbinden“ (Connect)](images/hc-gui-connect.webp)

2. Sobald **Verbinde…** (Connecting…) zu **Trennen** (Disconnect, 1) wechselt, steht der Tunnel. Lasse `hc-gui` geöffnet (im Fenster oder im Infobereich), solange der Tunnel aktiv bleiben soll; **Abmelden** (Log out, 2) meldet dich von `hc-gui` ab.

![Verbundener Desktop-Client mit hervorgehobenen Elementen „Trennen“ (Disconnect, 1) und „Abmelden“ (Log out, 2)](images/hc-gui-disconnect-and-log-out.webp)

3. Prüfe im Dialog **Sicher verbinden** der Konsole, dass neben demselben Gerät ein grüner Statuspunkt angezeigt wird.

![Dialog „Sicher verbinden“ (Safe Connect) mit dem hervorgehobenen verbundenen Gerät und dessen grünem Statuspunkt](images/safe-connect-device-connected.webp)

`hc-gui` ist nur ein schlanker Connector: Die App hält den Tunnel im Fenster oder im Infobereich offen. Der grüne Punkt zeigt an, dass der Tunnel steht. Er bedeutet noch nicht, dass sich dein Assistent bereits auf deinem Computer anmelden kann – das richtest du als Nächstes ein.

## Deinem Assistenten die Anmeldung per SSH erlauben

Dein Assistent meldet sich über **SSH** auf deinem Computer an – ein Standardverfahren zur Fernsteuerung eines Computers. SSH muss auf dem Computer selbst aktiviert sein. Am einfachsten bittest du deinen Cloud-Assistenten um Hilfe.

Sende auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview):

> Mein Computer ist über „Sicher verbinden“ verbunden. Hilf mir, SSH darauf einzuschalten, und prüfe anschließend, ob du dich anmelden kannst. Falls mein SSH noch nicht eingerichtet ist, erkläre mir bitte, wie ich es lokal einrichte.

Dein Assistent fragt eventuell nach dem Benutzernamen und dem Passwort des Kontos, das er verwenden soll. Solange SSH nicht aktiviert ist, kann er dich nur anleiten. Wenn auf diesem Computer bereits ein lokaler KI-Agent läuft, sag es deinem Cloud-Assistenten – er kann dir einen Prompt geben, den du dort einfügst.

**Technische Einrichtung**: Aktiviere unter macOS **Entfernte Anmeldung** unter **Systemeinstellungen → Allgemein → Teilen**. Führe unter Debian oder Ubuntu `sudo apt install openssh-server` aus. Folge unter Windows der [Anleitung für den Windows-SSH-Server](https://github.com/highclaws-com/cli#windows-ssh-server). Wenn du lieber die CLI nutzt, trenne `hc-gui`, kopiere den Endpunkt aus **Sicher verbinden**, führe `hc safe-expose` aus und füge den Endpunkt auf Aufforderung ein. Lasse das Terminal während der Verbindung geöffnet.

Frage anschließend deinen Cloud-Assistenten:

> Prüfe, ob du dich per SSH auf meinem Computer anmelden kannst.

## Deinen Bildschirm mit Remotedesktop sehen (optional)

Sobald sich dein Assistent anmelden kann, fahre mit [Remotedesktop nutzen](003-Remotedesktop-nutzen.md?context=tutorial&mode=preview) fort, um deinen Desktop im Browser anzuzeigen und zu steuern.

## Die Verbindung verwalten

| Steuerelement | Funktion |
|---|---|
| **Trennen** (Disconnect) in `hc-gui` | Schließt den Tunnel. Klicke auf **Verbinden** (Connect), um ihn erneut zu öffnen. |
| **Abmelden** (Log out) in `hc-gui` | Meldet dich aus der App ab. Ein offener Tunnel wird dadurch nicht geschlossen – klicke daher zuerst auf **Trennen**. |
| **Beenden** (Quit) im Rechtsklick-Menü des **HighClaws**-Symbols im Infobereich | Schließt den Tunnel und beendet `hc-gui`. |
| **Schlüssel erneuern** (Rotate Key, ↻) in **Sicher verbinden** | Schließt den Tunnel und macht den alten Schlüssel ungültig. Um dich über die Befehlszeile erneut zu verbinden, klicke wieder auf **Kopieren** (Copy), führe `hc safe-expose --reset` aus und füge den neuen Wert ein. |
| Papierkorb-Symbol in **Sicher verbinden** | Schließt den Tunnel und entfernt das Gerät. |
