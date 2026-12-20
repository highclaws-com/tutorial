# Lark 또는 Feishu 연결하기

워크스페이스에 맞는 개발자 콘솔([Lark](https://open.larksuite.com/app) 또는 [Feishu](https://open.feishu.cn/app))을 사용하세요. 앱 게시 시 관리자 승인이 필요할 수 있습니다.

## 이벤트 구독 전에 앱을 만들고 연결하기

1. 사내 전용 기업 앱을 생성해 이름을 지정하고 **Bot** 기능을 추가합니다.
2. **Permission Management**에서 메시지 수신용 `im:message`와 답장용 `im:message:send_as_bot` 권한을 요청합니다. 첨부 파일에는 `im:resource`, 그룹 정보 확인에는 `im:chat`과 `im:chat:readonly`를 추가하세요.
3. **Credentials & Basic Info**를 열어 `cli_`로 시작하는 **App ID**와 **App Secret**을 복사합니다.
4. HighClaws에서 **연결 → 메신저 커넥터 → 연결 → 飞书/Lark**(Connect → Messaging Apps → Connect → 飞书/Lark)를 엽니다. **도메인**(Domain)은 기본적으로 **飞书**로 선택되어 있으므로, 글로벌 워크스페이스라면 **Lark**로 전환한 뒤 같은 앱의 두 값을 **앱 ID**(App ID)와 **앱 시크릿**(App Secret)에 붙여넣으세요.

![飞书 옆에 글로벌 Lark 도메인이 선택되어 있고 앱 ID(App ID)와 앱 시크릿(App Secret) 입력란이 표시된 화면](images/lark-domain-and-app-credentials.webp)

비공개로 사용하려면 **고급 옵션**(Advanced options)을 펼쳐 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제하고 **허용된 사용자**(Allowed Users)에 본인의 `ou_…` Open ID를 입력합니다. 이 앱 전용 ID는 앱 관리자에게 문의해 확인하세요. 그룹에서 사용할 경우 허용할 모든 발신자의 Open ID를 함께 입력해야 합니다. **홈 채널**(Home Channel)에는 예약 게시물을 보낼 `oc_…` 채팅 ID를 입력합니다.

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)합니다. 샌드박스는 계속 실행 상태로 두세요. 이벤트 구독을 저장할 때 개발자 콘솔이 활성 연결 여부를 확인합니다.

## 이벤트 구독 및 게시하기

1. 개발자 콘솔의 **Events and Callbacks → Event Configuration**으로 돌아가 장기 연결 옵션(**WebSocket**)을 선택하고 `im.message.receive_v1`을 구독한 뒤 저장합니다.
2. 대화형 승인 카드를 사용한다면 **Callback Configuration**을 열어 같은 연결 방식을 선택하고 `card.action.trigger`를 추가하세요.
3. 새 버전을 만들어 게시합니다. 사용 가능 범위에 본인과 테스터를 포함하고, 필요한 경우 관리자 승인을 기다리세요. 나중에 권한이나 구독을 변경했다면 다시 게시해야 반영됩니다.

봇에게 다이렉트 메시지를 보내 확인하세요. 그룹 테스트를 하려면 봇을 그룹에 추가한 뒤 허용된 계정에서 `@`로 멘션하면 됩니다. 연결이 저장되지 않으면 **도메인**(Domain), 앱 자격 증명, **연결된 샌드박스**(Linked Sandboxes)부터 확인하세요.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
