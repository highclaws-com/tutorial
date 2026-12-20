# OpenAI 互換エンドポイントを接続する

チームやプロバイダーが OpenAI 互換の Chat Completions API をホストしている場合は、そのまま直接接続できます。

## エンドポイント情報を入力する

**接続 → AIモデル → 接続**（Connect → AI Models → Connect）を開き、**OpenAI-compatible** を選択します。

| 項目 | 入力内容 |
|---|---|
| **ベース URL**（Base URL） | インターネットからアクセスできる公開 HTTPS エンドポイントのアドレス。プロバイダーが `/v1` を必要とする場合は含めてください（例：`https://models.example.com/v1`）。 |
| **API トークン**（API Token） | そのエンドポイント用に発行された Bearer キー。 |
| **デフォルトのモデル ID**（Default Model ID） | API リクエストで指定する正確なモデル識別子（例：`research-model`）。 |

プロバイダーが対応している場合は、**詳細オプション → API プロトコル**（Advanced options → API protocol）から **Responses API** に切り替えられます。

![サンプルのベース URL（Base URL）と枠線で囲まれた「接続テスト」（Test Connection）ボタンが表示された OpenAI-compatible フォーム](images/compatible-endpoint-test-connection.webp)

## エンドポイントをテストして割り当てる

エンドポイントはインターネットから HTTPS 経由で到達できる必要があります（プライベート LAN アドレスはテスト時に拒否されます）。また、アシスタントの作業に十分なコンテキスト長とツール呼び出し（tool calling）に対応していることが望ましいです。

**接続テスト**（Test Connection）をクリックし、チェックに通ったら**接続**（Connect）をクリックします。続けて[保存した接続をアシスタントに割り当て](001-APIキーでモデルを接続する.md?context=tutorial&mode=preview)、ホームページからテストメッセージを送って返答があることを確かめましょう。

次の章：[メッセージアプリを接続する](../008-メッセージアプリを接続する/001-メッセージアプリを保存して割り当てる.md?context=tutorial&mode=preview)。
