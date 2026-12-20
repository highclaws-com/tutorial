# Photon für iMessage verbinden

Du brauchst eine für iMessage aktivierte Telefonnummer und ein Photon-Spectrum-Projekt. Photon stellt die iMessage-Rufnummer bereit, über die dein Assistent antwortet.

## Die beiden Nummern und Projekt-Zugangsdaten finden

1. Öffne [Photon](https://app.photon.codes/). Erstelle oder wähle ein Projekt mit aktiviertem **Spectrum**.
2. Registriere deine eigene iMessage-Nummer als Spectrum-Benutzer. Notiere die Nummer, die Photon diesem Benutzer zuweist: Dein Smartphone sendet die Nachricht, und die zugewiesene Nummer empfängt sie.
3. Suche die **Spectrum-Projekt-ID** (meist `sp-…`) und das zugehörige **Projekt-Secret**. Die Projekt-ID aus dem Dashboard ist ein anderer Wert. Siehst du nur die Dashboard-ID, bitte die Projektleitung um die Spectrum-Zugangsdaten und deine zugewiesene Nummer.

## Verbinden und testen

Öffne **Verbinden → Messenger-Konnektoren → Verbinden → Photon (iMessage)** (Connect → Messaging Apps → Connect → Photon (iMessage)). Trage die Spectrum-ID unter **Projekt-ID** (Project ID) und das Secret unter **Projekt-Secret** (Project Secret) ein.

Deaktiviere unter **Erweiterte Optionen** (Advanced options) die Option **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot). Gib unter **Zugelassene Benutzer** (Allowed Users) deine eigene registrierte Rufnummer mit `+` und Landesvorwahl ein, etwa `+12025550123`, ohne Leerzeichen, Klammern oder Bindestriche. Lasse **Startkanal** (Home Channel) für den ersten Test leer.

![Photon-Formular mit „Projekt-ID“ (Project ID), „Projekt-Secret“ (Project Secret) und der internationalen Rufnummer des Absenders unter „Zugelassene Benutzer“ (Allowed Users)](images/photon-spectrum-and-sender-number.webp)

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview). Starte in der App **Nachrichten** (Messages) eine neue iMessage an die zugewiesene Nummer und sende: „Kannst du hier antworten?“ Kommt keine Antwort, prüfe, ob iMessage über die registrierte Telefonnummer statt über eine E-Mail-Adresse sendet und ob die Nummer genau mit **Zugelassene Benutzer** übereinstimmt.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
