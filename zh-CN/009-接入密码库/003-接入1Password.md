# 接入 1Password

接入一个仅限访问专用共享密码库的 1Password **服务账户**（Service Account），这样你的助手就只能访问存放在该密码库中的网站登录凭据。

## 创建 1Password 服务账户

登录 [1Password.com](https://my.1password.com/)，为你的助手创建一个**服务账户**（Service Account），仅对存放待共享登录凭据的密码库授予只读权限，并在显示时复制 `ops_...` 服务账户令牌。

## 保存 1Password 连接

打开**接入 → 密码库 → 接入**（Connect → Password Vaults → Connect），选择 **1Password**，将 `ops_...` 令牌粘贴到**服务账户令牌**（Service Account Token）中，然后点击**接入**（Connect）。

![已填入示例令牌的 1Password 表单，并高亮显示接入（Connect）按钮](images/1password-filled.webp)

已保存的密码库（1）会出现在**密码库**列表中，且只显示令牌的开头和结尾部分。

![密码库（Password Vaults）列表中高亮显示的已保存 1Password 条目（1）](images/1password-saved.webp)

## 授予权限并测试

在**沙箱 → ⋮ → 密码库授权**（Grant Vault Access）中[将已保存的密码库授权给你的助手](001-保存并授权密码库.md?context=tutorial&mode=preview)，然后让助手登录该密码库中保存的某个网站。如果找不到条目，请检查该服务账户是否具有该密码库的读取权限，以及对应登录条目是否包含**网站 URL**。日后删除 1Password 连接时，如果希望彻底停用该令牌，也请在 1Password 中撤销该服务账户令牌。

下一章：[连接你的电脑](../010-连接你的电脑/001-与电脑同步文件.md?context=tutorial&mode=preview)。
