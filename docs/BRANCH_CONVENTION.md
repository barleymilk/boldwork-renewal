# Git 브랜치 컨벤션

BOLDWORK Renewal의 프론트엔드·백엔드·AI 개인 개편 작업에 적용합니다.

## 기본 흐름

- `develop`에서 작업 브랜치를 생성하고, 완료한 변경을 `develop`으로 합칩니다.
- 배포할 변경을 `develop`에서 `release`로 합쳐 검증합니다.
- 검증이 끝나면 `release`를 `main`으로 합치고 버전 태그를 붙입니다.
- 배포 준비 중 수정한 내용은 `main`에서 `develop`으로 역병합해 다음 개발에도 반영합니다.
- PR에 변경 이유·내용·검증 결과를 기록합니다.

| 브랜치 | 역할 | 생성·갱신 기준 | 병합 대상 |
|---|---|---|---|
| `main` | 검증된 배포 기준 버전 | `release` 또는 긴급 수정 | 배포 후 `develop`으로 역병합 |
| `develop` | 다음 배포를 위한 개발 통합 | 작업 브랜치 및 배포 수정 사항 | 배포 준비 시 `release` |
| `release` | 배포 전 검증과 오류 수정 | 배포할 시점의 `develop` | 검증 후 `main` |
| 작업 브랜치 | 기능·수정·리팩토링 등 한 가지 목적 | 최신 `develop` | `develop` |
| `hotfix/<scope>/<description>` | 배포 버전 긴급 수정 | 최신 `main` | `main`, 이후 `develop` 및 준비 중인 `release`에 동기화 |

현재 생성한 고정 `release` 브랜치를 사용합니다. `main`·`develop`·`release`는 유지하며,
병합된 작업·hotfix 브랜치는 삭제합니다. 배포 버전은 `v0.1.0` 형태의 태그로 구분합니다.
`release/0.1.0`처럼 배포마다 브랜치를 만드는 방식으로 바꿀 때는 이 규칙도 함께 변경합니다.

알려진 기능 제약과 실제 배포 여부는 PR 및 배포 기록에 별도로 명시합니다.

## 병합 방식

| 구간 | 방식 | 이유 |
|---|---|---|
| 작업 브랜치 → `develop` | Squash merge | 작업 하나를 하나의 변경 단위로 기록 |
| `develop` → `release` | Merge commit | 유지되는 브랜치 사이의 공통 이력 보존 |
| `release` → `main` | Merge commit | 배포 범위와 병합 지점 기록 |
| `main` → `develop`, 필요 시 `release` | Merge commit | 배포 수정·긴급 수정 동기화 |
| hotfix → `main` | Merge commit | 긴급 수정 이력 보존 |

장기 유지 브랜치 사이에서는 Squash merge나 이력 재작성을 하지 않습니다.
`main`·`develop`·`release`에 대한 강제 푸시는 사용하지 않습니다.

## 배포 순서

1. 배포할 작업을 `develop`에 모으고 빌드 및 해당 기능 검증을 완료합니다.
2. `develop` → `release` PR을 병합합니다.
3. `release`에서 배포 전 검증을 수행합니다. 이 기간에 새 기능을 추가하지 않습니다.
4. 배포 준비 중 발견한 오류는 `release`에서 생성한 `fix/<scope>/<description>` 브랜치로 수정하고 `release`에 병합합니다.
5. 검증된 `release` → `main` PR을 병합합니다.
6. 해당 `main` 커밋에 `v0.1.0` 같은 버전 태그를 붙여 배포 기준을 남깁니다.
7. `main` → `develop`을 역병합합니다. 작업 브랜치의 기존 변경과 배포 중 수정 사항이 모두 이어지도록 합니다.

배포 준비 중 `develop`에서 다음 기능 개발을 계속할 수 있습니다. 다만 해당 배포가 끝날 때까지
새 변경을 `release`로 추가 병합하지 않습니다. 긴급 수정이 발생하면 `main`의 수정 사항을
`develop`과 준비 중인 `release`에도 병합한 후 다시 검증합니다.

## 작업 브랜치 이름 형식

```text
<type>/<scope>/<description>
```

GitHub 이슈가 있다면 설명 앞에 이슈 번호를 붙입니다.

```text
<type>/<scope>/<issue-number>-<description>
```

- 영문 소문자와 숫자를 사용하고, 단어는 하이픈(`-`)으로 구분합니다.
- `/`는 유형·영역·설명 사이에만 사용합니다.
- 공백, 한글, 밑줄, `#`는 사용하지 않습니다.
- 설명은 작업 내용이 드러나는 짧은 표현으로 작성합니다.
- 이슈 번호는 실제 생성된 이슈가 있을 때만 사용합니다.

## 유형: type

