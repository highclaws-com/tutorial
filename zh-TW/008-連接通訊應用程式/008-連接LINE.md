# 連接 LINE

LINE 會將收到的訊息傳送至一個公開的 HTTPS 位址，稱為 Webhook。請先完成帳號設定，再從執行中的沙箱取得這個位址。

## 建立 Messaging API 頻道

1. 依照 [LINE 帳號設定指南](https://developers.line.biz/en/docs/messaging-api/getting-started/)建立 LINE 官方帳號，或在 [LINE Official Account Manager](https://manager.line.biz/) 中選擇你管理的帳號。
2. 在**設定 → Messaging API**（Settings → Messaging API）中啟用 Messaging API。請謹慎選擇頻道所屬的 Provider，因為 LINE 的這項設定一經確認便無法更改。
3. 使用同一個帳號登入 [LINE Developers Console](https://developers.line.biz/console/)，選取該 Provider 並開啟剛建立的 Messaging API 頻道。
4. 在 **Basic settings** 下複製 **Channel secret** 與 **Your user ID**；在 **Messaging API → Channel access token (long-lived)** 下點擊 **Issue** 並複製權杖。

## 儲存憑證

開啟**連接 → 即時通訊連接 → 連接 → LINE**（Connect → Messaging Apps → Connect → LINE）。將權杖貼入 **Channel Access Token**，將密鑰貼入 **Channel Secret**。在**進階選項**（Advanced options）下取消勾選**允許所有使用者使用**（Let anyone use this bot），並把你的 `U…` 使用者 ID 填入**允許的使用者**（Allowed Users）。若需要排程訊息，也在**主頻道**（Home Channel）填入同一個 ID。

![LINE 表單顯示 Channel Access Token、Channel Secret 與允許的使用者（Allowed Users）中填入的範例 LINE 使用者 ID](images/line-channel-credentials-and-user.webp)

點擊**連接**（Connect），接著[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。

## 在 LINE 設定 Webhook 位址

在 HighClaws 中，請已指派該連接器的助手協助取得公開位址，例如：

> 檢查我的 LINE Webhook 是否在 8646 連接埠的 `/line/webhook` 路徑上監聽。確認實際的連接埠與路徑後，僅針對該監聽程式建立一個暫時 HTTPS 通道。給我完整的 Webhook URL，並在測試期間保持通道運作。

1. 在 **Messaging API → Webhook settings** 中儲存完整 URL（例如 `https://line.example.com/line/webhook`），點擊 **Verify** 並開啟 **Use webhook**。如果驗證失敗，請確認通道正在運作，且網址中的路徑不多不少剛好出現一次。
2. 到官方帳號設定中關閉**自動回應訊息**（Auto-reply messages）與**加入好友的歡迎訊息**（Greeting messages）。用 LINE 掃描 **Messaging API** 分頁上的好友 QR Code，加入帳號後傳送「你好」。
3. 暫時位址會在通道關閉後失效。若要長期穩定使用，請[發佈到你自己的網域](../006-建置網頁與網站/004-發佈到你自己的網域.md?context=tutorial&mode=preview)，更新 Webhook URL 後重新驗證。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
