# OAuth でモデルを接続する

一部のモデルサブスクリプションでは、API キーを作成せず既存のプロバイダーアカウントでサインインして接続できます。**接続 → AIモデル → 接続**（Connect → AI Models → Connect）を開き、プロバイダーを選択してください。

## OpenAI Codex

1. **OpenAI Codex (OAuth)** を選び、**サインインページを開く**（Open the sign-in page）をクリックして、OpenAI アカウントでアクセスを承認します。
2. 承認すると、ブラウザは `http://localhost:1455/auth/callback?code=...` にリダイレクトされ、「**このサイトにアクセスできません**」といったエラーページが表示されます。**このエラー画面が表示されるのは正常で想定通りの挙動です。**タブを閉じずにブラウザのアドレスバーから URL 全体をコピーし、コンソールの**コールバック URL**（Callback URL）欄に貼り付けて**続行**（Continue）をクリックします。

![「続行」（Continue）の上に「コールバック URL」（Callback URL）欄が枠線で囲まれている OpenAI Codex サインインダイアログ](images/codex-callback-url-field.webp)

3. 認証が通ったら、**デフォルトのモデル ID**（Default Model ID）を開き、一覧に表示された `openai/...` モデルから 1 つ選びます。

この接続があれば、[アシスタントに音声で話しかける](../001-クイックスタート/003-ホームページを開く.md?context=tutorial&mode=preview)こともできます。

## xAI Grok

1. **xAI Grok (OAuth)** を選び、**サインインページを開く**（Open the sign-in page）をクリックして、下に表示されるワンタイムのデバイスコードを控えます。
2. xAI アカウントにサインインしてそのコードを承認したら、コンソールに戻って**続行**（Continue）をクリックします。

![サンプルのデバイスコードの上に「サインインページを開く」（Open the sign-in page）が枠線で囲まれている xAI Grok フォーム](images/grok-open-sign-in-page.webp)

**サインインがまだ承認されていません**（Sign-in is not approved yet）と表示された場合は、xAI のタブで承認を完了してから、もう一度**続行**をクリックしてください。

![「続行」（Continue）の上に承認待ちのメッセージが枠線で囲まれている xAI Grok ダイアログ](images/grok-approval-pending-message.webp)

3. **デフォルトのモデル ID**（Default Model ID）から `grok-...` 形式の識別子を選びます。

## モデルをテストして割り当てる

**接続テスト**（Test Connection）をクリックし、成功したら**接続**（Connect）をクリックします。最後に、[保存したモデルをアシスタントに割り当て](001-APIキーでモデルを接続する.md?context=tutorial&mode=preview)、ホームページからテストメッセージを送ってみましょう。あとからプロバイダーアカウント側でアクセス権を取り消した場合は、新しい OAuth 接続を作成して割り当て直してください。

モデルの接続が終わったら、[メッセージアプリを接続する](../008-メッセージアプリを接続する/001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)へ進みましょう。
