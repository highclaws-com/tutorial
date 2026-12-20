# Bitwarden verbinden

Verbinde einen Bitwarden-Tresor, damit dein Assistent Anmeldedaten auf Websites im gemeinsamen Browser automatisch eintragen kann. Verwende einen eigenen Tresor oder ein separates Konto mit nur den Zugangsdaten, die dein Assistent benötigt.

## Deinen Bitwarden-API-Schlüssel kopieren

Melde dich in deinem Bitwarden-Web-Tresor an, öffne **Einstellungen → Sicherheit → Schlüssel → API-Schlüssel anzeigen** (Settings → Security → Keys → View API Key) und gib dein Master-Passwort ein, um deine persönlichen API-Zugangsdaten anzuzeigen.

## Die Bitwarden-Verbindung speichern

Öffne **Verbinden → Passwort-Tresore → Verbinden** (Connect → Password Vaults → Connect) und wähle **Bitwarden**:

| Feld | Was du eingibst |
|---|---|
| **Client ID** | Persönliche API-Client-ID, die mit `user.` beginnt. |
| **Client Secret** | Zugehöriges persönliches API-Client-Secret. |
| **Master-Passwort** (Master Password) | Master-Passwort zum Entsperren dieses Tresors (klicke auf das Augensymbol, um den eingefügten Wert zu prüfen). |
| **Server-URL** (Server URL), unter **Erweiterte Optionen** (Advanced options) | Für die US-Cloud von Bitwarden den Standardwert beibehalten oder deine EU-Bitwarden- bzw. selbst gehostete HTTPS-Tresor-URL eingeben. |

![Bitwarden-Formular mit Beispielwerten und hervorgehobenem Button „Verbinden“ (Connect)](images/bitwarden-filled.webp)

Klicke auf **Verbinden** (Connect), um den Tresor zu speichern, [gib deinem Assistenten anschließend den Tresorzugriff frei](001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview) und teste einen Login-Eintrag mit gespeicherter Website-URL. Falls eine Bitwarden-Sitzung später abläuft, öffne erneut **Sandbox → ⋮ → Tresorzugriff gewähren** und klicke auf **Gewähren**, um sie zu erneuern.

Fertig mit dem Verbinden eines Passwort-Tresors? Weiter mit [Deinen Computer verbinden](../010-Deinen-Computer-verbinden/001-Dateien-mit-deinem-Computer-synchronisieren.md?context=tutorial&mode=preview).
