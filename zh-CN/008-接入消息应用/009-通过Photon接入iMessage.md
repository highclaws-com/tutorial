# 通过 Photon 接入 iMessage

你需要一个已开通 iMessage 的手机号和一个 Photon Spectrum 项目。Photon 会提供一个 iMessage 号码，供你的助手接收和回复消息。

## 查找两个号码和项目凭据

1. 打开 [Photon](https://app.photon.codes/)，创建或选择一个已启用 **Spectrum** 的项目。
2. 将你自己的 iMessage 号码注册为 Spectrum 用户，并记下 Photon 为该用户分配的线路号码。你的手机负责发送消息，分配的线路负责接收消息。
3. 找到 **Spectrum 项目 ID**（通常以 `sp-…` 开头）及其**项目密钥**。注意，控制台仪表盘上的项目 ID 是另一个不同的值；如果你只看到了仪表盘 ID，请向项目负责人索取 Spectrum 凭据和你分配到的线路号码。

## 接入并测试

打开**接入 → 通讯连接 → 接入 → Photon (iMessage)**（Connect → Messaging Apps → Connect → Photon (iMessage)），将 Spectrum ID 填入**项目 ID**（Project ID），将其密钥填入**项目密钥**（Project Secret）。

展开**高级选项**（Advanced options），取消勾选**允许所有用户使用**（Let anyone use this bot）。在**允许的用户**（Allowed Users）中填入你注册的手机号，带上 `+` 和国家区号（例如 `+12025550123`），不要包含空格、括号或连字符。首次测试时将**主页频道**（Home Channel）留空即可。

![Photon 表单显示项目 ID（Project ID）、项目密钥（Project Secret），以及在允许的用户（Allowed Users）中填入的发信人国际号码](images/photon-spectrum-and-sender-number.webp)

点击**接入**（Connect），随后[将已保存的连接器分配给你的助手](001-保存并分配消息应用.md?context=tutorial&mode=preview)。在苹果的**信息**（Messages）应用中，向分配到的线路号码新建一条 iMessage 并发送“你能在这里回复吗？”。如果没有收到回复，请检查 iMessage 是否通过已注册的手机号发送（而不是邮箱地址），并核对号码与**允许的用户**中的填写是否一致。

继续前往[接入密码库](../009-接入密码库/001-保存并授权密码库.md?context=tutorial&mode=preview)。
