# LINE 연결하기

LINE은 수신 메시지를 웹훅(webhook)이라는 공개 HTTPS 주소로 전달합니다. 먼저 계정을 설정한 뒤 실행 중인 샌드박스에서 이 주소를 받아 설정합니다.

## Messaging API 채널 만들기

1. [LINE 계정 설정 가이드](https://developers.line.biz/en/docs/messaging-api/getting-started/)에 따라 LINE 공식 계정을 만들거나 [LINE Official Account Manager](https://manager.line.biz/)에서 관리 중인 계정을 선택합니다.
2. **설정 → Messaging API**(Settings → Messaging API)에서 Messaging API를 활성화합니다. 채널을 소유할 프로바이더(provider)는 한 번 정하면 바꿀 수 없으므로 신중히 선택하세요.
3. 같은 계정으로 [LINE Developers Console](https://developers.line.biz/console/)에 로그인해 해당 프로바이더를 고르고 새로 생성된 Messaging API 채널을 엽니다.
4. **Basic settings**에서 **Channel secret**과 **Your user ID**를 복사합니다. **Messaging API → Channel access token (long-lived)** 항목에서 **Issue**를 클릭해 토큰을 발급받고 복사하세요.

## 자격 증명 저장하기

**연결 → 메신저 커넥터 → 연결 → LINE**(Connect → Messaging Apps → Connect → LINE)을 엽니다. **채널 액세스 토큰**(Channel Access Token)에 토큰을, **채널 시크릿**(Channel Secret)에 시크릿을 붙여넣습니다. **고급 옵션**(Advanced options)에서 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제하고 본인의 `U…` 사용자 ID를 **허용된 사용자**(Allowed Users)에 입력합니다. 예약 메시지를 받으려면 **홈 채널**(Home Channel)에도 같은 ID를 입력하세요.

![채널 액세스 토큰(Channel Access Token), 채널 시크릿(Channel Secret), 그리고 예시 LINE 사용자 ID가 입력된 허용된 사용자(Allowed Users) 화면](images/line-channel-credentials-and-user.webp)

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)합니다.

## LINE에 웹훅 주소 등록하기

HighClaws에서 연결된 어시스턴트에게 공개 주소를 준비해 달라고 요청하세요. 예를 들면 다음과 같습니다.

> 내 LINE 웹훅이 8646 포트의 `/line/webhook` 경로에서 대기 중인지 확인해 주세요. 실제 포트와 경로를 확인한 뒤 해당 리스너에만 연결되는 임시 HTTPS 터널을 만들어 전체 웹훅 URL을 알려 주고, 테스트하는 동안 터널을 계속 실행해 두세요.

1. **Messaging API → Webhook settings**에 전체 URL(예: `https://line.example.com/line/webhook`)을 저장합니다. **Verify**를 클릭하고 **Use webhook**을 켭니다. 검증에 실패하면 터널이 실행 중인지, 주소에 경로가 중복 없이 정확히 한 번 들어 있는지 확인하세요.
2. 공식 계정 설정에서 **자동 응답 메시지**(Auto-reply messages)와 **가입 인사**(Greeting messages)를 끕니다. **Messaging API** 탭의 친구 추가 QR 코드를 LINE으로 스캔해 계정을 추가하고 "안녕하세요"라고 보내 보세요.
3. 임시 주소는 터널이 닫히면 작동이 멈춥니다. 꾸준히 사용하려면 [본인 도메인에 게시](../006-웹페이지와-웹사이트-만들기/004-본인-도메인에-게시하기.md?context=tutorial&mode=preview)한 뒤 웹훅 URL을 업데이트하고 다시 검증하세요.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
