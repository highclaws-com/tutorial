# 接入 LINE

LINE 会把收到的消息推送到一个公开的 HTTPS 地址（即 Webhook）。你需要先配置好账号，再从运行中的沙箱获取这个地址。

## 创建 Messaging API 频道

1. 按照 [LINE 账号配置指南](https://developers.line.biz/en/docs/messaging-api/getting-started/)创建一个 LINE Official Account，或在 [LINE Official Account Manager](https://manager.line.biz/) 中选择一个你管理的账号。
2. 在 **Settings → Messaging API** 中启用 Messaging API。请谨慎选择该频道所属的 Provider，LINE 不支持事后更改。
3. 使用同一账号登录 [LINE Developers Console](https://developers.line.biz/console/)，选择刚才的 Provider，并打开新创建的 Messaging API 频道。
4. 在 **Basic settings** 下复制 **Channel secret** 和 **Your user ID**；在 **Messaging API → Channel access token (long-lived)** 下点击 **Issue** 并复制令牌。

## 保存凭证

打开**接入 → 通讯连接 → 接入 → LINE**（Connect → Messaging Apps → Connect → LINE）。将令牌粘贴到**频道访问令牌**（Channel Access Token），将密钥粘贴到 **Channel Secret**。展开**高级选项**（Advanced options），取消勾选**允许所有用户使用**（Let anyone use this bot），并在**允许的用户**（Allowed Users）中填入你的 `U…` 用户 ID。如需接收定时消息，也在**主页频道**（Home Channel）填入同一个 ID。

![LINE 表单显示频道访问令牌（Channel Access Token）、Channel Secret，以及在允许的用户（Allowed Users）中填入的示例 LINE 用户 ID](images/line-channel-credentials-and-user.webp)

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。

## 向 LINE 提供 Webhook 地址

在 HighClaws 中让已分配该连接器的助手帮你获取公开地址，例如：

> 检查我的 LINE Webhook 是否正在 8646 端口的 `/line/webhook` 路径监听。确认实际端口和路径后，仅针对该监听地址创建一个临时的 HTTPS 隧道。把完整的 Webhook URL 发给我，并在我测试期间保持隧道运行。

1. 在 **Messaging API → Webhook settings** 中保存完整的 URL，例如 `https://line.example.com/line/webhook`，点击 **Verify** 并开启 **Use webhook**。如果验证失败，请检查隧道是否在运行，以及地址中路径是否恰好只出现一次。
2. 在官方账号设置中关闭 **Auto-reply messages** 和 **Greeting messages**。用 LINE 扫描 **Messaging API** 标签页里的加好友二维码，添加该账号并发送“你好”。
3. 临时地址在隧道关闭后会失效。若要长期稳定使用，请[发布到你自己的域名](../006-构建网页与网站/004-发布到你自己的域名.md?context=tutorial&mode=preview)，更新 Webhook URL 后再次验证。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