| 유형 | 용도 | 예시 |
|---|---|---|
| `feat` | 새로운 사용자 기능 | `feat/frontend/summary-editor` |
| `fix` | 잘못된 동작 수정 | `fix/backend/customer-ownership` |
| `refactor` | 동작을 유지하는 코드·구조 개선 | `refactor/frontend/api-client` |
| `style` | 디자인·레이아웃·스타일 변경 | `style/frontend/analysis-layout` |
| `perf` | 처리 시간·메모리·렌더링 성능 개선 | `perf/ai/transcription-speed` |
| `docs` | 문서·설계·화면 기록 | `docs/project/design-baseline` |
| `test` | 테스트·평가 코드 및 데이터 추가·개선 | `test/ai/transcription-benchmark` |
| `chore` | 개발 도구·의존성·빌드·배포 설정 | `chore/frontend/setup-storybook` |

`style`은 이 저장소에서 시각적 디자인 변경을 뜻합니다. 포맷팅만 정리하는 작업은 `chore`를 사용합니다.
유형이 여러 개에 해당하면 작업의 주된 목적을 기준으로 정합니다.

## 영역: scope

| 영역 | 범위 |
|---|---|
| `frontend` | React 화면, 컴포넌트, 프론트 개발 도구 |
| `backend` | API, 인증·권한, DB, 데이터 마이그레이션 |
| `ai` | 전사, 화자 분리, 요약, 분석 및 모델 평가 |
| `infra` | Docker, CI/CD, 배포 및 실행 환경 |
| `project` | 프로젝트 공통 문서 또는 여러 영역을 함께 변경해야 하는 작업 |

AI 코드는 현재 `backend/` 안에 있더라도 작업의 성격이 AI라면 `ai`를 사용합니다.
영역은 디렉터리 이름보다 변경의 책임을 기준으로 정합니다.

## 예정 작업 예시

| 작업 | 브랜치 |
|---|---|
| 기존 프론트 실행 오류 수정 | `fix/frontend/restore-local-preview` |
| 디자인 개편 전 화면 보관 | `docs/project/design-baseline` |
| Vite 전환 | `chore/frontend/migrate-to-vite` |
| Storybook 도입 | `chore/frontend/setup-storybook` |
| 공통 컴포넌트 TypeScript 전환 | `refactor/frontend/typescript-components` |
| 상담 상세 디자인 개선 | `style/frontend/analysis-detail` |
| 분석 진행 상태 화면 추가 | `feat/frontend/analysis-progress` |
| DB 마이그레이션 도입 | `chore/backend/setup-migrations` |
| 분석 작업 큐·워커 연결 | `feat/project/analysis-worker` |
| 긴 상담 요약의 내용 누락 수정 | `fix/ai/long-conversation-summary` |

예를 들어 Storybook 작업이 실제 GitHub 이슈 12번이라면
`chore/frontend/12-setup-storybook`으로 작성합니다. 위 예시는 이슈가 생성되었다는 의미가 아닙니다.

## 브랜치 크기와 검증

- 한 PR은 독립적으로 설명하고 검증할 수 있는 하나의 목적을 가집니다.
- Vite 전환, Storybook 도입, 디자인 개편은 각각 나눕니다.
- 하나의 기능에 프론트·백엔드 변경이 함께 필요하면 `project` 영역으로 묶을 수 있습니다.
- 검증은 변경 내용에 맞게 실행합니다. 프론트 실행 설정은 빌드와 주요 화면, 권한 수정은 접근 차단 동작, AI 변경은 같은 평가 데이터의 결과를 확인합니다.
- 실행하지 못한 검증과 남은 제약은 PR에 명시합니다.

## 작업 명령 예시

작업 트리가 깨끗한 상태에서 최신 `develop`을 기준으로 시작합니다.

```bash
git switch develop
git pull --ff-only origin develop
git switch -c chore/frontend/setup-storybook
```

변경 파일을 확인해 필요한 파일만 스테이징한 뒤 커밋·푸시합니다.

```bash
git status --short
git add <변경한-파일-경로>
git commit -m "chore(frontend): Storybook 개발 환경 구성"
git push -u origin chore/frontend/setup-storybook
```

작업 PR의 대상은 `develop`으로 지정합니다. 배포 준비 중 오류 수정만 `release`를 기준으로
생성하고 `release`를 PR 대상으로 지정합니다. 긴급 수정은 `main`을 기준으로 생성합니다.

커밋 및 PR 제목은 `type(scope): 작업 설명` 형식으로 맞추면 브랜치와 연결해 읽기 쉽습니다.
제목과 설명은 한글로 작성할 수 있습니다.

## 기존 기록

`legacy-baseline`은 원본 코드를 가져온 기준 태그입니다. 작업 브랜치로 사용하거나 새 변경에 맞춰 태그를 이동하지 않습니다.
