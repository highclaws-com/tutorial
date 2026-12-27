# 使用 OAuth 接入模型

部分模型订阅支持直接使用现有服务商账号登录，无需创建 API 密钥。打开**接入 → AI 模型 → 接入**（Connect → AI Models → Connect），选择你的模型服务商。

## OpenAI Codex

1. 选择 **OpenAI Codex (OAuth)**，点击**打开登录页面**（Open the sign-in page），然后在你的 OpenAI 账号中批准授权。
2. 批准后，浏览器会跳转到 `http://localhost:1455/auth/callback?code=...` 并显示“**无法访问此网站**”页面。**出现这个报错页面是正常且符合预期的。**请不要关闭该标签页：从浏览器地址栏复制完整 URL，粘贴到控制台的**回调 URL**（Callback URL）输入框中，然后点击**继续**（Continue）。

![OpenAI Codex 登录弹窗，在继续（Continue）按钮上方框选标出回调 URL（Callback URL）输入框](images/codex-callback-url-field.webp)

3. 验证通过后，打开**默认模型 ID**（Default Model ID），从返回的 `openai/...` 模型列表中任选一个。

接入后，你还可以[用语音和助手对话](../001-快速上手/003-打开你的主页.md?context=tutorial&mode=preview)。

## xAI Grok

1. 选择 **xAI Grok (OAuth)**，点击**打开登录页面**（Open the sign-in page），并记下下方显示的一次性设备代码。
2. 登录你的 xAI 账号并批准该代码，随后返回控制台点击**继续**（Continue）。

![xAI Grok 表单，在示例设备代码上方框选标出打开登录页面（Open the sign-in page）链接](images/grok-open-sign-in-page.webp)

如果看到**登录尚未确认**（Sign-in is not approved yet）提示，请在 xAI 标签页完成确认后再次点击**继续**。

![xAI Grok 弹窗，在继续（Continue）按钮上方框选标出等待确认的提示信息](images/grok-approval-pending-message.webp)

3. 从**默认模型 ID**（Default Model ID）中选择一个 `grok-...` 模型标识。

## 测试并分配模型

点击**测试连接**（Test Connection），通过后点击**接入**（Connect）。最后，[将已保存的模型分配给你的助手](001-使用API密钥接入模型.md?context=tutorial&mode=preview)，并在主页发一条测试消息验证。如果日后在服务商账号中撤销了授权，只需重新创建一条 OAuth 连接并重新分配即可。

模型已经接入好了？继续前往[接入消息应用](../008-接入消息应用/001-保存并分配消息应用.md?context=tutorial&mode=preview)。
