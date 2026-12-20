# 接入 OpenAI 兼容接口

如果你的团队或服务商自建了 OpenAI 兼容的 Chat Completions API，可以直接将其接入。

## 填写接口信息

打开**接入 → AI 模型 → 接入**（Connect → AI Models → Connect），选择 **OpenAI-compatible**：

| 字段 | 填写内容 |
|---|---|
| **Base URL** | 公网可访问的 HTTPS 接口地址。如果服务商要求包含 `/v1`，请一并加上（例如 `https://models.example.com/v1`）。 |
| **API 令牌**（API Token） | 该接口对应的 Bearer 密钥。 |
| **默认模型 ID**（Default Model ID） | API 请求所需的精确模型标识符（例如 `research-model`）。 |

如果服务商支持，你可以在**高级选项 → API 协议**（Advanced options → API protocol）中切换为 **Responses API**。

![OpenAI-compatible 接口表单，填入示例 Base URL，并框选标出测试连接（Test Connection）按钮](images/compatible-endpoint-test-connection.webp)

## 测试并分配接口

你的接口必须能通过公网 HTTPS 访问（测试时会拒绝私有局域网地址），同时建议支持工具调用（tool calling）以及足够长的上下文窗口，以满足助手任务需求。

点击**测试连接**（Test Connection），检查通过后点击**接入**（Connect）。随后[将已保存的连接分配给助手](001-使用API密钥接入模型.md?context=tutorial&mode=preview)，并在主页发一条测试消息确认它能正常回复。

下一章：[接入消息应用](../008-接入消息应用/001-保存并分配消息应用.md?context=tutorial&mode=preview)。
