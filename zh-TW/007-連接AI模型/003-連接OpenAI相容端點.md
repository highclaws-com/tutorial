# 連接 OpenAI 相容端點

如果你的團隊或供應商自行架設了與 OpenAI 相容的 Chat Completions API，可以直接將它連接進來。

## 輸入端點資訊

開啟**連接 → AI 模型 → 連接**（Connect → AI Models → Connect），選取 **OpenAI-compatible**：

| 欄位 | 填寫內容 |
|---|---|
| **Base URL** | 公開可存取的 HTTPS 端點網址。如果供應商要求加上 `/v1`，請一併填入（例如 `https://models.example.com/v1`）。 |
| **API Token** | 該端點核發的 Bearer 金鑰。 |
| **預設模型 ID**（Default Model ID） | API 請求預期的確切模型識別碼（例如 `research-model`）。 |

若你的供應商支援，可以在**進階選項 → API 協定**（Advanced options → API protocol）中切換為 **Responses API**。

![OpenAI-compatible 端點表單，填入範例 Base URL，並框選標示出測試連接（Test Connection）按鈕](images/compatible-endpoint-test-connection.webp)

## 測試並指派端點

你的端點必須能從網際網路透過 HTTPS 連線（測試階段會拒絕私有區網位址），同時建議支援工具呼叫（tool calling）與足夠的上下文長度，以處理助手的各項工作。

點擊**測試連接**（Test Connection），驗證通過後點擊**連接**（Connect）。接著[將已儲存的連接指派給助手](001-使用API金鑰連接模型.md?context=tutorial&mode=preview)，並在首頁傳送一則測試訊息，確認它能正常回覆。

下一章：[連接通訊應用程式](../008-連接通訊應用程式/001-儲存並指派通訊應用程式.md?context=tutorial&mode=preview)。
