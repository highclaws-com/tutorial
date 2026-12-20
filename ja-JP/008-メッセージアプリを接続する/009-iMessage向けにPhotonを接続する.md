# iMessage 向けに Photon を接続する

iMessage が有効な電話番号と、Photon の Spectrum プロジェクトが必要です。Photon は、アシスタントがメッセージを受信して返信するための iMessage 回線を提供します。

## 2 つの番号とプロジェクト認証情報を確認する

1. [Photon](https://app.photon.codes/) を開き、**Spectrum** が有効なプロジェクトを作成または選択します。
2. 自分の iMessage 電話番号を Spectrum ユーザーとして登録し、そのユーザーに Photon から割り当てられた回線番号を控えます。あなたのスマートフォンからメッセージを送信し、割り当てられた回線がそれを受信します。
3. **Spectrum プロジェクト ID**（通常は `sp-…`）と**プロジェクトシークレット**を確認します。ダッシュボードに表示されるプロジェクト ID は別の値です。ダッシュボード ID しか見えない場合は、プロジェクト所有者に Spectrum の認証情報と割り当て回線を確認してください。

## 接続してテストする

**接続 → IM コネクター → 接続 → Photon (iMessage)**（Connect → Messaging Apps → Connect → Photon (iMessage)）を開き、**プロジェクトID**（Project ID）に Spectrum の ID、**プロジェクトシークレット**（Project Secret）にそのシークレットを入力します。

**詳細オプション**（Advanced options）を展開して**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、**許可ユーザー**（Allowed Users）に自分の登録電話番号を `+` と国番号付きで入力します（例：`+12025550123`）。スペース、括弧、ハイフンは入れないでください。初回テストでは**ホームチャンネル**（Home Channel）は空欄のままで構いません。

![プロジェクトID（Project ID）、プロジェクトシークレット（Project Secret）、および許可ユーザー（Allowed Users）に送信者の国際電話番号が入力された Photon フォーム](images/photon-spectrum-and-sender-number.webp)

**接続**（Connect）をクリックし、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ます。**メッセージ**（Messages）アプリで割り当て回線宛てに新しい iMessage を作成し、「ここで返信できますか？」と送ってみてください。返信がない場合は、iMessage の送信元がメールアドレスではなく登録した電話番号になっていること、およびその番号が**許可ユーザー**と一致していることを確認してください。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
