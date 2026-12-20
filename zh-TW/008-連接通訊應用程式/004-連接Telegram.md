# 連接 Telegram

## 在 Telegram 中建立機器人

1. 開啟 [@BotFather](https://t.me/BotFather)，點擊**開始**（Start）並傳送 `/newbot`。
2. 幫機器人取一個顯示名稱，以及一個尚未被使用、以 `bot` 結尾的使用者名稱。保留新機器人的連結，複製其 HTTP API 權杖並妥善保密。
3. 若要設為個人機器人，請傳訊息給 [@userinfobot](https://t.me/userinfobot) 並複製你的數字使用者 ID。切勿把機器人權杖傳給它。

## 連接你的帳戶

開啟**連接 → 即時通訊連接 → 連接 → Telegram**（Connect → Messaging Apps → Connect → Telegram），貼上完整的 **Bot Token**（包含冒號前的數字）。在**進階選項**（Advanced options）下取消勾選**允許所有使用者使用**（Let anyone use this bot），並把你的使用者 ID 填入**允許的使用者**（Allowed Users），僅限輸入數字。權杖開頭的數字是用來識別機器人的。

若只允許一位使用者且**主頻道**（Home Channel）留空，HighClaws 會自動使用該 ID 作為主頻道。如果允許多位使用者，請在此填入一組數字使用者 ID，以接收排程訊息。**主頻道名稱**（Home Channel Name）為選填標籤。

![Telegram 表單顯示 Bot Token 與一組允許的使用者（Allowed Users）數字 ID，且已取消勾選允許所有使用者使用（Let anyone use this bot）](images/telegram-private-user.webp)

點擊**連接**（Connect），然後[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。開啟新機器人的連結，點擊**開始**並傳送「今天星期幾？」。

## 在群組中使用機器人

邀請機器人加入群組後，可以直接回覆它的其中一則訊息。如果它漏接普通的 `@` 標記，請開啟 **@BotFather**、傳送 `/mybots`、選取你的機器人並選擇 **Bot Settings → Group Privacy → Turn off**，讓機器人能夠讀取所有群組訊息。請先將它移出群組再重新加入，設定才會生效；之後從已核准的帳戶標記機器人即可。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
