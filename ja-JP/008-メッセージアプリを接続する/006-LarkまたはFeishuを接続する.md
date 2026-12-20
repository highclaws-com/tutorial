# Lark または Feishu を接続する

ワークスペースに対応する開発者コンソール（[Lark](https://open.larksuite.com/app) または [Feishu](https://open.feishu.cn/app)）を使用します。公開時に管理者の承認が必要になる場合があります。

## イベント購読の前にアプリを作成して接続する

1. 社内向け企業アプリを作成して名前を付け、**ボット**（Bot）機能を追加します。
2. **権限管理**（Permission Management）で、メッセージ受信用の `im:message` と返信用の `im:message:send_as_bot` を申請します。添付ファイル用に `im:resource`、グループ詳細の取得用に `im:chat` と `im:chat:readonly` を追加してください。
3. **認証情報と基本情報**（Credentials & Basic Info）を開き、`cli_` で始まる **App ID** と **App Secret** をコピーします。
4. HighClaws で**接続 → IM コネクター → 接続 → 飞书/Lark**（Connect → Messaging Apps → Connect → 飞书/Lark）を開きます。**ドメイン**（Domain）は最初 **飞书** が選ばれているため、国際版ワークスペースの場合は **Lark** に切り替え、同じアプリの **App ID** と **App Secret** を両方貼り付けます。

![「飞书」の横で国際版の Lark ドメインが選択され、App ID と App Secret の入力欄が表示されている画面](images/lark-domain-and-app-credentials.webp)

個人利用に制限するには、**詳細オプション**（Advanced options）を展開して**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、自分の `ou_…` Open ID を**許可ユーザー**（Allowed Users）に入力します。このアプリ固有の ID が分からない場合はアプリ管理者に確認してください。グループで使う場合は、許可する各送信者の Open ID を含めます。**ホームチャンネル**（Home Channel）には定期投稿用の `oc_…` チャット ID を指定します。

**接続**（Connect）をクリックし、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ます。サンドボックスは起動したままにしておいてください。イベント購読を保存する際、開発者コンソールが有効な接続を確認します。

## イベントを購読して公開する

1. 開発者コンソールの**イベントとコールバック → イベント設定**（Events and Callbacks → Event Configuration）に戻り、長接続／常時接続オプション（**WebSocket**）を選択します。`im.message.receive_v1` を購読して保存してください。
2. インタラクティブな承認カードを使う場合は、**コールバック設定**（Callback Configuration）を開いて同じ接続方式を選び、`card.action.trigger` を追加します。
3. バージョンを作成して公開します。利用可能範囲に自分とテスト担当者を含め、必要に応じて承認を待ちます。あとから権限や購読内容を変更したときも、再度公開してください。

ボットにダイレクトメッセージを送って動作を確認します。グループで試す場合は、ボットをグループに追加し、許可されたアカウントから `@` でメンションしてください。接続を保存できない場合は、まず**ドメイン**（Domain）、アプリの認証情報、**関連サンドボックス**（Linked Sandboxes）を確認してください。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
