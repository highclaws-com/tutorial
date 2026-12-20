# iMessage용 Photon 연결하기

iMessage가 활성화된 전화번호와 Photon Spectrum 프로젝트가 필요합니다. Photon은 어시스턴트가 메시지를 받고 답장할 때 사용하는 iMessage 회선을 제공합니다.

## 두 번호와 프로젝트 자격 증명 확인하기

1. [Photon](https://app.photon.codes/)을 열고 **Spectrum**이 활성화된 프로젝트를 만들거나 선택합니다.
2. 본인의 iMessage 전화번호를 Spectrum 사용자로 등록하고 Photon이 해당 사용자에게 할당한 회선 번호를 기록해 두세요. 본인 휴대폰이 메시지를 보내면 할당된 회선이 이를 수신합니다.
3. **Spectrum 프로젝트 ID**(보통 `sp-…`)와 **프로젝트 시크릿**을 확인합니다. 대시보드의 프로젝트 ID는 별개의 값입니다. 대시보드 ID만 보인다면 프로젝트 소유자에게 Spectrum 자격 증명과 할당된 회선 번호를 요청하세요.

## 연결 및 테스트하기

**연결 → 메신저 커넥터 → 연결 → Photon (iMessage)**(Connect → Messaging Apps → Connect → Photon (iMessage))를 열고 **프로젝트 ID**(Project ID)에 Spectrum ID를, **프로젝트 시크릿**(Project Secret)에 시크릿을 입력합니다.

**고급 옵션**(Advanced options)을 펼쳐 **누구나 이 봇을 사용할 수 있도록 허용**(Let anyone use this bot)의 체크를 해제합니다. **허용된 사용자**(Allowed Users)에 등록한 본인 전화번호를 `+`와 국가 번호를 포함해 입력하되(`+12025550123` 등), 공백, 괄호, 하이픈은 넣지 마세요. 첫 테스트에서는 **홈 채널**(Home Channel)을 비워 둡니다.

![프로젝트 ID(Project ID), 프로젝트 시크릿(Project Secret), 그리고 허용된 사용자(Allowed Users)에 발신자의 국제 전화번호가 입력된 Photon 화면](images/photon-spectrum-and-sender-number.webp)

**연결**(Connect)을 클릭한 뒤 [저장한 커넥터를 어시스턴트에 할당](001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview)합니다. **메시지**(Messages) 앱에서 할당된 회선 번호로 새 iMessage를 시작해 "여기서 답장할 수 있나요?"라고 보내 보세요. 답장이 오지 않으면 iMessage가 이메일 주소가 아니라 등록된 전화번호로 발송되고 있는지, 그리고 번호가 **허용된 사용자**와 일치하는지 확인하세요.

다음으로 [비밀번호 금고 연결하기](../009-비밀번호-금고-연결하기/001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)로 이어 가세요.
