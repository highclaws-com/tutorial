# Telegram を接続する

## Telegram でボットを作成する

1. [@BotFather](https://t.me/BotFather) を開き、**開始**（Start）をタップして `/newbot` を送信します。
2. ボットの表示名と、`bot` で終わる未使用のユーザー名を設定します。新しいボットのリンクを控え、HTTP API トークンを外部に漏れないようコピーしておきます。
3. 個人用ボットにする場合は、[@userinfobot](https://t.me/userinfobot) にメッセージを送って自分の数字のユーザー ID をコピーします。ボットのトークンは絶対に送信しないでください。

## アカウントを接続する

**接続 → IM コネクター → 接続 → Telegram**（Connect → Messaging Apps → Connect → Telegram）を開き、コロンの前の数字も含めて **Bot トークン**（Bot Token）全体を貼り付けます。**詳細オプション**（Advanced options）を開いて**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、**許可ユーザー**（Allowed Users）に自分のユーザー ID を数字のみで入力します。トークン先頭の数字はボットを識別するための番号です。

許可ユーザーが 1 人だけの場合、**ホームチャンネル**（Home Channel）を空欄にしておくと HighClaws がその ID を自動で使用します。複数人を許可する場合は、定期メッセージの送信先となる数字のユーザー ID を 1 つここに入力してください。**ホームチャンネル名**（Home Channel Name）は任意のラベルです。

![Telegram の Bot トークン（Bot Token）と数字の許可ユーザー（Allowed Users）ID が入力され、「誰でもこのボットを利用できるようにする」（Let anyone use this bot）のチェックが外れた画面](images/telegram-private-user.webp)

**接続**（Connect）をクリックしたら、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ます。新しいボットのリンクを開き、**開始**をタップして「今日は何曜日？」と送ってみましょう。

## グループでボットを使う

ボットをグループに招待し、ボットのメッセージに直接返信します。通常の `@` メンションに反応しない場合は、**@BotFather** を開いて `/mybots` を送り、対象のボットを選んで **Bot Settings → Group Privacy → Turn off** を選択してください。これでボットがグループのすべてのメッセージを見られるようになります。設定を反映させるには、一度ボットをグループから外してから追加し直してください。その後、許可されたアカウントからボットにメンションします。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
