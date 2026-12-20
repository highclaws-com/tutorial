# 接入 Buzz

如果你还没有安装 Buzz，可从官网 [buzz.xyz](https://buzz.xyz/) 下载。Buzz 是开源软件，支持大多数主流平台的客户端。

向社区管理员申请一个专供你助手使用的全新 Buzz 邀请链接，以及一个可供共同测试的频道访问权限。保存邀请后机器人会加入社区，将连接器分配给助手后，助手端就会开始响应对话。

## 使用独立身份加入社区

1. 打开**接入 → 通讯连接 → 接入 → Buzz**（Connect → Messaging Apps → Connect → Buzz），把完整的 HTTPS 邀请链接粘贴到**邀请 URL**（Invite URL）中。链接中应包含 `/invite/` 及随后的邀请码。
2. 展开**高级选项**（Advanced options）。将 **Nostr 私钥**（Nostr Private Key）留空即可为助手生成全新身份；仅当现有的 `nsec1…` 密钥属于专用机器人时才填入。
3. 如需设为私密访问，取消勾选**允许所有用户使用**（Let anyone use this bot），并将你自己的公钥（`npub…` 或十六进制格式）粘贴到**允许的用户**（Allowed Users）中。如果找不到自己的公钥，可向社区管理员询问。切勿将私钥填入此栏。
4. 将**关注的频道**（Watched Channels）留空即可监听机器人加入的所有频道。如需限定范围，向管理员获取频道 ID（UUID）并用英文逗号分隔填入。**主页频道**（Home Channel）用于指定定时发帖的目标频道，默认使用明确列出的第一个频道。

![Buzz 表单的邀请 URL（Invite URL）栏位填入示例社区邀请链接，下方显示高级选项（Advanced options）](images/buzz-community-invite.webp)

查看表单中链接的 Block Buzz 条款。点击**接入**（Connect），然后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。

## 检查回复是否正常

在机器人已加入的频道中输入 `@`，选中机器人并发送“你能看到这个频道吗？”。获得许可的发送者也可以直接发私信而无需 @ 提及。如果保存失败，请与管理员核对邀请链接；如果保存成功但机器人没有回复，请检查**关联沙箱**（Linked Sandboxes）、发送者公钥以及关注的频道 ID。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
