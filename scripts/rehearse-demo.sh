#!/usr/bin/env bash

set -euo pipefail

AUTO_MODE=0

if [[ "${1:-}" == "--auto" ]]; then
  AUTO_MODE=1
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Git 저장소 안에서 실행해야 합니다."
  exit 1
fi

REPO_ROOT="$(git rev-parse --show-toplevel)"
ORIGINAL_BRANCH="$(git rev-parse --abbrev-ref HEAD)"

cd "$REPO_ROOT"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "작업 트리가 깨끗해야 리허설 스크립트를 안전하게 실행할 수 있습니다."
  echo "변경사항을 정리한 뒤 다시 실행하세요."
  exit 1
fi

cleanup() {
  git checkout -q "$ORIGINAL_BRANCH" >/dev/null 2>&1 || true
}

trap cleanup EXIT

pause() {
  if [[ "$AUTO_MODE" -eq 1 ]]; then
    return
  fi

  printf "\n엔터를 눌러 다음 단계로 이동하세요..."
  read -r _
}

section() {
  printf "\n==================================================\n"
  printf "%s\n" "$1"
  printf "==================================================\n"
}

talk() {
  printf "발표 멘트: %s\n" "$1"
}

point() {
  printf "포인트: %s\n" "$1"
}

run_cmd() {
  printf "\n$ %s\n" "$*"
  "$@"
}

section "0. 시작 안내"
talk "이 스크립트는 5분 발표 흐름을 순서대로 연습할 수 있게 도와줍니다."
point "현재 브랜치로 자동 복귀합니다."
point "빠르게 끝까지 돌리고 싶으면 bash scripts/rehearse-demo.sh --auto 를 사용하세요."
pause

section "1. 오프닝"
talk "이 저장소는 실행용 서비스가 아니라, 브랜치 전략과 PR 리뷰 방식을 보여주기 위한 데모입니다."
run_cmd git checkout main
run_cmd git log --graph --oneline --decorate --all
pause

section "2. 나쁜 예시: giant AI PR"
talk "먼저 나쁜 예시입니다. 로그인 기능처럼 보이지만 실제로는 여러 관심사가 한 번에 섞여 있습니다."
point "wip / fix / temp 커밋 메시지를 꼭 짚어 주세요."
run_cmd git checkout feat/login-full-ai
run_cmd git log --oneline main..feat/login-full-ai
run_cmd git diff --stat main..feat/login-full-ai
pause

section "3. 좋은 예시: small focused PR"
talk "이번에는 같은 주제를 더 작은 단위로 쪼갠 좋은 예시입니다."
point "변경 범위가 작고 설명 가능한지 강조해 주세요."
run_cmd git checkout feat/login-api
run_cmd git log --oneline main..feat/login-api
run_cmd git diff --stat main..feat/login-api
pause

section "4. 복구 전략: stacked PR"
talk "이미 큰 브랜치가 생겼다면 stacked PR로 구조 변경과 기능 변경을 분리하는 것이 좋습니다."
point "refactor/auth-types -> feat/auth-api -> feat/login-ui 순서를 설명해 주세요."
run_cmd git checkout feat/login-ui
run_cmd git log --graph --oneline --decorate --all
run_cmd git diff --stat main..refactor/auth-types
run_cmd git diff --stat refactor/auth-types..feat/auth-api
run_cmd git diff --stat feat/auth-api..feat/login-ui
pause

section "5. 마무리"
talk "좋은 PR은 작고 목적이 분명하며, 큰 AI 브랜치는 stacked PR로 다시 나누는 것이 현실적인 해결책입니다."
run_cmd git checkout main

printf "\n리허설이 끝났습니다. 발표 대본은 docs/presentation-script-ko.md 에 있습니다.\n"
