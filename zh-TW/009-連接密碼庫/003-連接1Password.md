# 連接 1Password

連接一個僅限存取專用共用密碼庫的 1Password **服務帳戶**（Service Account），讓你的助手只能存取存放在該密碼庫中的網站登入憑證。

## 建立 1Password 服務帳戶

登入 [1Password.com](https://my.1password.com/)，為你的助手建立一個**服務帳戶**（Service Account），僅對存放欲共用登入憑證的密碼庫授予唯讀權限，並在顯示時複製 `ops_...` 服務帳戶權杖。

## 儲存 1Password 連線

開啟**連接 → 密碼庫 → 連接**（Connect → Password Vaults → Connect），選取 **1Password**，將 `ops_...` 權杖貼入**服務帳戶權杖**（Service Account Token），然後點擊**連接**（Connect）。

![已填入範例權杖的 1Password 表單，並標示出連接（Connect）按鈕](images/1password-filled.webp)

你儲存的密碼庫（1）會顯示在**密碼庫**列表中，且僅顯示權杖的開頭與結尾。

![密碼庫（Password Vaults）列表中標示出的已儲存 1Password 項目（1）](images/1password-saved.webp)

## 授權存取並測試

在**沙箱 → ⋮ → 密碼庫授權**（Grant Vault Access）中[將已儲存的密碼庫授權給你的助手](001-儲存並授權密碼庫.md?context=tutorial&mode=preview)，並請助手登入該密碼庫中儲存的某個網站。若找不到項目，請確認該服務帳戶擁有該密碼庫的讀取權限，且該登入項目包含**網站 URL**。日後刪除 1Password 連線時，若希望徹底停用該權杖，也請在 1Password 中撤銷此服務帳戶權杖。

下一章：[連接你的電腦](../010-連接你的電腦/001-與電腦同步檔案.md?context=tutorial&mode=preview)。
