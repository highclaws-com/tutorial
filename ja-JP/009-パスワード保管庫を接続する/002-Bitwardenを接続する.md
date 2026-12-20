# Bitwarden を接続する

Bitwarden の保管庫を接続すると、アシスタントが共有ブラウザ上でウェブサイトのサインイン情報を入力できるようになります。アシスタントに必要なログイン情報だけを収めた専用の保管庫またはアカウントを使用してください。

## Bitwarden の API キーをコピーする

Bitwarden のウェブ保管庫にサインインし、**設定 → セキュリティ → キー → API キーを表示**（Settings → Security → Keys → View API Key）を開いてマスターパスワードを入力し、個人の API 認証情報を確認します。

## Bitwarden 接続を保存する

**接続 → パスワード保管庫 → 接続**（Connect → Password Vaults → Connect）を開き、**Bitwarden** を選択します。

| 項目 | 入力内容 |
|---|---|
| **Client ID** | `user.` で始まる個人の API Client ID。 |
| **Client Secret** | 対応する個人の API Client Secret。 |
| **マスターパスワード**（Master Password） | この保管庫のロックを解除するマスターパスワード（目のアイコンをクリックすると、貼り付けた内容を確認できます）。 |
| **サーバー URL**（Server URL）、**詳細オプション**（Advanced options）内 | 米国版 Bitwarden クラウドを使う場合は既定値のままにします。EU 版 Bitwarden またはセルフホストの HTTPS 保管庫を使う場合は、その URL を入力します。 |

![サンプル値が入力された Bitwarden フォームと、強調表示された「接続」（Connect）ボタン](images/bitwarden-filled.webp)

**接続**（Connect）をクリックして保管庫を保存したら、[アシスタントに保管庫へのアクセスを許可](001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)し、ウェブサイト URL が保存されているログイン項目でテストします。後日 Bitwarden のセッションが期限切れになった場合は、**サンドボックス → ⋮ → 保管庫を許可**をもう一度開いて**許可**をクリックし、セッションを更新してください。

パスワード保管庫の接続が完了したら、[コンピューターを接続する](../010-コンピューターを接続する/001-コンピューターとファイルを同期する.md?context=tutorial&mode=preview)へ進みましょう。
