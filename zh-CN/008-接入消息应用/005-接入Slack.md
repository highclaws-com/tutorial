# 接入 Slack

你需要拥有在 Slack 工作区安装应用的权限。建议在两个独立的标签页中同时打开 Slack 和 HighClaws，因为你需要从同一个应用中复制两个不同的令牌。

## 创建用于频道消息的 Slack 应用

HighClaws 中显示的 **Slack App 清单**（Slack App Manifest）对应的是 Slack 较旧的 Assistant 视图。创建新应用时，请选择 Slack 的 **From scratch** 选项；如果 Slack 询问消息交互类型，选择 **Agent**。

1. 打开 [Your Apps](https://api.slack.com/apps)，选择 **Create New App → From scratch**。为机器人命名、选择工作区，然后点击 **Create App**。
2. 前往 **OAuth & Permissions → Scopes → Bot Token Scopes**。添加 `chat:write`（用于回复）、`app_mentions:read`（用于接收 @ 提及），以及 `channels:read`、`channels:history` 和 `users:read`（用于公开频道和成员信息）。如需支持私有频道，再添加 `groups:history`；如需收发文件，添加 `files:read` 和 `files:write`。
3. 在 **Socket Mode** 下开启 **Enable Socket Mode**。将应用级令牌命名为 `bot-socket`，添加 `connections:write` 权限并点击 **Generate**，然后复制以 `xapp-` 开头的令牌。如果页面没有弹出创建提示，请前往 **Basic Information → App-Level Tokens** 创建。
4. 在 **Event Subscriptions** 下开启 **Enable Events**，在 **Subscribe to bot events** 中添加 `app_mention` 和 `message.channels`（私有频道还需添加 `message.groups`），然后点击 **Save Changes**。
5. 打开 **Install App → Install to Workspace** 并点击 **Allow**，随后在 **OAuth & Permissions** 中复制以 `xoxb-` 开头的 **Bot User OAuth Token**。如果 Slack 提示需要管理员审批，请待批准后再继续。

## 在 HighClaws 中对应填写令牌

打开**接入 → 通讯连接 → 接入 → Slack**（Connect → Messaging Apps → Connect → Slack）。将 `xoxb-…` 粘贴到 **Bot 令牌**（Bot Token），将 `xapp-…` 粘贴到 **App 令牌**（App Token）。

在 Slack 中打开你的个人资料，选择 **⋮ → 复制成员 ID**（Copy member ID）。展开**高级选项**（Advanced options），取消勾选**允许所有用户使用**（Let anyone use this bot），将该 `U…` 或 `W…` 格式的 ID 粘贴到**允许的用户**（Allowed Users）中。如需定时发帖，点击目标 Slack 频道名称，将其频道 ID 复制到**主页频道**（Home Channel）。

![Slack 连接器表单，在 Bot 令牌（Bot Token）填入 xoxb、App 令牌（App Token）填入 xapp，并在允许的用户（Allowed Users）填入成员 ID](images/slack-bot-app-tokens-and-member.webp)

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。在 Slack 频道中输入 `/invite @your-bot`（替换为机器人的实际名称）邀请它加入，然后 `@` 提及它并询问“二加二等于几？”。如果机器人没有回复，请检查它是否已加入频道、Socket Mode 是否开启以及频道事件是否配置正确。修改权限或事件后，请重新安装该 Slack 应用。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
