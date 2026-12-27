# 使用 OAuth 連接模型

部分模型訂閱服務讓你直接使用現有的供應商帳戶登入，不需另外建立 API 金鑰。開啟**連接 → AI 模型 → 連接**（Connect → AI Models → Connect），選擇你的供應商。

## OpenAI Codex

1. 選取 **OpenAI Codex (OAuth)**，點擊**開啟登入頁面**（Open the sign-in page），並在你的 OpenAI 帳戶中核准存取權限。
2. 核准之後，瀏覽器會重新導向至 `http://localhost:1455/auth/callback?code=...`，並顯示「**無法連上這個網站**」頁面。**這個錯誤頁面是正常且符合預期的。**請不要關閉分頁：從瀏覽器網址列複製完整 URL，貼到主控台的**回呼 URL**（Callback URL）欄位，然後點擊**繼續**（Continue）。

![OpenAI Codex 登入視窗，在繼續（Continue）上方框選標示出回呼 URL（Callback URL）欄位](images/codex-callback-url-field.webp)

3. 通過驗證後，開啟**預設模型 ID**（Default Model ID），從回傳的 `openai/...` 模型中選擇一個。

連接後，你還可以[用語音和助手對話](../001-快速開始/003-開啟你的首頁.md?context=tutorial&mode=preview)。

## xAI Grok

1. 選取 **xAI Grok (OAuth)**，點擊**開啟登入頁面**（Open the sign-in page），並記下下方顯示的一次性裝置代碼。
2. 登入你的 xAI 帳戶並核准該代碼，接著返回主控台點擊**繼續**（Continue）。

![xAI Grok 表單，在範例裝置代碼上方框選標示出開啟登入頁面（Open the sign-in page）](images/grok-open-sign-in-page.webp)

如果看到**登入尚未確認**（Sign-in is not approved yet）提示，請先在 xAI 分頁完成確認，再重新點擊**繼續**。

![xAI Grok 視窗，在繼續（Continue）上方框選標示出尚未核准的提示訊息](images/grok-approval-pending-message.webp)

3. 在**預設模型 ID**（Default Model ID）中選取一個 `grok-...` 識別碼。

## 測試並指派模型

點擊**測試連接**（Test Connection），通過後點擊**連接**（Connect）。最後，[將已儲存的模型指派給你的助手](001-使用API金鑰連接模型.md?context=tutorial&mode=preview)，並在首頁傳送一則測試訊息。如果日後在供應商帳戶中撤銷了存取權限，只要重新建立一個 OAuth 連接並重新指派即可。

完成模型連接了嗎？繼續前往[連接通訊應用程式](../008-連接通訊應用程式/001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。
