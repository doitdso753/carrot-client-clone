# Carrot Client Clone

당근마켓 웹 사이트를 클론 코딩하는 React 기반 프론트엔드 프로젝트입니다.

당근마켓의 주요 화면과 공통 레이아웃을 구현하는 것을 목표로 합니다.

## 기술 스택

### Frontend

- Frontend: React 19, TypeScript
- 상태 관리: TanStack React Query
- 스타일링: Tailwind CSS
- 코드 품질: ESLint, Prettier
- 빌드 및 개발 환경: Vite

## 주요 기능

| 구분 | URL 경로 | 구현 화면 |
| --- | --- | --- |
| 중고거래 | `/buy-sell` | 상품 목록 및 상세 |
| 중고차 | `/cars` | 차량 목록 및 상세 |
| 동네생활 | `/community` | 동네 게시글 목록 및 상세 |
| 모임 | `/group` | 모임 목록 및 상세, 모임 게시판 목록 및 게시글 상세 |
| 동네업체 | `/local-profile` | 지도 기반 업체 목록, 업체 상세 및 소식 상세 |

알바(`/jobs`), 부동산(`/realty`), 카페(`/cafe`)는 현재 '준비 중' 안내 화면을 표시합니다.


## 빠른 시작

### 패키지 설치

```bash
npm install
```

### 환경 변수 설정

프로젝트 루트의 `.env.example`을 복사해 `.env.local`을 만듭니다. 이미 `.env.local`이 있다면 필요한 값만 수정합니다.
환경 변수를 변경한 뒤에는 개발 서버를 다시 실행합니다.

```bash
cp -n .env.example .env.local
```

| 변수 | 설정할 값 | 사용 위치 |
| --- | --- | --- |
| `APP_URL` | 앱으로 이동하거나 앱을 안내하는 URL | '당근 앱에서 보기' 버튼 등 앱 연결 링크 |
| `KAKAO_MAP_APP_KEY` | 카카오맵 JavaScript SDK용 앱 키 | 지도 표시 및 주소 검색 |

### 개발 서버 실행

```bash
npm start
```

개발 서버가 실행되면 브라우저에서 `http://localhost:5173`으로 접속합니다.

### 개발 서버 실행

```bash
npm run dev
```

### 프로덕션 빌드

```bash
npm run build
```

### 프로덕션 빌드 미리보기

```bash
npm run preview
```

## 디렉토리 구성

| 디렉토리 경로 | 내용 |
| --- | --- |
| `src/routes/` | URL 경로와 페이지 컴포넌트를 연결하는 라우터 |
| `src/pages/{카테고리명}/` | URL에 연결되는 페이지와 화면 구성 |
| `src/layouts/` | 전체 화면을 감싸는 `RootLayout`, 헤더와 카테고리 메뉴 |
| `src/components/{카테고리명}/` | 해당 카테고리에서 사용하는 목록·상세·섹션 UI 컴포넌트 |
| `src/components/ui/` | 검색 필터, 팝업, 이미지 슬라이더, 댓글 등 공통 UI 컴포넌트 |
| `src/hooks/` | 지역 조회, 검색 필터 상태 관리, 목록 필터링, 무한 스크롤, 팝업 제어를 위한 커스텀 훅 |
| `src/provider/` | 선택한 지역을 여러 페이지에서 공유하는 Context와 Provider |
| `src/reducers/` | 검색 필터의 선택·적용·초기화 등 액션별 상태 변경 로직 |
| `src/lib/` | 날짜·숫자 포맷, 검색 조건 비교, 범위 계산 유틸리티와 카카오맵 SDK 로딩 코드 |
| `src/types/` | 공통 타입, 카테고리별 데이터 타입, 필터 설정과 샘플 데이터 |
| `src/assets/` | 아이콘, 이미지, 공통·페이지별·UI별 CSS |
| `src/store/` | 서버 상태 관리 규칙을 기록한 `AGENTS.md`만 있으며, 구현 코드는 아직 없음 |

`{카테고리명}`은 `buy-sell`, `cars`, `community`, `group`, `local-profile` 등의 폴더명입니다. 앱 진입점은 `src/app.tsx`이며, 폴더별 작업 규칙은 각 `AGENTS.md`에서 확인합니다.

## 레이아웃 구조

목록과 상세 페이지는 RootLayout 안에 HeaderWithSearch와 본문을 배치합니다.
- RootLayout: 전체 화면의 배경색과 최소 높이를 설정합니다.
- HeaderWithSearch: 검색창과 카테고리 메뉴를 표시합니다.

### 목록 페이지

ServiceListTitle, SearchFilter, 카테고리별 목록 컴포넌트를 배치합니다.

