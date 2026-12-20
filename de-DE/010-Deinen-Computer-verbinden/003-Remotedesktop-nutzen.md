# Remotedesktop nutzen

Sobald sich dein Assistent über [„Sicher verbinden“](002-Sicher-verbinden-nutzen.md?context=tutorial&mode=preview) per SSH auf deinem Computer anmelden kann, können du und dein Assistent über das optionale **Remotedesktop**-Gateway (Remote Desktop) deiner Sandbox auch den Desktop dieses Computers anzeigen und steuern.

## Remotedesktop einschalten und deinen Computer koppeln

1. Öffne **Sandbox → ⋮ → Computer verbinden → Remotedesktop** (Connect Computer → Remote Desktop) und schalte **Sandbox-Proxy für Remotedesktop erlauben** (Allow sandbox to proxy remote desktop) ein.

![Dialog „Remotedesktop“ (Remote Desktop) mit hervorgehobenem Proxy-Schalter](images/remote-desktop.webp)

2. Warte einige Sekunden, bis **Systemsteuerung** (Control Panel) aktiv wird, klicke dann auf den Kopieren-Button neben dem Einrichtungs-Prompt, füge diesen Prompt auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) ein und sende ihn an deinen Assistenten.

![Kopieren-Button neben dem Einrichtungs-Prompt für Remotedesktop](images/remote-desktop-controls.webp)

3. Bitte deinen Assistenten, die Bildschirmfreigabe oder Remotedesktop-Verbindung auf deinem Computer einzurichten. Dein Assistent kennt die nötigen Schritte für dein Betriebssystem und fragt dich möglicherweise nach dem Benutzernamen oder Passwort deines Computers, bevor er fortfährt.
4. Klicke im Dialog **Remotedesktop** auf **Systemsteuerung** (Control Panel) und wähle die von deinem Assistenten erstellte Verbindung aus, um zu prüfen, ob du den Bildschirm deines Computers im Browser sehen und bedienen kannst.

![Remotedesktop-Seite mit den Verbindungen unter „Letzte Verbindungen“ (Recent Connections) und „Alle Verbindungen“ (All Connections)](images/remote-desktop-connections.webp)

## Remotedesktop nach Abschluss ausschalten

Da Remotedesktop deinen Live-Bildschirm überträgt und im laufenden Betrieb zusätzlichen Sandbox-Arbeitsspeicher belegt, schließe den Desktop-Tab, vergewissere dich, dass dein Assistent seine Aufgabe abgeschlossen hat, und schalte **Sandbox-Proxy für Remotedesktop erlauben** wieder aus, sobald du fertig bist. Deine gespeicherten Verbindungskonfigurationen bleiben für das nächste Mal erhalten.
