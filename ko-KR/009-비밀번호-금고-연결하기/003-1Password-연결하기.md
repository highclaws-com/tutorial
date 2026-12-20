# 1Password 연결하기

전용 공유 금고로 범위가 제한된 1Password **서비스 계정**(Service Account)을 연결하면 어시스턴트가 해당 금고에 넣어 둔 웹사이트 로그인 정보에만 접근할 수 있습니다.

## 1Password 서비스 계정 만들기

[1Password.com](https://my.1password.com/)에 로그인해 어시스턴트용 **서비스 계정**(Service Account)을 만들고, 공유할 로그인 정보가 담긴 금고에만 읽기 권한을 부여한 뒤 화면에 표시되는 `ops_...` 서비스 계정 토큰을 복사하세요.

## 1Password 연결 저장하기

**연결 → 비밀번호 금고 → 연결**(Connect → Password Vaults → Connect)을 열고 **1Password**를 선택한 뒤 **서비스 계정 토큰**(Service Account Token)에 `ops_...` 토큰을 붙여넣고 **연결**(Connect)을 클릭합니다.

![예시 토큰이 입력되고 연결(Connect) 버튼이 강조 표시된 1Password 양식](images/1password-filled.webp)

저장된 금고(1)가 **비밀번호 금고** 목록에 표시되며 토큰의 앞부분과 끝부분만 나타납니다.

![비밀번호 금고(Password Vaults) 목록에서 강조 표시된 저장된 1Password 항목(1)](images/1password-saved.webp)

## 권한 부여 및 테스트

**샌드박스 → ⋮ → 금고 권한 부여**(Grant Vault Access)에서 [저장한 금고의 권한을 어시스턴트에 부여](001-비밀번호-금고-저장하고-권한-부여하기.md?context=tutorial&mode=preview)한 뒤 해당 금고에 저장된 사이트에 로그인해 달라고 요청하세요. 항목을 찾지 못하면 서비스 계정에 해당 금고의 읽기 권한이 있는지, 그리고 로그인 항목에 **웹사이트 URL**이 포함되어 있는지 확인하세요. 나중에 1Password 연결을 삭제할 때 토큰을 완전히 폐기하려면 1Password에서도 해당 서비스 계정 토큰을 함께 해지하세요.

다음 장: [컴퓨터 연결하기](../010-컴퓨터-연결하기/001-컴퓨터와-파일-동기화하기.md?context=tutorial&mode=preview).
