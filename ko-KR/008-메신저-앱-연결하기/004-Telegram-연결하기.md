# Telegram 연결하기

## Telegram에서 봇 만들기

1. [@BotFather](https://t.me/BotFather)를 열고 **시작**(Start)을 누른 뒤 `/newbot`을 보냅니다.
2. 봇의 표시 이름과 `bot`으로 끝나는 사용 가능한 사용자 이름을 지정합니다. 새 봇의 링크를 보관하고 HTTP API 토큰을 안전하게 복사해 두세요.
3. 개인용 봇이라면 [@userinfobot](https://t.me/userinfobot)에 메시지를 보내 본인 숫자 사용자 ID를 복사하세요. 봇 토큰은 절대 보내면 안 됩니다.

## 계정 연결하기

**연결 → 메신저 커넥터 → 연결 → Telegram**(Connect → Messaging Apps → Connect → Telegram)을 열고 콜론 앞의 숫자를 포함한 전체 **봇 토큰**(Bot Token)을 붙여넣습니다. **고급 옵션**(Advanced options) 아래에서 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제하고 **허용된 사용자**(Allowed Users)에 숫자만 사용해 본인 사용자 ID를 입력하세요. 토큰 앞부분의 숫자는 봇 자체를 식별하는 번호입니다.

허용된 사용자가 한 명뿐이고 **홈 채널**(Home Channel)을 비워 두면 HighClaws가 해당 ID를 홈 채널로 사용합니다. 여러 명을 허용하는 경우에는 예약 메시지를 받을 숫자 사용자 ID 하나를 여기에 입력하세요. **홈 채널 이름**(Home Channel Name)은 선택 입력 라벨입니다.

![Telegram 봇 토큰(Bot Token)과 숫자 허용된 사용자(Allowed Users) ID가 입력되고 누구나 이 봇을 사용할 수 있도록 허용(Let anyone use this bot) 체크가 해제된 화면](images/telegram-private-user.webp)

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)하세요. 새 봇 링크를 열어 **시작**을 누르고 "오늘 무슨 요일이야?"라고 보내 봅니다.

## 그룹에서 봇 사용하기

봇을 그룹에 초대하고 봇이 보낸 메시지에 직접 답장하세요. 일반적인 `@` 멘션을 놓친다면 **@BotFather**를 열어 `/mybots`를 보내고 봇을 선택한 뒤 **Bot Settings → Group Privacy → Turn off**를 선택합니다. 이렇게 하면 봇이 그룹의 모든 메시지를 볼 수 있게 됩니다. 설정이 적용되려면 봇을 그룹에서 내보냈다가 다시 초대해야 합니다. 그다음 허용된 계정에서 봇을 멘션해 보세요.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
