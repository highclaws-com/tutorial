# Slack 연결하기

Slack 워크스페이스에 앱을 설치할 수 있는 권한이 필요합니다. 같은 앱에서 서로 다른 토큰 두 개를 복사해야 하므로 Slack과 HighClaws를 별도의 탭에 열어 두세요.

## 채널 메시지용 Slack 앱 만들기

HighClaws에 표시되는 **Slack 앱 매니페스트**(Slack App Manifest)는 Slack의 이전 Assistant 화면을 기준으로 합니다. 새 앱을 만들 때는 Slack의 **From scratch** 옵션을 선택하고, 메시징 환경을 묻는 화면이 나오면 **Agent**를 고르세요.

1. [Your Apps](https://api.slack.com/apps)를 열고 **Create New App → From scratch**를 선택합니다. 봇 이름을 정하고 워크스페이스를 고른 뒤 **Create App**을 클릭합니다.
2. **OAuth & Permissions → Scopes → Bot Token Scopes**로 이동합니다. 답장용 `chat:write`, 멘션용 `app_mentions:read`, 공개 채널 및 멤버 확인용 `channels:read`, `channels:history`, `users:read`를 추가합니다. 비공개 채널에는 `groups:history`를, 파일 기능에는 `files:read`와 `files:write`를 추가하세요.
3. **Socket Mode**에서 **Enable Socket Mode**를 켭니다. 앱 수준 토큰 이름을 `bot-socket`으로 지정하고 `connections:write`를 추가한 뒤 **Generate**를 클릭해 `xapp-` 토큰을 복사합니다. 안내 창이 뜨지 않으면 **Basic Information → App-Level Tokens**에서 만드세요.
4. **Event Subscriptions**에서 **Enable Events**를 켭니다. **Subscribe to bot events**에 `app_mention`과 `message.channels`를 추가하고(비공개 채널에는 `message.groups` 추가) **Save Changes**를 클릭합니다.
5. **Install App → Install to Workspace**를 열고 **Allow**를 클릭합니다. 그런 다음 **OAuth & Permissions**에서 `xoxb-`로 시작하는 **Bot User OAuth Token**을 복사합니다. Slack에서 관리자 승인을 요청하는 경우 승인이 완료된 뒤 다음 단계로 진행하세요.

## HighClaws에 토큰 맞춰 입력하기

**연결 → 메신저 커넥터 → 연결 → Slack**(Connect → Messaging Apps → Connect → Slack)을 엽니다. **봇 토큰**(Bot Token)에 `xoxb-…`를, **앱 토큰**(App Token)에 `xapp-…`를 붙여넣으세요.

Slack에서 본인 프로필을 열고 **⋮ → 멤버 ID 복사**(Copy member ID)를 선택합니다. **고급 옵션**(Advanced options)에서 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제하고 해당 `U…` 또는 `W…` ID를 **허용된 사용자**(Allowed Users)에 붙여넣습니다. 예약 게시물을 보내려면 Slack 채널 이름을 클릭해 채널 ID를 복사한 뒤 **홈 채널**(Home Channel)에 입력하세요.

![봇 토큰(Bot Token)에 xoxb, 앱 토큰(App Token)에 xapp, 허용된 사용자(Allowed Users)에 멤버 ID가 입력된 Slack 커넥터 화면](images/slack-bot-app-tokens-and-member.webp)

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)합니다. Slack에서 실제 봇 이름을 골라 `/invite @your-bot`으로 채널에 초대한 다음, 봇을 멘션하고 "2 더하기 2는 뭐야?"라고 물어보세요. 응답이 없다면 채널 참여 여부, Socket Mode, 채널 이벤트 설정을 확인하세요. 권한이나 이벤트를 변경한 뒤에는 Slack 앱을 다시 설치해야 합니다.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
