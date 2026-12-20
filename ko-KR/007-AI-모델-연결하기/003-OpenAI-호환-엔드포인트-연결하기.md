# OpenAI 호환 엔드포인트 연결하기

팀이나 제공업체에서 OpenAI 호환 Chat Completions API를 직접 호스팅하고 있다면 바로 연결해 사용할 수 있습니다.

## 엔드포인트 정보 입력하기

**연결 → AI 모델 → 연결**(Connect → AI Models → Connect)을 열고 **OpenAI-compatible**을 선택합니다.

| 항목 | 입력 내용 |
|---|---|
| **기본 URL**(Base URL) | 인터넷에서 접근 가능한 공개 HTTPS 엔드포인트 주소입니다. 제공업체에서 요구한다면 `/v1`을 포함해 입력하세요(예: `https://models.example.com/v1`). |
| **API 토큰**(API Token) | 해당 엔드포인트용으로 발급된 Bearer 키입니다. |
| **기본 모델 ID**(Default Model ID) | API 요청에 사용하는 정확한 모델 식별자입니다(예: `research-model`). |

제공업체가 지원한다면 **고급 옵션 → API 프로토콜**(Advanced options → API protocol)에서 **Responses API**로 전환할 수 있습니다.

![예시 기본 URL(Base URL)과 연결 테스트(Test Connection) 버튼이 테두리로 강조된 OpenAI-compatible 입력 화면](images/compatible-endpoint-test-connection.webp)

## 엔드포인트 테스트 및 할당하기

엔드포인트는 인터넷에서 HTTPS로 접근할 수 있어야 하며(사설 LAN 주소는 테스트 단계에서 거부됨), 어시스턴트 작업을 처리할 수 있도록 도구 호출(tool calling)과 충분한 컨텍스트 길이를 지원하는 것이 좋습니다.

**연결 테스트**(Test Connection)를 클릭한 뒤 확인을 통과하면 **연결**(Connect)을 클릭합니다. 이어서 [저장한 연결을 어시스턴트에 할당](001-API-키로-모델-연결하기.md?context=tutorial&mode=preview)하고 홈페이지에서 테스트 메시지를 보내 정상적으로 응답하는지 확인하세요.

다음 장: [메신저 앱 연결하기](../008-메신저-앱-연결하기/001-메신저-앱-저장하고-할당하기.md?context=tutorial&mode=preview).
