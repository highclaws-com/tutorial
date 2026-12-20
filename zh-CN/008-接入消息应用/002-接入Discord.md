# 接入 Discord

你需要拥有向 Discord 服务器添加应用的权限。请先进入一个你能查看并发送消息的频道。

## 创建机器人

1. 在 [Discord Developer Portal](https://discord.com/developers/applications) 中点击 **New Application**，为应用命名，同意条款后点击 **Create**。
2. 打开 **Bot → Privileged Gateway Intents**，开启 **Server Members Intent** 和 **Message Content Intent**，然后点击 **Save Changes**。**Presence Intent** 可保持关闭。
3. 在 **Bot** 页面找到 **Token**。新建机器人时点击 **Reset Token** 并立即复制令牌。重置已有令牌会使旧令牌失效。

## 将机器人添加到你的服务器

1. 打开 **Installation**，启用 **Guild Install**，并在 **Install Link** 下选择 **Discord Provided Link**。
2. 在 **Default Install Settings → Guild Install** 下勾选 `applications.commands` 和 `bot`，并为机器人勾选 **View Channels**、**Send Messages** 和 **Read Message History** 权限。如果你计划使用子区（Threads），再勾选 **Send Messages in Threads**。

![Discord Default Install Settings 界面，在 Guild Install 下已选择 applications.commands 和 bot，并选中 Send Messages 权限](images/discord-guild-install-scopes.webp)

这份 [Discord 示例](https://docs.discord.com/developers/quick-start/getting-started)展示了权限范围（scopes）的设置位置。添加上面列出的其他权限并保存更改，然后复制 **Install Link**。在浏览器中打开该链接，点击 **Add to Server**，选择你的服务器并完成授权。

## 设置允许对话的成员与频道

1. 在 Discord 桌面客户端中开启**用户设置 → 高级 → 开发者模式**（User Settings → Advanced → Developer Mode）。右键点击你的用户名选择**复制用户 ID**（Copy User ID）；若想把机器人限制在某个频道，右键点击该频道并选择**复制频道 ID**（Copy Channel ID）。
2. 打开**接入 → 通讯连接 → 接入 → Discord**（Connect → Messaging Apps → Connect → Discord），粘贴 **Bot 令牌**（Bot Token）。展开**高级选项**（Advanced options），取消勾选**允许所有用户使用**（Let anyone use this bot），并将你的数字用户 ID 粘贴到**允许的用户**（Allowed Users）中。
3. 个人使用时将**允许的角色**（Allowed Roles）留空即可；如需按身份组授权，请填写数字角色 ID。**允许的频道**（Allowed Channels）用于限制机器人响应的频道范围，**主页频道**（Home Channel）则是定时发送消息的目标频道数字 ID。

![Discord 高级选项（Advanced options）界面，已填写一个允许的用户 ID，并分别显示允许的角色（Allowed Roles）和允许的频道（Allowed Channels）字段](images/discord-user-and-channel-access.webp)

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。

在服务器频道中输入 `@`，选中你的机器人并发送“你能看到这条消息吗？”。HighClaws 将 Discord 私信保留用于配对，即使已获授权的用户也需在服务器频道中对话。如果机器人显示离线，请检查令牌和两项 Intent 开关；如果在线却没有回复，请检查频道权限以及你的用户 ID 和频道 ID。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
