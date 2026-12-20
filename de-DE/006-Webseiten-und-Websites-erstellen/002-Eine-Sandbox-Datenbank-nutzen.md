# Eine Sandbox-Datenbank nutzen

Wenn ein Widget auf deiner Startseite oder eine Website strukturierte Daten speichern soll (zum Beispiel eine Leseliste, ein Gästebuch oder eine Bestandsübersicht), erstelle eine eigene PostgreSQL-Datenbank in deiner Sandbox.

## Eine Datenbank erstellen

Öffne **Sandbox → ⋮ → Datenraum → Datenbank erstellen** (Data Space → Create Database), gib einen Namen wie `reading-list` ein und bestätige. Wähle von Anfang an einen klaren Namen, denn Datenbanken lassen sich später nicht mehr umbenennen.

![Untermenü „Datenraum“ (Data Space) mit hervorgehobenem Eintrag „Datenbank erstellen“ (Create Database)](images/data-space-create-database.webp)

## Den Verbindungs-Prompt an deinen Assistenten weitergeben

1. Klappe deine Sandbox-Zeile auf und klicke neben `reading-list` auf **Datenbank** (Database), um **Datenbankdetails** (Database Details) zu öffnen (oder öffne **Datenbank → ⋮ → Prompt**).
2. Wähle die gewünschte Sprache für den Prompt und klicke auf **Kopieren** (Copy). Da der kopierte Text aktive Datenbank-Zugangsdaten enthält, füge ihn nur bei einem Assistenten innerhalb dieser Sandbox ein.

![Datenbankdetails (Database Details) für reading-list mit maskiertem Passwort und hervorgehobener Schaltfläche „Kopieren“ (Copy)](images/reading-list-database-copy.webp)

3. Schreibe auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) eine kurze Anfrage und füge den kopierten Datenbank-Prompt direkt darunter ein:

> Erstelle auf meiner Startseite eine einfache Leselisten-Übersicht, die ihre Daten in dieser Datenbank speichert, und fülle sie mit zwei Beispielbüchern:
>
> `<kopierten Datenbank-Prompt hier einfügen>`

*(Das Passwort im Screenshot unten ist maskiert; dein eingefügter Prompt enthält das echte Passwort.)*

![Eingabefeld der Startseite mit der Leselisten-Anfrage und hervorgehobenem, maskiertem Datenbank-Prompt](images/reading-list-composer-prompt.webp)

## Tabellen prüfen und Datenbank verwalten

Wenn der Assistent fertig ist, klicke in **Sandbox** auf **Aktualisieren** (Refresh). Die Datenbankzeile zeigt nun die Anzahl der Tabellen und die Tabellennamen an – etwa **1 Tabellen** (1 Tables) und **books**. Füge auf deiner Startseite ein neues Buch hinzu und aktualisiere die Seite, um sicherzugehen, dass die Einträge erhalten bleiben.

![Datenbankzeile für reading-list mit „1 Tabellen“ (1 Tables) und hervorgehobenem Tabellennamen books](images/reading-list-books-table.webp)

Öffne jederzeit das ⋮-Menü der Datenbankzeile, um den **Prompt** erneut zu kopieren, mit **Datenbanken sichern** einen Schnappschuss zu erstellen oder eine Testdatenbank über **Datenbank löschen** zu entfernen.
