# 接入 Bitwarden

接入 Bitwarden 密码库后，你的助手就可以在共享浏览器中自动填写网站登录信息。请使用专用的密码库或账号，仅存放助手需要的登录凭据。

## 复制你的 Bitwarden API 密钥

登录你的 Bitwarden 网页版密码库，打开**设置 → 安全 → 密钥 → 查看 API 密钥**（Settings → Security → Keys → View API Key），输入主密码即可查看个人 API 凭据。

## 保存 Bitwarden 连接

打开**接入 → 密码库 → 接入**（Connect → Password Vaults → Connect），选择 **Bitwarden**：

| 字段 | 填写内容 |
|---|---|
| **Client ID** | 以 `user.` 开头的个人 API Client ID。 |
| **Client Secret** | 对应的个人 API Client Secret。 |
| **主密码**（Master Password） | 用于解锁该密码库的主密码（可点击眼睛图标检查粘贴的内容是否正确）。 |
| **服务器地址**（Server URL），位于**高级选项**（Advanced options）下 | 使用美国区 Bitwarden 云服务时保留默认值；如使用欧盟区 Bitwarden 或自托管实例，请填入对应的 HTTPS 密码库地址。 |

![已填入示例值的 Bitwarden 表单，并高亮显示接入（Connect）按钮](images/bitwarden-filled.webp)

点击**接入**（Connect）保存该密码库，接着[将密码库授权给你的助手](001-保存并授权密码库.md?context=tutorial&mode=preview)，并用一条已保存网站 URL 的登录条目进行测试。如果 Bitwarden 会话日后过期，重新打开**沙箱 → ⋮ → 密码库授权**并点击**授权**即可刷新会话。

已经接入好密码库了？继续前往[连接你的电脑](../010-连接你的电脑/001-与电脑同步文件.md?context=tutorial&mode=preview)。
