# 連接 Slack

你需要擁有在 Slack 工作區安裝應用程式的權限。請將 Slack 與 HighClaws 開啟在兩個分頁中，因為你會從同一個應用程式複製兩組不同的權杖。

## 建立用於頻道訊息的 Slack 應用程式

HighClaws 中顯示的 **Slack App 資訊清單**（Slack App Manifest）採用的是 Slack 較舊的 Assistant 檢視。建立新應用程式時，請選擇 Slack 的 **From scratch** 選項；如果 Slack 詢問訊息互動體驗，請選擇 **Agent**。

1. 開啟 [Your Apps](https://api.slack.com/apps)，選擇 **Create New App → From scratch**。為機器人命名、選擇工作區，然後點擊 **Create App**。
2. 前往 **OAuth & Permissions → Scopes → Bot Token Scopes**。加入 `chat:write`（用於回覆）、`app_mentions:read`（用於接收提及），以及 `channels:read`、`channels:history` 與 `users:read`（用於公開頻道與成員）。若需支援私人頻道，請加入 `groups:history`；若需處理檔案，請加入 `files:read` 與 `files:write`。
3. 在 **Socket Mode** 下開啟 **Enable Socket Mode**。將應用程式層級權杖命名為 `bot-socket`，加入 `connections:write` 後點擊 **Generate**，並複製 `xapp-` 開頭的權杖。如果沒有出現提示視窗，請改從 **Basic Information → App-Level Tokens** 建立。
4. 在 **Event Subscriptions** 下開啟 **Enable Events**，並在 **Subscribe to bot events** 中新增 `app_mention` 與 `message.channels`（私人頻道請再加入 `message.groups`），最後點擊 **Save Changes**。
5. 開啟 **Install App → Install to Workspace** 並點擊 **Allow**，接著從 **OAuth & Permissions** 複製以 `xoxb-` 開頭的 **Bot User OAuth Token**。如果 Slack 要求管理員核准，請先等待核准後再繼續。

## 在 HighClaws 中對應填入權杖

開啟**連接 → 即時通訊連接 → 連接 → Slack**（Connect → Messaging Apps → Connect → Slack）。將 `xoxb-…` 貼入 **Bot Token**，並將 `xapp-…` 貼入 **App Token**。

在 Slack 中開啟你的個人資料，選擇 **⋮ → 複製成員 ID**（Copy member ID）。在**進階選項**（Advanced options）下取消勾選**允許所有使用者使用**（Let anyone use this bot），將這組 `U…` 或 `W…` ID 貼入**允許的使用者**（Allowed Users）。如需排程貼文，點擊該 Slack 頻道名稱並將其頻道 ID 複製到**主頻道**（Home Channel）。

![Slack 連接器畫面，在 Bot Token 填入 xoxb、App Token 填入 xapp，並在允許的使用者（Allowed Users）填入成員 ID](images/slack-bot-app-tokens-and-member.webp)

點擊**連接**（Connect），接著[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。在 Slack 中以 `/invite @your-bot` 邀請機器人加入頻道（選擇其實際名稱），標記它並詢問「二加二等於多少？」。若機器人沒有回應，請檢查頻道成員資格、Socket Mode 與頻道事件設定。變更權限或事件後，請重新安裝 Slack 應用程式。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
