# Sandbox und Startseite aktualisieren

Eine Sandbox bleibt auf der Version, mit der sie erstellt wurde, und ein Neustart aktualisiert sie nicht. Um die neueste Version zu erhalten, wechsle zu einer neuen Sandbox. Fehlt dort danach noch eine neue Funktion, können deine Assistenten dir helfen, sie hinzuzufügen.

## Prüfen, welche Updates dir fehlen

Ein blaues Symbol ⓘ erscheint in der Zeile deiner Sandbox auf der Seite **Sandbox** nur dann, wenn wir wichtige Updates haben, die deine bestehende Nutzung betreffen können. Klicke darauf, um **Upgrade-Info** (Upgrade Info) zu öffnen. Wenn keines der aufgeführten Updates für dich relevant ist, kannst du deine aktuelle Sandbox einfach weiterverwenden.

![Sandbox-Zeile mit hervorgehobenem blauem Symbol für Upgrade-Info](images/upgrade-info-icon.webp)

![Dialog „Upgrade-Info“ (Upgrade Info) mit der Liste aktueller Updates](images/upgrade-info-dialog.webp)

## Zu einer neuen Sandbox wechseln

1. [Sichere und lösche](001-Sandbox-sichern.md?context=tutorial&mode=preview) deine aktuelle Sandbox mit aktiviertem **Sicherung behalten** (Keep backup).
2. [Erstelle eine neue Sandbox aus dieser Sicherung](002-Dateien-und-Assistenten-wiederherstellen.md?context=tutorial&mode=preview) und verbinde anschließend deine KI-Modelle und Messaging-Apps neu.

## Deine Assistenten fragen, was sich zu aktualisieren lohnt

Du musst das nicht bei jedem Erstellen einer neuen Sandbox tun. Mache es nur, wenn eine erwartete Funktion zu fehlen scheint oder wenn unter **Upgrade-Info** ein Update aufgeführt war, das sich darauf auswirkt, wie du deine Sandbox nutzt.

Nach dem Umzug arbeiten deine Assistenten wie gewohnt weiter, doch einige neue Tools und Funktionen bleiben ausgeschaltet, bis du danach fragst. Das ist Absicht. Jeder Assistent speichert seine Einstellungen in einer Datei namens `config.yaml`, die auch Änderungen enthält, die du und dein Assistent vorgenommen habt – etwa ein aktiviertes Plugin. Würde man sie durch eine neuere Datei ersetzen, gingen diese Änderungen verloren; deshalb tun wir das nie. Stattdessen legen wir die neuesten Standardeinstellungen daneben als `config.bundled.yaml` ab, und du entscheidest, wann etwas Neues hinzukommt.

1. Öffne deine [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) und bitte einen deiner Assistenten um Rat:

> Vergleiche deine Hermes-Datei `config.yaml` mit `config.bundled.yaml` im selben Ordner. Sage mir kurz, was sich im neuesten Paket geändert hat und was sich zu aktualisieren lohnt. Empfiehlst du mir ein Update? Ändere noch nichts.

2. Wenn dir nichts auf der Liste nützlich erscheint, höre hier auf. Andernfalls bitte den Assistenten, das Vorgeschlagene hinzuzufügen, oder nenne nur die gewünschten Punkte:

> Füge das hinzu, was du vorgeschlagen hast. Speichere zuerst eine Kopie von `config.yaml`, behalte meine eigenen Änderungen bei und fasse die Modell-, Anbieter- oder Zeitzoneneinstellungen nicht an. Mache dasselbe für jeden anderen Assistenten in dieser Sandbox. Sage mir dann, was du geändert hast, und frage mich, bevor du die Sandbox neu startest.

![Assistent listet auf, was er geändert und beibehalten hat, und fragt vor dem Neustart nach](images/settings-updated-reply.webp)

3. Sage dem Assistenten, er soll die Sandbox neu starten. Dadurch werden alle Assistenten und laufenden Dienste kurz angehalten. Deine Nachricht zeigt möglicherweise ❌, weil der Neustart die Antwort abbricht; das ist normal. Warte etwa eine Minute und probiere dann deine neue Funktion aus.

## Eine angepasste Startseite aktualisieren

Du kannst diesen Abschnitt überspringen, wenn du deine Startseite nie geändert hast, denn eine neue Sandbox bringt automatisch die neueste Version mit.

Wenn du [deine Startseite anpasst](../006-Webseiten-und-Websites-erstellen/001-Deine-Chat-Seite-anpassen.md?context=tutorial&mode=preview), bearbeitet dein Assistent eine Kopie, die dir gehört. Nach dem Wechsel zu einer neuen Sandbox siehst du weiterhin deine Kopie und nicht das neueste Original. Auch das ist Absicht. Ein Ersetzen deiner Kopie würde dein Design und deine hinzugefügten Bereiche löschen, daher tun wir das nie. Stattdessen legen wir das neueste Original unter `/home/agent/home-ui-default/` ab. Deine Version hält damit möglicherweise nicht Schritt, aber wann immer du neue Funktionen aus unserer offiziellen Startseite übernehmen möchtest, frage einfach deinen Assistenten:

> Vergleiche meine Startseite mit dem neuesten Original unter `/home/agent/home-ui-default/`. Sage mir, welche neuen Funktionen sich hinzuzufügen lohnen, und füge dann die hinzu, die ich auswähle. Behalte mein Design und die von mir hinzugefügten Bereiche bei.

Wenn du deine Version lieber verwerfen und zur offiziellen Startseite zurückkehren möchtest, sende stattdessen dies. Danach zeigt jede neue Sandbox die neueste offizielle Version:

> Stelle meine Startseite wieder auf die offizielle Version unter `/home/agent/home-ui-default/` um. Lösche meine angepasste Kopie nicht, falls ich sie wieder verwenden möchte.
