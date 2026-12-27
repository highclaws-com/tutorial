# OAuth로 모델 연결하기

일부 모델 구독 서비스는 API 키를 만들지 않고 기존 제공업체 계정으로 로그인해 연결할 수 있습니다. **연결 → AI 모델 → 연결**(Connect → AI Models → Connect)을 열고 제공업체를 선택하세요.

## OpenAI Codex

1. **OpenAI Codex (OAuth)** 항목을 선택하고 **로그인 페이지 열기**(Open the sign-in page)를 클릭한 뒤 OpenAI 계정에서 액세스를 승인합니다.
2. 승인하면 브라우저가 `http://localhost:1455/auth/callback?code=...` 주소로 이동하면서 "**사이트에 연결할 수 없음**" 오류 페이지를 표시합니다. **이 오류 페이지는 정상이며 예상된 동작입니다.** 탭을 닫지 말고 브라우저 주소창의 전체 URL을 복사해 콘솔의 **콜백 URL**(Callback URL) 입력란에 붙여넣은 다음 **계속**(Continue)을 클릭하세요.

![계속(Continue) 버튼 위의 콜백 URL(Callback URL) 입력란이 테두리로 강조된 OpenAI Codex 로그인 대화 상자](images/codex-callback-url-field.webp)

3. 인증이 완료되면 **기본 모델 ID**(Default Model ID)를 열어 불러온 `openai/...` 모델 중 하나를 선택합니다.

이 연결을 사용하면 [어시스턴트와 음성으로 대화](../001-빠른-시작/003-홈페이지-열기.md?context=tutorial&mode=preview)할 수도 있습니다.

## xAI Grok

1. **xAI Grok (OAuth)** 항목을 선택하고 **로그인 페이지 열기**(Open the sign-in page)를 클릭한 뒤 아래에 표시되는 일회용 기기 코드를 확인합니다.
2. xAI 계정에 로그인해 해당 코드를 승인한 다음 콘솔로 돌아와 **계속**(Continue)을 클릭합니다.

![예시 기기 코드 위의 로그인 페이지 열기(Open the sign-in page) 링크가 테두리로 강조된 xAI Grok 입력 화면](images/grok-open-sign-in-page.webp)

**로그인이 아직 승인되지 않았습니다**(Sign-in is not approved yet) 메시지가 나타나면 xAI 탭에서 승인을 마친 뒤 **계속**을 다시 클릭하세요.

![계속(Continue) 버튼 위의 승인 대기 메시지가 테두리로 강조된 xAI Grok 대화 상자](images/grok-approval-pending-message.webp)

3. **기본 모델 ID**(Default Model ID)에서 `grok-...` 식별자를 선택합니다.

## 모델 테스트 및 할당하기

**연결 테스트**(Test Connection)를 클릭하고 통과하면 **연결**(Connect)을 클릭합니다. 마지막으로 [저장한 모델을 어시스턴트에 할당](001-API-키로-모델-연결하기.md?context=tutorial&mode=preview)한 뒤 홈페이지에서 테스트 메시지를 보내 확인하세요. 나중에 제공업체 계정에서 액세스 권한을 취소한 경우에는 새 OAuth 연결을 만들어 다시 할당하면 됩니다.

모델 연결을 마쳤나요? 이제 [메신저 앱 연결하기](../008-메신저-앱-연결하기/001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)로 이어 가세요.
