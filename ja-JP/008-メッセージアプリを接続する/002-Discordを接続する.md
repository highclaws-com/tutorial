# Discord を接続する

Discord サーバーにアプリを追加する権限が必要です。メッセージの閲覧と送信ができるチャンネルから始めましょう。

## ボットを作成する

1. [Discord Developer Portal](https://discord.com/developers/applications) で **New Application** を選び、名前を入力して規約に同意したら **Create** をクリックします。
2. **Bot → Privileged Gateway Intents** を開き、**Server Members Intent** と **Message Content Intent** を有効にして **Save Changes** をクリックします。**Presence Intent** はオフのままで構いません。
3. **Bot** 画面で **Token** を探します。新しいボットの場合は **Reset Token** をクリックし、表示されたトークンをすぐにコピーしてください。既存のトークンをリセットすると古いトークンは無効になります。

## ボットをサーバーに追加する

1. **Installation** を開き、**Guild Install** を有効にして **Install Link** で **Discord Provided Link** を選びます。
2. **Default Install Settings → Guild Install** で `applications.commands` と `bot` を選択します。ボットに **View Channels**、**Send Messages**、**Read Message History** の権限を付与し、スレッドを使う予定がある場合は **Send Messages in Threads** も追加してください。

![Discord の Default Install Settings 画面で、Guild Install の下に applications.commands と bot、権限として Send Messages が選択されている様子](images/discord-guild-install-scopes.webp)

スコープの設定場所は [Discord のサンプル](https://docs.discord.com/developers/quick-start/getting-started)で確認できます。上記の残りの権限を追加して変更を保存し、**Install Link** をコピーして開きます。**Add to Server** を選んで対象サーバーを指定し、ボットを認証してください。

## チャットできる相手を設定する

1. Discord デスクトップアプリで**ユーザー設定 → 詳細設定 → 開発者モード**（User Settings → Advanced → Developer Mode）をオンにします。自分の名前を右クリックして**ユーザーIDをコピー**（Copy User ID）を選びます。ボットを 1 つのチャンネルに限定したい場合は、そのチャンネルを右クリックして**チャンネルIDをコピー**（Copy Channel ID）を選びます。
2. **接続 → IM コネクター → 接続 → Discord**（Connect → Messaging Apps → Connect → Discord）を開き、**Bot トークン**（Bot Token）を貼り付けます。**詳細オプション**（Advanced options）を開いて**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、数字の ID を**許可ユーザー**（Allowed Users）に貼り付けます。
3. 個人利用では**許可ロール**（Allowed Roles）は空欄のままで構いません。ロール単位で許可する場合は数字のロール ID を入力します。**許可チャンネル**（Allowed Channels）はボットが応答するチャンネルを制限し、**ホームチャンネル**（Home Channel）は定期投稿の送信先となる数字のチャンネル ID を指定します。

![許可ユーザー ID が入力され、「許可ロール」（Allowed Roles）と「許可チャンネル」（Allowed Channels）が分かれて表示されている Discord の詳細オプション（Advanced options）画面](images/discord-user-and-channel-access.webp)

**接続**（Connect）をクリックしたら、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ましょう。

サーバーのチャンネルで `@` を入力してボットを選び、「このメッセージは見えますか？」と尋ねてみてください。HighClaws では Discord のダイレクトメッセージはペアリング専用のため、許可済みのユーザーもサーバー内でチャットします。ボットがオフラインの場合はトークンと 2 つの Intent を確認し、オンラインなのに反応しない場合はチャンネル権限とユーザー ID・チャンネル ID を確認してください。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
