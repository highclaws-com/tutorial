# 連接 Bitwarden

連接 Bitwarden 密碼庫，讓你的助手能在共用瀏覽器中自動填入網站登入資訊。請使用專用的密碼庫或帳號，只存放助手需要的登入憑證。

## 複製你的 Bitwarden API 金鑰

登入你的 Bitwarden 網頁版密碼庫，開啟**設定 → 安全性 → 金鑰 → 檢視 API 金鑰**（Settings → Security → Keys → View API Key），輸入主密碼即可查看個人 API 憑證。

## 儲存 Bitwarden 連線

開啟**連接 → 密碼庫 → 連接**（Connect → Password Vaults → Connect），然後選擇 **Bitwarden**：

| 欄位 | 填寫內容 |
|---|---|
| **Client ID** | 以 `user.` 開頭的個人 API Client ID。 |
| **Client Secret** | 對應的個人 API Client Secret。 |
| **主密碼**（Master Password） | 用來解鎖此密碼庫的主密碼（可點擊眼睛圖示確認貼上的內容是否正確）。 |
| **伺服器位址**（Server URL），位於**進階選項**（Advanced options）下 | 使用美國區 Bitwarden 雲端服務時保留預設值；若使用歐盟區 Bitwarden 或自架的 HTTPS 密碼庫，請填入對應網址。 |

![已填入範例值的 Bitwarden 表單，並標示出連接（Connect）按鈕](images/bitwarden-filled.webp)

點擊**連接**（Connect）儲存密碼庫，接著[授權你的助手存取密碼庫](001-儲存並授權密碼庫.md?context=tutorial&mode=preview)，並測試一筆已儲存網站 URL 的登入項目。如果 Bitwarden 工作階段日後過期，請重新開啟**沙箱 → ⋮ → 密碼庫授權**並點擊**授權**以更新工作階段。

密碼庫已連接完成？繼續前往[連接你的電腦](../010-連接你的電腦/001-與電腦同步檔案.md?context=tutorial&mode=preview)。
