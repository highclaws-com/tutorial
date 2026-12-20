# 連接 Buzz

如果你還沒有安裝 Buzz，請前往官方網站 [buzz.xyz](https://buzz.xyz/) 下載。Buzz 為開源軟體，提供適用於大多數平台的用戶端應用程式。

請向社群管理員索取一組給助手使用的新 Buzz 邀請連結，以及一個可一起測試的頻道權限。儲存邀請後機器人便會加入社群；將連接器指派給助手後，助手端就會開始參與對話。

## 使用專屬身分加入

1. 開啟**連接 → 即時通訊連接 → 連接 → Buzz**（Connect → Messaging Apps → Connect → Buzz），將完整的 HTTPS 邀請連結貼進**邀請 URL**（Invite URL）。連結應包含 `/invite/` 與後續的邀請碼。
2. 展開**進階選項**（Advanced options）。將 **Nostr 私鑰**（Nostr Private Key）留空即可替助手建立新身分；只有在既有的 `nsec1…` 金鑰專屬於機器人時才填入。
3. 若要限制為私人存取，請取消勾選**允許所有使用者使用**（Let anyone use this bot），並把你自己的公鑰（`npub…` 或十六進位格式）貼到**允許的使用者**（Allowed Users）中。若找不到自己的公鑰，請向社群管理員詢問。切勿將私鑰填入此欄位。
4. 將**關注的頻道**（Watched Channels）留空即可監聽機器人加入的所有頻道。若要縮小範圍，請向管理員取得頻道 ID（UUID）並以半形逗號分隔。**主頻道**（Home Channel）用來設定排程貼文的目標，預設為明確列出的第一個頻道。

![Buzz 的邀請 URL（Invite URL）欄位顯示範例社群邀請連結，下方為進階選項（Advanced options）](images/buzz-community-invite.webp)

請檢閱表單中附上的 Block Buzz 條款。點擊**連接**（Connect），再[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。

## 確認機器人是否回覆

在機器人已加入的頻道中輸入 `@`，選取機器人並問它「你看得到這個頻道嗎？」。獲得許可的傳訊者也可以直接傳送私訊而不必標記。如果儲存失敗，請向管理員確認邀請連結；如果儲存成功但機器人沒有回應，請檢查**已連結的沙箱**（Linked Sandboxes）、傳訊者的公鑰與關注的頻道 ID。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
