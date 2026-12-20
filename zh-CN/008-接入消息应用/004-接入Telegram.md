# 接入 Telegram

## 在 Telegram 中创建机器人

1. 打开 [@BotFather](https://t.me/BotFather)，点击**开始**（Start）并发送 `/newbot`。
2. 为机器人设置显示名称以及一个尚未被占用、以 `bot` 结尾的用户名。保存新机器人的链接，复制它的 HTTP API 令牌并妥善保密。
3. 如需搭建私人机器人，给 [@userinfobot](https://t.me/userinfobot) 发一条消息，复制你的数字用户 ID。切勿将机器人令牌发给它。

## 接入你的账号

打开**接入 → 通讯连接 → 接入 → Telegram**（Connect → Messaging Apps → Connect → Telegram），粘贴完整的 **Bot 令牌**（Bot Token），包括冒号前的数字部分。在**高级选项**（Advanced options）下取消勾选**允许所有用户使用**（Let anyone use this bot），并在**允许的用户**（Allowed Users）中填入你的用户 ID（仅限纯数字）。注意：令牌开头的那串数字是机器人自身的 ID。

如果只允许了一位用户且**主页频道**（Home Channel）留空，HighClaws 会自动将该用户 ID 用作主页频道。如果允许了多位用户，请在此填入一个数字用户 ID 用于接收定时消息。**主页频道名称**（Home Channel Name）为可选备注标签。

![Telegram 表单，填入 Bot 令牌（Bot Token）与一个允许的用户（Allowed Users）数字 ID，并取消勾选允许所有用户使用（Let anyone use this bot）](images/telegram-private-user.webp)

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。打开新机器人的链接，点击**开始**并发送“今天是星期几？”。

## 在群组中使用机器人

将机器人拉入群组后，可直接回复它的消息来触发响应。如果它收不到普通的 `@` 提及，请打开 **@BotFather**，发送 `/mybots`，选中你的机器人并依次选择 **Bot Settings → Group Privacy → Turn off**，以允许机器人读取群内所有消息。修改后需将机器人移出群组并重新拉入才会生效，之后使用已授权的账号 `@` 提及机器人即可。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
