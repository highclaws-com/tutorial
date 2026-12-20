# 連接 Discord

你需要擁有將應用程式新增至 Discord 伺服器的權限。請從一個你可以檢視並傳送訊息的頻道開始。

## 建立機器人

1. 在 [Discord Developer Portal](https://discord.com/developers/applications) 中選擇 **New Application**，輸入名稱、同意條款後點擊 **Create**。
2. 開啟 **Bot → Privileged Gateway Intents**，啟用 **Server Members Intent** 與 **Message Content Intent**，再點擊 **Save Changes**。**Presence Intent** 可以維持關閉。
3. 在 **Bot** 頁面找到 **Token**。新機器人請點擊 **Reset Token** 並立刻複製權杖；重設既有權杖會使舊權杖失效。

## 將機器人加入你的伺服器

1. 開啟 **Installation**，啟用 **Guild Install**，並在 **Install Link** 下方選擇 **Discord Provided Link**。
2. 在 **Default Install Settings → Guild Install** 下選取 `applications.commands` 與 `bot`。為機器人勾選 **View Channels**、**Send Messages** 與 **Read Message History**；若打算使用討論串，請一併勾選 **Send Messages in Threads**。

![Discord Default Install Settings 畫面，在 Guild Install 下方已選取 applications.commands 與 bot，並勾選 Send Messages](images/discord-guild-install-scopes.webp)

這份 [Discord 範例](https://docs.discord.com/developers/quick-start/getting-started)示範了設定權限範圍（scopes）的位置。補上上面列出的其他權限並儲存變更，接著複製 **Install Link**。開啟該連結、選擇 **Add to Server**、選取你的伺服器並授權機器人。

## 設定誰可以對話

1. 在 Discord 桌面應用程式中開啟**使用者設定 → 進階 → 開發者模式**（User Settings → Advanced → Developer Mode）。對你的名稱按右鍵並選擇**複製使用者 ID**（Copy User ID）；若想將機器人限制在單一頻道，請對該頻道按右鍵並選擇**複製頻道 ID**（Copy Channel ID）。
2. 開啟**連接 → 即時通訊連接 → 連接 → Discord**（Connect → Messaging Apps → Connect → Discord），貼上 **Bot Token**。展開**進階選項**（Advanced options），取消勾選**允許所有使用者使用**（Let anyone use this bot），再把你的數字 ID 貼進**允許的使用者**（Allowed Users）。
3. 個人使用時將**允許的角色**（Allowed Roles）留空即可；若要依身分組授權，請填入數字角色 ID。**允許的頻道**（Allowed Channels）可限制機器人回覆的頻道範圍；**主頻道**（Home Channel）則是用來接收排程貼文的數字頻道 ID。

![Discord 進階選項（Advanced options）畫面，已填寫一組允許的使用者 ID，並分列允許的角色（Allowed Roles）與允許的頻道（Allowed Channels）欄位](images/discord-user-and-channel-access.webp)

點擊**連接**（Connect），接著[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。

在伺服器頻道中輸入 `@`，選取你的機器人並問它「你看得到這則訊息嗎？」。HighClaws 將 Discord 私訊保留給配對用途，即使是已核准的使用者也在伺服器中對話。如果機器人離線，請檢查權杖與兩項 Intent 設定；若已上線卻沒有回應，請檢查頻道權限以及你的使用者 ID 與頻道 ID。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
