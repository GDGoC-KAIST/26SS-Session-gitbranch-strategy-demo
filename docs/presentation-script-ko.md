# 5분 발표 스크립트

이 문서는 `Git branch strategy demo` 저장소를 5분 안에 설명하기 위한 한국어 발표 대본입니다.

## 0:00 - 0:30 오프닝

발표 멘트:

> 이 저장소는 실행용 서비스가 아니라, 브랜치 전략과 PR 리뷰 방식을 보여주기 위한 데모입니다.
> 같은 로그인 기능을 기준으로 좋은 PR, 나쁜 PR, 그리고 큰 PR을 어떻게 잘게 쪼개는지를 비교해서 보겠습니다.

터미널 명령:

```bash
git checkout main
git log --graph --oneline --decorate --all
```

핵심 포인트:

- `main`은 기준점입니다.
- 기능 구현보다 브랜치 구조와 리뷰 단위를 보여주는 데 초점이 있습니다.

## 0:30 - 2:00 나쁜 예시: 거대한 AI 스타일 PR

발표 멘트:

> 먼저 나쁜 예시부터 보겠습니다.
> 브랜치 이름은 로그인 기능처럼 보이지만, 실제로는 백엔드, 프론트엔드, 리팩터링, 문서 수정이 한 번에 섞여 있습니다.
> 커밋 메시지도 `wip`, `fix`, `temp`라서 의도를 거의 설명하지 못합니다.

터미널 명령:

```bash
git checkout feat/login-full-ai
git log --oneline main..feat/login-full-ai
git diff --stat main..feat/login-full-ai
```

핵심 포인트:

- 리뷰어가 어디부터 봐야 할지 애매합니다.
- 로그인 기능 PR인데 README와 타입 리팩터링까지 들어 있습니다.
- AI가 주변 파일까지 한 번에 건드릴 때 자주 생기는 패턴입니다.

## 2:00 - 3:00 좋은 예시: 작은 기능 PR

발표 멘트:

> 이번에는 같은 주제를 더 좋은 방식으로 본 브랜치입니다.
> 이 브랜치는 API 한 가지에만 집중하고 있고, 변경 파일 수도 작습니다.
> 커밋 메시지도 무엇을 왜 바꿨는지 읽힙니다.

터미널 명령:

```bash
git checkout feat/login-api
git log --oneline main..feat/login-api
git diff --stat main..feat/login-api
git diff main..feat/login-api
```

핵심 포인트:

- 변경 범위가 작아서 리뷰가 빠릅니다.
- 문제 생기면 되돌리기도 쉽습니다.
- PR 제목, 브랜치 이름, 커밋 메시지가 모두 한 방향을 가리킵니다.

## 3:00 - 4:30 복구 예시: stacked PR

발표 멘트:

> 그런데 현실에서는 이미 큰 브랜치가 만들어진 경우가 많습니다.
> 그럴 때는 한 번에 리뷰하려고 하지 말고, 구조 변경과 기능 구현을 분리해서 stacked PR로 나누는 게 좋습니다.
> 이 저장소에서는 타입 리팩터링, API, UI 순서로 쪼개 두었습니다.

터미널 명령:

```bash
git checkout feat/login-ui
git log --graph --oneline --decorate --all
git diff --stat main..refactor/auth-types
git diff --stat refactor/auth-types..feat/auth-api
git diff --stat feat/auth-api..feat/login-ui
```

핵심 포인트:

- `refactor/auth-types`는 구조 정리만 합니다.
- `feat/auth-api`는 API 로직만 추가합니다.
- `feat/login-ui`는 UI 변경만 다룹니다.
- 이렇게 쪼개면 리뷰 순서가 자연스럽고 충돌 관리도 쉬워집니다.

## 4:30 - 5:00 마무리

발표 멘트:

> 정리하면, 좋은 PR은 작고 목적이 분명합니다.
> 나쁜 PR은 여러 관심사가 섞여 있고, 특히 AI 보조 개발에서는 이런 문제가 더 빨리 커질 수 있습니다.
> 이미 큰 브랜치가 생겼다면 stacked PR로 다시 나누는 것이 현실적인 해결책입니다.

마무리 명령:

```bash
git checkout main
```

## 리허설 체크리스트

- 시작 브랜치가 `main`인지 확인
- `feat/login-full-ai`에서 반드시 `wip`, `fix`, `temp` 커밋을 보여주기
- `feat/login-api`에서 작은 diff를 대비해서 보여주기
- stacked PR 부분에서는 base branch 체인을 말로 설명하기
- 끝날 때 다시 `main`으로 돌아오기

## 빠른 사용법

직접 발표 흐름을 따라가고 싶으면 아래 스크립트를 실행하면 됩니다.

```bash
bash scripts/rehearse-demo.sh
```
