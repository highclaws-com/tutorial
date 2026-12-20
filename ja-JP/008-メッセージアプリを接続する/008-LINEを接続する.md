# LINE を接続する

LINE は受信メッセージを Webhook と呼ばれる公開 HTTPS アドレスへ送信します。まずアカウントを設定し、そのあと稼働中のサンドボックスからこのアドレスを取得します。

## Messaging API チャネルを作成する

1. [LINE のアカウント設定ガイド](https://developers.line.biz/en/docs/messaging-api/getting-started/)に沿って LINE 公式アカウントを作成するか、[LINE Official Account Manager](https://manager.line.biz/) で管理しているアカウントを選択します。
2. **設定 → Messaging API**（Settings → Messaging API）で Messaging API を有効にします。チャネルを所有するプロバイダーは後から変更できないため、慎重に選んでください。
3. 同じアカウントで [LINE Developers Console](https://developers.line.biz/console/) にログインし、そのプロバイダーを選んで新しく作成された Messaging API チャネルを開きます。
4. **チャネル基本設定**（Basic settings）で**チャネルシークレット**（Channel secret）と**あなたのユーザーID**（Your user ID）をコピーします。**Messaging API 設定 → チャネルアクセストークン（長期）**（Messaging API → Channel access token (long-lived)）で**発行**（Issue）をクリックし、トークンをコピーします。

## 認証情報を保存する

**接続 → IM コネクター → 接続 → LINE**（Connect → Messaging Apps → Connect → LINE）を開きます。**チャンネルアクセストークン**（Channel Access Token）にトークン、**Channel Secret** にシークレットを貼り付けます。**詳細オプション**（Advanced options）で**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、自分の `U…` ユーザー ID を**許可ユーザー**（Allowed Users）に入力します。定期メッセージを使う場合は、同じ ID を**ホームチャンネル**（Home Channel）にも入力してください。

![チャンネルアクセストークン（Channel Access Token）、Channel Secret、およびサンプルの LINE ユーザー ID が入った許可ユーザー（Allowed Users）欄](images/line-channel-credentials-and-user.webp)

**接続**（Connect）をクリックし、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ます。

## LINE に Webhook アドレスを設定する

HighClaws で割り当てたアシスタントに公開アドレスの準備を依頼します。たとえば次のように送ります。

> LINE の Webhook がポート 8646 の `/line/webhook` で待ち受けているか確認してください。実際のポートとパスを確かめたら、そのリスナーだけに向けて一時的な HTTPS トンネルを作成し、完全な Webhook URL を教えて、テストの間トンネルを動かしたままにしてください。

1. **Messaging API 設定 → Webhook 設定**（Messaging API → Webhook settings）に完全な URL（例：`https://line.example.com/line/webhook`）を保存します。**検証**（Verify）をクリックし、**Webhook の利用**（Use webhook）をオンにします。検証に失敗した場合は、トンネルが稼働していることと、URL にパスが重複せず 1 回だけ含まれていることを確認してください。
2. 公式アカウントの設定で**応答メッセージ**（Auto-reply messages）と**あいさつメッセージ**（Greeting messages）をオフにします。**Messaging API 設定**タブにある友だち追加用の QR コードを LINE でスキャンしてアカウントを追加し、「こんにちは」と送ってみましょう。
3. 一時的なアドレスはトンネルが閉じると使えなくなります。普段使いするには[独自ドメインで公開](../006-ウェブページとウェブサイトを作る/004-独自ドメインで公開する.md?context=tutorial&mode=preview)し、Webhook URL を更新してもう一度検証してください。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
