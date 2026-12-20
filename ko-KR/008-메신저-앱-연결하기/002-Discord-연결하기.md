# Discord 연결하기

Discord 서버에 앱을 추가할 수 있는 권한이 필요합니다. 메시지를 보고 보낼 수 있는 채널에서 시작하세요.

## 봇 만들기

1. [Discord Developer Portal](https://discord.com/developers/applications)에서 **New Application**을 선택하고 이름을 입력한 뒤 약관에 동의하고 **Create**를 클릭합니다.
2. **Bot → Privileged Gateway Intents**를 열고 **Server Members Intent**와 **Message Content Intent**를 활성화한 다음 **Save Changes**를 클릭합니다. **Presence Intent**는 꺼 두어도 됩니다.
3. **Bot** 화면에서 **Token** 항목을 찾습니다. 새 봇이라면 **Reset Token**을 클릭하고 표시된 토큰을 즉시 복사하세요. 기존 토큰을 재설정하면 이전 토큰은 무효화됩니다.

## 서버에 봇 추가하기

1. **Installation**을 열고 **Guild Install**을 활성화한 뒤 **Install Link** 아래에서 **Discord Provided Link**를 선택합니다.
2. **Default Install Settings → Guild Install** 아래에서 `applications.commands`와 `bot`을 선택합니다. 봇에 **View Channels**, **Send Messages**, **Read Message History** 권한을 부여하고, 스레드를 사용할 계획이라면 **Send Messages in Threads**도 추가하세요.

![Guild Install 아래 applications.commands와 bot, 그리고 Send Messages가 선택된 Discord Default Install Settings 화면](images/discord-guild-install-scopes.webp)

스코프 설정 위치는 [Discord 예제](https://docs.discord.com/developers/quick-start/getting-started)에서 확인할 수 있습니다. 위의 나머지 권한을 추가해 변경 사항을 저장한 뒤 **Install Link**를 복사해 엽니다. **Add to Server**를 선택하고 서버를 고른 다음 봇을 승인하세요.

## 대화할 수 있는 사용자 지정하기

1. Discord 데스크톱 앱에서 **사용자 설정 → 고급 → 개발자 모드**(User Settings → Advanced → Developer Mode)를 켭니다. 본인 이름을 마우스 오른쪽 버튼으로 클릭해 **사용자 ID 복사**(Copy User ID)를 선택하세요. 봇을 특정 채널 하나로 제한하려면 해당 채널을 마우스 오른쪽 버튼으로 클릭해 **채널 ID 복사**(Copy Channel ID)를 선택합니다.
2. **연결 → 메신저 커넥터 → 연결 → Discord**(Connect → Messaging Apps → Connect → Discord)를 열고 **봇 토큰**(Bot Token)을 붙여넣습니다. **고급 옵션**(Advanced options) 아래에서 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제하고 숫자 ID를 **허용된 사용자**(Allowed Users)에 붙여넣으세요.
3. 개인 용도라면 **허용된 역할**(Allowed Roles)은 비워 두면 됩니다. 역할별로 접근을 허용하려면 숫자 역할 ID를 입력하세요. **허용된 채널**(Allowed Channels)은 봇이 응답할 채널을 제한하며, **홈 채널**(Home Channel)은 예약 게시물을 보낼 숫자 채널 ID입니다.

![허용된 사용자 ID와 함께 허용된 역할(Allowed Roles), 허용된 채널(Allowed Channels) 입력란이 별도로 표시된 Discord 고급 옵션(Advanced options) 화면](images/discord-user-and-channel-access.webp)

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)하세요.

서버 채널에서 `@`를 입력해 봇을 선택하고 "이 메시지가 보이나요?"라고 물어보세요. HighClaws는 Discord 다이렉트 메시지(DM)를 페어링 용도로 예약해 두므로 승인된 사용자도 서버 채널에서 대화합니다. 봇이 오프라인 상태라면 토큰과 두 가지 Intent 설정을 확인하고, 온라인인데 응답이 없다면 채널 권한과 사용자·채널 ID를 확인하세요.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
