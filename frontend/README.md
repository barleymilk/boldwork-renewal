# Boldwork 프론트엔드

기존 React 18 + Create React App 화면을 실행하는 단계입니다.
Vite, TypeScript, Storybook 전환은 다음 단계에서 진행합니다.

## 실행

```bash
npm ci
npm start
```

기본 주소: http://localhost:3000
브라우저 자동 실행을 막고 파일 변경을 폴링하려면 다음 명령을 사용합니다.

```bash
BROWSER=none WATCHPACK_POLLING=true npm start
```

## 확인 가능한 화면

- `/`: 메인 화면
- `/login`: 로그인 화면
- `/signup`: 회원가입 화면
- `/complete`: 회원가입 완료 화면 (직접 접근·새로고침 가능)

인증되지 않은 사용자가 고객·상담 화면에 접근하면 로그인으로 이동합니다.
실제 로그인·회원가입·고객 조회·음성 분석은 `http://localhost:8000`의 백엔드가 필요합니다.
현재 백엔드는 함께 실행하지 않습니다. UI에 남은 샘플 데이터는 실제 결과가 아닙니다.

## 검증

```bash
npm run build
CI=true npm test -- --watchAll=false --runInBand
```

메인 버튼 이동과 가입 완료 화면의 직접 접근을 검증합니다.
기존 CRA 의존성과 소스의 lint 경고는 후속 리팩토링 대상입니다.
음성 플레이어는 아직 샘플 음성을 사용하며, 분석 화면의 고정 지표·필터·삭제 등의 API 연결도 후속 작업입니다.

## 로그인 없이 화면 미리보기

`.env.development.example`을 `.env.development.local`로 복사한 뒤 개발 서버를 재시작하면
`REACT_APP_PREVIEW_MODE=true`로 로그인 없이 고객·상담·마이페이지를 볼 수 있습니다.
예: `/check/1`, `/info/1`, `/mypage`.

이 모드의 API 조회는 로컬 샘플 데이터를 사용합니다. 실제 인증 쿠키는 만들지 않으며,
로그인·저장·업로드·AI 분석 요청은 보내지 않습니다. 변경 사항은 저장되지 않습니다.
플래그를 `false`로 바꾸고 재시작하면 기존 인증 및 백엔드 연결로 돌아갑니다.
프로덕션 빌드에서는 플래그 값에 관계없이 미리보기가 꺼집니다.