```mermaid
flowchart TB
    subgraph Root["RootLayout"]
        direction TB
        Header["검색창, 카테고리 메뉴<br/>HeaderWithSearch"]
        subgraph Main["본문 영역"]
            direction TB
            Title["지역, 카테고리명, 검색 결과 제목<br/>ServiceListTitle"]
            subgraph Body["목록 영역"]
                direction LR
                Filter["지역, 카테고리별 검색 조건<br/>SearchFilter"]
                Items["카테고리별 목록"]
                Filter ~~~ Items
            end
            Title ~~~ Body
        end
        Header ~~~ Main
    end

    classDef shared fill:#fff0e6,stroke:#f97316,color:#222
    class Root,Header shared
    style Main fill:#fff,stroke:#d1d5db,color:#222
    style Body fill:#f9fafb,stroke:#d1d5db,color:#222
```

| 영역 | 사용하는 컴포넌트 |
| --- | --- |
| 카테고리별 목록 | `CardList`, `CarCardList`, `CommunityList`, `GroupList`, `LocalProfileBoardList` |

### 동네업체 목록 레이아웃

동네업체 목록은 배경 지도 위에 목록 패널을 배치합니다.

```mermaid
flowchart TB
    subgraph Root["RootLayout"]
        direction LR
        subgraph Panel["목록 영역"]
            direction TB
            Header["검색창, 카테고리 메뉴<br/>HeaderWithSearch"]
            Content["제목, 검색 필터, 업체 목록<br/>LocalProfileContent"]
            Header ~~~ Content
        end
        subgraph MapArea["지도 영역"]
            direction TB
            Map["지도 영역<br/>KakaoMap"]
            Controls["지도 조작 영역<br/>현재 지도 범위 재검색, 지도 메뉴"]
            Map ~~~ Controls
        end
        Panel ~~~ MapArea
    end

    classDef shared fill:#fff0e6,stroke:#f97316,color:#222
    class Root,Header shared
    style Panel fill:#fff,stroke:#d1d5db,color:#222
    style MapArea fill:#f9fafb,stroke:#d1d5db,color:#222
```

### 상세 페이지

경로 파라미터로 대상을 식별하고, 카테고리별 상세 컴포넌트에 데이터를 전달합니다.

```mermaid
flowchart TB
    subgraph Root["RootLayout"]
        direction TB
        Header["검색창, 카테고리 메뉴<br/>HeaderWithSearch"]
        subgraph Main["본문 영역"]
            Content["카테고리별 상세"]
        end
        Header ~~~ Main
    end

    classDef shared fill:#fff0e6,stroke:#f97316,color:#222
    class Root,Header shared
    style Main fill:#fff,stroke:#d1d5db,color:#222
```

| 영역 | 사용 컴포넌트                                                                           |
| --- |-----------------------------------------------------------------------------------|
| 카테고리별 상세 | `BuySellDetail`, `CarDetail`, `CommunityDetail`, `GroupDetail`, `LocalProfileDetail` |
| 모임 게시판 | `GroupBoardContent`, `GroupBoardDetail`                                           |

## 목록 페이지 데이터 흐름

목록 페이지는 **조회 조건 구성 → 데이터 조회 → 결과 표시** 순서로 동작합니다.
현재는 샘플 데이터를 클라이언트에서 필터링합니다.

```mermaid
flowchart TB
    Input["사용자 입력<br/>지역, 검색어, 필터, 정렬"]
    Params["조회 조건 구성"]
    Fetch["목록 조회"]
    State["화면 상태 처리"]
    View["목록 결과 표시"]
    Next["추가 목록 요청<br/>페이지 이동, 더 보기"]

    Input --> Params
    Params --> Fetch
    Fetch --> State
    State --> View
    View --> Next
    Next --> Params
```

| 단계 | 현재 구현                    | 서버 연동 시 처리 방식         |
| --- |--------------------------|--------------------|
| 사용자 입력 | 검색창, 지역 선택, 검색 필터        |                    |
| 조회 조건 구성 | Context, URL, 페이지별 상태로 관리 | API 조회 파라미터로 구성    |
| 목록 조회 | 조회 조건에 맞는 샘플 데이터 필터링     | 조회 Hook에서 API 요청   |
| 상태 처리 | 필터링 결과와 빈 결과 처리          | 로딩, 오류, 성공, 빈 결과 처리 |
| 목록 표시 | 카테고리별 목록 컴포넌트             |        |
| 추가 조회 | 각 기능의 구현 방식에 따름              | 페이지 또는 커서 기반 조회    |

## 커밋 메시지 컨벤션

```text
type: subject
```

### Type

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 포맷팅, 세미콜론 누락 등 동작에 영향이 없는 변경
- `refactor`: 기능 변경 없이 코드 구조 개선
- `test`: 테스트 코드 추가 또는 수정
- `chore`: 빌드 설정, 패키지 관리 등 기타 작업

### 예시

```text
feat: 헤더 메뉴 UI 구현
fix: 로고 이미지 경로 수정
docs: README 빠른 시작 명령어 추가
```
