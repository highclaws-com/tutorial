# Bitwarden 연결하기

Bitwarden 금고를 연결하면 어시스턴트가 공유 브라우저에서 웹사이트 로그인 정보를 입력할 수 있습니다. 어시스턴트에 필요한 로그인 정보만 담은 전용 금고나 계정을 사용하세요.

## Bitwarden API 키 복사하기

Bitwarden 웹 금고에 로그인한 뒤 **설정 → 보안 → 키 → API 키 보기**(Settings → Security → Keys → View API Key)를 열고 마스터 비밀번호를 입력해 개인 API 자격 증명을 확인합니다.

## Bitwarden 연결 저장하기

**연결 → 비밀번호 금고 → 연결**(Connect → Password Vaults → Connect)을 열고 **Bitwarden**을 선택합니다.

| 항목 | 입력 내용 |
|---|---|
| **Client ID** | `user.`으로 시작하는 개인 API Client ID입니다. |
| **Client Secret** | 일치하는 개인 API Client Secret입니다. |
| **마스터 비밀번호**(Master Password) | 이 금고의 잠금을 해제하는 마스터 비밀번호입니다(눈 아이콘을 클릭해 붙여넣은 내용을 확인할 수 있습니다). |
| **서버 URL**(Server URL), **고급 옵션**(Advanced options) 아래 | 미국 Bitwarden 클라우드를 사용하는 경우 기본값을 유지하고, EU Bitwarden 또는 셀프 호스팅 HTTPS 금고를 사용하는 경우 해당 URL을 입력합니다. |

![예시 값이 입력되고 연결(Connect) 버튼이 강조 표시된 Bitwarden 양식](images/bitwarden-filled.webp)

**연결**(Connect)을 클릭해 금고를 저장한 다음 [어시스턴트에 금고 권한을 부여](001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)하고 웹사이트 URL이 저장된 로그인 항목으로 테스트하세요. 나중에 Bitwarden 세션이 만료되면 **샌드박스 → ⋮ → 금고 권한 부여**를 다시 열고 **부여**를 클릭해 세션을 갱신할 수 있습니다.

비밀번호 금고 연결을 마쳤나요? 이어서 [컴퓨터 연결하기](../010-컴퓨터-연결하기/001-컴퓨터와-파일-동기화하기.md?context=tutorial&mode=preview)로 진행하세요.
