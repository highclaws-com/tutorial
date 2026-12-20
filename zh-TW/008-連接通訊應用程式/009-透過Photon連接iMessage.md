# 透過 Photon 連接 iMessage

你需要一組已啟用 iMessage 的手機號碼以及一個 Photon Spectrum 專案。Photon 會提供一組 iMessage 號碼，供你的助手接收與回覆訊息。

## 找出兩組號碼與專案憑證

1. 開啟 [Photon](https://app.photon.codes/)，建立或選取一個已啟用 **Spectrum** 的專案。
2. 將你自己的 iMessage 號碼註冊為 Spectrum 使用者，並記下 Photon 指派給該使用者的線路號碼。你的手機負責傳送訊息，指派的線路負責接收。
3. 找出 **Spectrum 專案 ID**（通常為 `sp-…`）與其**專案密鑰**。儀表板上的專案 ID 屬於另一組不同的數值；如果你只看得到儀表板 ID，請向專案擁有者索取 Spectrum 憑證與你獲派的線路號碼。

## 連接並測試

開啟**連接 → 即時通訊連接 → 連接 → Photon (iMessage)**（Connect → Messaging Apps → Connect → Photon (iMessage)），將 Spectrum ID 填入**專案 ID**（Project ID），將其密鑰填入**專案密鑰**（Project Secret）。

展開**進階選項**（Advanced options），取消勾選**允許所有使用者使用**（Let anyone use this bot）。在**允許的使用者**（Allowed Users）中輸入你註冊的號碼，需加上 `+` 與國碼（例如 `+12025550123`），且不要包含空格、括號或連字號。初次測試時可將**主頻道**（Home Channel）留空。

![Photon 表單顯示專案 ID（Project ID）、專案密鑰（Project Secret），以及填入允許的使用者（Allowed Users）的發訊者國際號碼](images/photon-spectrum-and-sender-number.webp)

點擊**連接**（Connect），接著[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。在**訊息**（Messages）App 中，向指派的線路號碼傳送一則新 iMessage：「你可以在這裡回覆嗎？」。如果沒有回應，請確認 iMessage 是透過已註冊的手機號碼發送（而非電子郵件地址），並且該號碼與**允許的使用者**一致。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
