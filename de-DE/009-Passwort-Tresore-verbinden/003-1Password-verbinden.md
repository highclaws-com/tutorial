# 1Password verbinden

Verbinde ein **Dienstkonto** (Service Account) von 1Password, das auf einen eigenen geteilten Tresor beschränkt ist, damit dein Assistent nur auf die in diesem Tresor abgelegten Website-Zugangsdaten zugreifen kann.

## Ein 1Password-Dienstkonto erstellen

Melde dich bei [1Password.com](https://my.1password.com/) an, erstelle ein **Dienstkonto** (Service Account) für deinen Assistenten, erteile ihm Lesezugriff ausschließlich auf den Tresor mit den Zugangsdaten, die du teilen möchtest, und kopiere den `ops_...`-Dienstkonto-Token, sobald er angezeigt wird.

## Die 1Password-Verbindung speichern

Öffne **Verbinden → Passwort-Tresore → Verbinden** (Connect → Password Vaults → Connect), wähle **1Password**, füge den `ops_...`-Token unter **Dienstkonto-Token** (Service Account Token) ein und klicke auf **Verbinden** (Connect).

![1Password-Formular mit Beispiel-Token und hervorgehobenem Button „Verbinden“ (Connect)](images/1password-filled.webp)

Dein gespeicherter Tresor (1) erscheint unter **Passwort-Tresore**, wobei nur Anfang und Ende seines Tokens angezeigt werden.

![Gespeicherter 1Password-Eintrag (1), hervorgehoben unter „Passwort-Tresore“ (Password Vaults)](images/1password-saved.webp)

## Zugriff gewähren und testen

[Gib deinem Assistenten den gespeicherten Tresor frei](001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview) unter **Sandbox → ⋮ → Tresorzugriff gewähren** (Grant Vault Access) und bitte deinen Assistenten, sich auf einer in diesem Tresor gespeicherten Website anzumelden. Falls ein Eintrag nicht gefunden wird, prüfe, ob das Dienstkonto Lesezugriff auf diesen Tresor hat und ob der Login-Eintrag eine **Website-URL** enthält. Wenn du eine 1Password-Verbindung später löschst, widerrufe den Dienstkonto-Token auch in 1Password, falls du ihn endgültig deaktivieren möchtest.

Nächstes Kapitel: [Deinen Computer verbinden](../010-Deinen-Computer-verbinden/001-Dateien-mit-deinem-Computer-synchronisieren.md?context=tutorial&mode=preview).
