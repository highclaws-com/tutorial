# Slack を接続する

Slack ワークスペースにアプリをインストールする権限が必要です。同じアプリから 2 種類のトークンをコピーするため、Slack と HighClaws を別々のタブで開いておきましょう。

## チャンネルメッセージ用の Slack アプリを作成する

HighClaws に表示される **Slack App マニフェスト**（Slack App Manifest）は、Slack の旧 Assistant ビューを使用しています。新しくアプリを作成する場合は、Slack の **From scratch** を選び、メッセージング体験を尋ねられたら **Agent** を選択してください。

1. [Your Apps](https://api.slack.com/apps) を開き、**Create New App → From scratch** を選びます。ボットに名前を付け、ワークスペースを選んで **Create App** をクリックします。
2. **OAuth & Permissions → Scopes → Bot Token Scopes** へ進みます。返信用の `chat:write`、メンション用の `app_mentions:read`、パブリックチャンネルとメンバー用の `channels:read`、`channels:history`、`users:read` を追加します。プライベートチャンネルを使う場合は `groups:history` を、ファイルを扱う場合は `files:read` と `files:write` を追加してください。
3. **Socket Mode** で **Enable Socket Mode** をオンにします。アプリレベルトークンに `bot-socket` と名前を付け、`connections:write` を追加して **Generate** をクリックし、`xapp-` で始まるトークンをコピーします。作成画面が表示されない場合は **Basic Information → App-Level Tokens** から作成してください。
4. **Event Subscriptions** で **Enable Events** をオンにし、**Subscribe to bot events** に `app_mention` と `message.channels` を追加します（プライベートチャンネルには `message.groups` も追加）。**Save Changes** をクリックします。
5. **Install App → Install to Workspace** を開いて **Allow** をクリックし、**OAuth & Permissions** から `xoxb-` で始まる **Bot User OAuth Token** をコピーします。管理者の承認が必要な場合は、承認されてから次へ進んでください。

## HighClaws にトークンを入力する

**接続 → IM コネクター → 接続 → Slack**（Connect → Messaging Apps → Connect → Slack）を開き、**Bot トークン**（Bot Token）に `xoxb-…` を、**App トークン**（App Token）に `xapp-…` を貼り付けます。

Slack で自分のプロフィールを開き、**⋮ → メンバー ID をコピー**（Copy member ID）を選びます。**詳細オプション**（Advanced options）で**誰でもこのボットを利用できるようにする**（Let anyone use this bot）のチェックを外し、コピーした `U…` または `W…` の ID を**許可ユーザー**（Allowed Users）に貼り付けます。定期投稿を使う場合は、Slack のチャンネル名をクリックしてチャンネル ID をコピーし、**ホームチャンネル**（Home Channel）に入力します。

![Bot トークン（Bot Token）に xoxb、App トークン（App Token）に xapp、許可ユーザー（Allowed Users）にメンバー ID が入力された Slack コネクター画面](images/slack-bot-app-tokens-and-member.webp)

**接続**（Connect）をクリックしたら、[保存したコネクターをアシスタントに割り当て](001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)ます。Slack で `/invite @your-bot`（実際のボット名を選択）と入力してボットを招待し、メンションして「2 たす 2 は？」と尋ねてみてください。反応がない場合は、チャンネルへの参加状況、Socket Mode、チャンネルイベントの設定を確認してください。権限やイベントを変更したあとは、Slack アプリを再インストールしてください。

続けて[パスワード保管庫を接続する](../009-パスワード保管庫を接続する/001-パスワード保管庫を保存して許可する.md?context=tutorial&mode=preview)へ進みましょう。
