# 接入 Lark 或飞书

请打开与你工作区对应的开发者后台：[Lark](https://open.larksuite.com/app) 或[飞书](https://open.feishu.cn/app)。发布应用时可能需要管理员审批。

## 先创建应用并完成接入，再配置订阅

1. 创建一个企业自建应用，为应用命名并添加**机器人**（Bot）能力。
2. 在**权限管理**（Permission Management）中申请接收消息所需的 `im:message` 和回复消息所需的 `im:message:send_as_bot`。如需处理附件请添加 `im:resource`，如需读取群信息请添加 `im:chat` 和 `im:chat:readonly`。
3. 打开**凭证与基础信息**（Credentials & Basic Info），复制以 `cli_` 开头的 **App ID** 以及 **App Secret**。
4. 在 HighClaws 中打开**接入 → 通讯连接 → 接入 → 飞书/Lark**（Connect → Messaging Apps → Connect → 飞书/Lark）。**域名**（Domain）默认选中**飞书**；如果是国际版工作区，请切换为 **Lark**。将同一个应用的两个凭证填入对应栏位。

![在“飞书”旁选中了国际版 Lark 域名，下方显示 App ID 和 App Secret 栏位](images/lark-domain-and-app-credentials.webp)

如需设为私密访问，展开**高级选项**（Advanced options），取消勾选**允许所有用户使用**（Let anyone use this bot），并在**允许的用户**（Allowed Users）中填入你对应的 `ou_…` Open ID（可向应用管理员获取当前应用的专属 Open ID）。如果要在群组中使用，请将每位允许发言成员的 Open ID 一并填入。**主页频道**（Home Channel）填入 `oc_…` 群聊 ID，用于接收定时消息。

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。请保持沙箱处于运行状态，因为你在开发者后台保存订阅时会检测连接是否活跃。

## 配置事件订阅并发布

1. 回到开发者后台的**事件与回调 → 事件配置**（Events and Callbacks → Event Configuration），选择长连接方式（**WebSocket**），订阅 `im.message.receive_v1` 并保存。
2. 如果需要使用交互式审批卡片，请打开**回调配置**（Callback Configuration），选择相同的连接方式并在其中添加 `card.action.trigger`。
3. 创建版本并发布，在可用范围内加入你自己和测试成员，等待必要的管理员审批。日后修改权限或事件订阅后，都需要重新发布版本才能生效。

给机器人发一条私信进行测试；如需测试群聊，请把机器人拉进群并使用已授权的账号 `@` 提及它。如果连接无法保存，请优先检查**域名**（Domain）、应用凭证以及**关联沙箱**（Linked Sandboxes）。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
