# 連接 Lark 或飛書

請前往對應工作區的開發者主控台：[Lark](https://open.larksuite.com/app) 或[飛書](https://open.feishu.cn/app)。發佈應用程式時可能需要管理員核准。

## 先建立並連接應用程式，再設定訂閱

1. 建立一個企業內部應用程式，為其命名並新增**機器人**（Bot）功能。
2. 在**權限管理**（Permission Management）中申請 `im:message`（接收訊息）與 `im:message:send_as_bot`（回覆訊息）。若需支援附件請加上 `im:resource`，若需取得群組資訊請加上 `im:chat` 與 `im:chat:readonly`。
3. 開啟**憑證與基礎資訊**（Credentials & Basic Info），複製以 `cli_` 開頭的 **App ID** 與 **App Secret**。
4. 在 HighClaws 中開啟**連接 → 即時通訊連接 → 連接 → 飞书/Lark**（Connect → Messaging Apps → Connect → 飞书/Lark）。**網域**（Domain）預設為**飞书**；若是國際版工作區，請切換為 **Lark**，並貼上同一個應用程式的兩組憑證。

![在「飞书」旁選取了國際版 Lark 網域，下方顯示 App ID 與 App Secret 欄位](images/lark-domain-and-app-credentials.webp)

若要限制為私人存取，請展開**進階選項**（Advanced options），取消勾選**允許所有使用者使用**（Let anyone use this bot），並在**允許的使用者**（Allowed Users）中輸入你的 `ou_…` Open ID（可向應用程式管理員查詢此專屬應用程式的 ID）。若要在群組中使用，請一併填入每位獲准傳訊者的 Open ID。**主頻道**（Home Channel）則填入 `oc_…` 聊天室 ID，用於接收排程貼文。

點擊**連接**（Connect），接著[將已儲存的連接器指派給你的助手](001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。請保持沙箱處於運作狀態，因為你在開發者主控台儲存訂閱時，系統會檢查連線是否處於啟用狀態。

## 訂閱事件並發佈

1. 回到**事件與回呼 → 事件設定**（Events and Callbacks → Event Configuration），選擇長連線選項（**WebSocket**），訂閱 `im.message.receive_v1` 並儲存。
2. 若需使用互動式簽核卡片，請開啟**回呼設定**（Callback Configuration），選取相同的連線類型並新增 `card.action.trigger`。
3. 建立並發佈版本，在可用範圍中加入你自己與測試人員，並等候所需的管理員核准。日後若變更權限或訂閱設定，皆須重新發佈版本才會生效。

傳送一則私訊給機器人測試；若要測試群組，請將機器人加入群組並從已核准的帳戶 `@` 提及它。若無法儲存連線，請先檢查**網域**（Domain）、應用程式憑證以及**已連結的沙箱**（Linked Sandboxes）。

繼續前往[連接密碼庫](../009-連接密碼庫/001-儲存並授權密碼庫.md?context=tutorial&mode=preview)。
