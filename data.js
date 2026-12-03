/**
 * 전체 프로젝트 
 */
const allProjects = {
    "dental-stock": {
        badge: "FEATURED · FULL-STACK",
        title: "Dental Stock : 치과 기공소 바코드 재고·출고 ERP",
        summary: "USB·모바일 카메라 바코드 스캔, 창고 재고 실사 차이 자동 보정, 엑셀(UTF-8 BOM) 일괄 마이그레이션 및 다중 통화(KRW/USD) 자산 분석 대시보드 1인 개발.",
        kpis: [
            { value: "0건", label: "병렬 출고 시 음수 재고" },
            { value: "404 멱등", label: "동시 취소 중복 복구 차단" },
            { value: "3 Hooks", label: "조회·스캔·CSV 관심사 분리" }
        ],
        details: [
            "<strong>출고 Race Condition 방어:</strong> 클라이언트 <code>useRef</code> 0ms 동기 잠금 + 서버 트랜잭션 원자적 차감으로 음수 재고 0건 달성.",
            "<strong>deleteMany 삭제 권리 선점:</strong> 동시 취소 시 삭제 쿼리를 트랜잭션 최상단에 배치해 중복 복구 차단 및 <code>404</code> 멱등 응답 보장."
        ],
        tags: ["Next.js", "TypeScript", "Prisma", "Concurrency"],
        links: [
            { label: "Live Demo", url: "https://dental-stock-rosy.vercel.app/", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" },
            { label: "GitHub & 병렬 테스트 로그", url: "https://github.com/jihye21/dental-stock/blob/main/README.md", primary: false, icon: "fa-brands fa-github" }
        ]
    },
    "ticket-ing": {
        badge: "BACKEND · HIGH TRAFFIC",
        title: "ticket-ing : 분산 락 & 대량 트래픽 대기열",
        summary: "대규모 동시 접속 환경에서의 좌석 예매 정합성 보장과 Redis Lua Script 기반 대기열 병목 개선 백엔드 프로젝트.",
        kpis: [
            { value: "1 / 100", label: "잔여 1좌석 경합 단독 성공" },
            { value: "102.02ms", label: "응답 시간 p(95) (94% 단축)" },
            { value: "0%", label: "1,000건 스파이크 에러율" }
        ],
        details: [
            "<strong>100명 동시성 검증:</strong> JUnit5 + <code>Redisson</code> 분산 락을 적용해 잔여 1좌석 경합 시 단 1명만 성공하도록 무결성 입증.",
            "<strong>Lua Script & EVALSHA 최적화:</strong> 5단계 검증·등록 로직을 단일 Lua Script로 통합해 RTT를 1회로 단축하고 에러율 0% 달성."
        ],
        tags: ["Spring Boot", "Redis", "Lua Script", "k6", "JUnit5"],
        links: [
            { label: "동시성 로그", url: "https://drive.google.com/file/d/13o51nQs2QtkOOjVXydC4A3JyJk67ce9G/view?usp=drive_link", primary: true, icon: "fa-solid fa-terminal" },
            { label: "k6 리포트", url: "https://docs.google.com/document/d/16Hs79SQRQWpVEGPbr5q5wyCrmNY-iMU_0phZLj0zM9Y/edit?pli=1&tab=t.0", primary: false, icon: "fa-solid fa-chart-line" },
            { label: "GitHub", url: "https://github.com/jihye21/ticket-ing", primary: false, icon: "fa-brands fa-github" }
        ]
    },
    "money-box": {
        badge: "FULL-STACK · WEB",
        title: "money_box : 목표 저축 역산 자동화 서비스",
        summary: "목표 금액과 기간을 기반으로 일일/주간 저축 플랜을 자동 역산하고 실시간으로 달성률을 추적하는 React + Firebase 기반 풀스택 웹 애플리케이션.",
        kpis: [],
        details: [
            "<strong>실시간 데이터 동기화:</strong> Firebase 인증 및 데이터베이스 연동을 통한 개인화된 저축 목표 관리 및 상태 시각화 구현."
        ],
        tags: ["React", "Firebase", "JavaScript"],
        links: [
            { label: "Live Demo", url: "https://jihye21.github.io/money_box/login", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" },
            { label: "GitHub", url: "https://github.com/jihye21/money_box", primary: false, icon: "fa-brands fa-github" }
        ]
    },
    "game-schedule": {
        badge: "FRONTEND · SYNC",
        title: "game_schedule : 하이브리드 캐시 일정 관리 앱",
        summary: "LocalStorage와 원격 DB를 결합한 하이브리드 캐시 동기화 구조로 빠른 응답성과 관리자·자녀 간 일정 공유를 지원하는 웹 앱.",
        kpis: [],
        details: [
            "<strong>역할 기반 뷰 분리:</strong> 관리자(부모)와 사용자(자녀) 그룹 파라미터 기반 권한 분리 및 오프라인 우선 캐싱 전략 적용."
        ],
        tags: ["JavaScript", "LocalStorage", "Hybrid Sync"],
        links: [
            { label: "메인 Demo", url: "https://jihye21.github.io/game_schedule/", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" },
            { label: "관리자 Demo", url: "https://jihye21.github.io/game_schedule/parent.html?group=family_1789361649623", primary: false, icon: "fa-solid fa-user-shield" },
            { label: "GitHub", url: "https://github.com/jihye21/game_schedule", primary: false, icon: "fa-brands fa-github" }
        ]
    },
    "fans-ticketing": {
        badge: "PERFORMANCE · SIMULATION",
        title: "fans-ticketing : 초고속 예매 경쟁률 시뮬레이터",
        summary: "서버 시간 기준 밀리초(ms) 정밀 타이머 보정과 초당 최대 6,000명 규모의 가상 경쟁률 트래픽을 체험할 수 있는 티켓팅 테스트 웹.",
        kpis: [],
        details: [
            "<strong>정밀 타이머 보정:</strong> 클라이언트 로컬 시간 오차를 보정하여 정각 오픈 시점의 동시 클릭 레이턴시 측정."
        ],
        tags: ["JavaScript", "Timer Sync", "Traffic Test"],
        links: [
            { label: "Live Demo", url: "https://fans.ggm.kr/", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" }
        ]
    },
    "ax-pwc-hackathon": {
        badge: "HACKATHON · AI WORKFLOW",
        title: "AX_flow : 다중 도메인 현금 흐름 시뮬레이션 및 의사결정 지원 플랫폼",
        summary: "AX 인재전쟁 x PwC 해커톤 프로젝트. 재무·마케팅·공급망 통합 현금 흐름 시뮬레이션 및 규칙 기반 승인·LLM 권고·경영진 리포트 자동화",
        kpis: [
            { value: "3대 도메인", label: "재무·마케팅·공급망 통합 정합성" },
            { value: "HITL", label: "리스크·금액 구간별 다중 승인" },
            { value: "100% 무결성", label: "해시 매니페스트·감사 로그 검증" }
        ],
        details: [
            "<strong>다중 도메인 현금 흐름 시뮬레이션:</strong> 재무·마케팅·공급망 CSV 정합성을 사전 검증(<code>validate_files.py</code>)하고, 3가지 수요 시나리오별 현금 잔액 변동과 부서별 LLM 맞춤형 권고안을 JSON으로 도출.",
            "<strong>Human-in-the-Loop 승인 제어:</strong> AI 오작동 및 재무 리스크 방지를 위해 비즈니스 임계치(<code>approval_rules.py</code>)에 따라 승인 플래그를 자동 생성하고 다중 승인자를 지정.",
            "<strong>재무 무결성 및 경영진 자동 리포팅:</strong> <code>idempotency_key</code> 중복 차단 및 UUID 격리 실행으로 감사 이력과 해시 매니페스트(<code>manifest.json</code>)를 검증하며, 경영진 요약 보고서(<code>one_pager.pdf</code>)를 자동 생성."
        ],
        tags: ["LLM", "Human-in-the-Loop", "Audit Log"],
        links: [
            { label: "Live Demo", url: "https://ax-flow.onrender.com/", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" },
            { label: "GitHub Repository", url: "https://github.com/jihye21/AX_flow", primary: true, icon: "fa-brands fa-github" }
        ]
    },
    "promo-lens": {
        badge: "FEATURED · OPTIMIZATION & SIMULATION",
        title: "Promo-Lens : 롯데홈쇼핑 상생형 프로모션 손익 시뮬레이터",
        summary: "홈쇼핑 고유의 편성·채널·반품 역학을 반영한 백엔드 정산 엔진과 SciPy 수리 최적화를 결합해, 파트너사 최소 마진(10%)을 보장하면서 자사 순이익을 극대화하는 프로모션 의사결정 지원 플랫폼.",
        kpis: [
            { value: "≥ 10%", label: "파트너사 최소 마진율 강제 보장" },
            { value: "< 1%", label: "적자 확률 통제 및 역마진 필터링" },
            { value: "12개 엔진", label: "홈쇼핑 특화 정산·인과관계 로직" }
        ],
        details: [
            "<strong>SciPy 기반 상생 대안 역산 엔진:</strong> 협력사 최소 마진율(10%) 제약 조건을 위배하는 기획안 입력 시, 순차 선형 계획법 알고리즘을 가동해 자사 순이익을 극대화하는 최적 판촉 예산을 실시간 역산.",
            "<strong>홈쇼핑 도메인 인과관계 모델링:</strong> 카테고리별 반품률(패션 35%·가전 8%), 적립금 낙각 효과(65%), 방송 종료 테일 매출(12%), ARS 인건비 마찰 및 편성 시간 가치 차등 등 12개 정산 메커니즘 구현.",
            "<strong>과거 정산 이력 기반 유사 사례 보정:</strong> 3개년 카테고리별 판촉 집행 및 고객 반응 통계의 코사인 유사도 매칭을 통해 과거 반응률과 반품 가중치를 시뮬레이션 수식에 피드백.",
            "<strong>시각적 리스크 경고 UI:</strong> 동적 반품률과 이익 지표가 상생 방어선 밖의 위험 수치에 도달할 경우 대시보드 메트릭 색상을 붉은색으로 즉시 전환해 마케터가 역마진 리스크를 직관적으로 인지하도록 설계."
        ],
        tags: ["Streamlit", "Python", "SciPy", "Mathematical Optimization", "Simulation"],
        links: [
            { label: "Live Demo", url: "https://homeshopping-gw6udow2xsxiumj37y4dfh.streamlit.app/", primary: true, icon: "fa-solid fa-arrow-up-right-from-square" },
            { label: "GitHub Repository", url: "https://github.com/jihye21/HomeShopping", primary: false, icon: "fa-brands fa-github" }
        ]
    },
    "pancake-game": {
        "badge": "FRONTEND · INTERACTIVE GAME",
        "title": "pancake_shop : 팬케이크 굽기 웹 게임",
        "summary": "팬케이크 반죽을 타이밍 맞게 뒤집는 미니게임.",
        "kpis": [],
        "details": [
            "<strong>타이밍 판정 및 스코어링 로직:</strong> 조리 시간과 뒤집기 시점의 오차를 계산해 100점 만점 기준 점수를 산출하고 최고 기록을 갱신.",
            "<strong>직관적인 상태 기반 UI:</strong> 대기·조리·뒤집기·결과 상태 전환에 맞춘 즉각적인 피드백과 재도전 루프 구현."
        ],
        "tags": ["JavaScript", "Game Logic", "Interactive UI"],
        "links": [
            { "label": "Live Demo", "url": "https://www.pancake.ggm.kr/", "primary": true, "icon": "fa-solid fa-arrow-up-right-from-square" }
        ]
    },
    "pepero-maker": {
        "badge": "FRONTEND · INTERACTIVE WEB",
        "title": "빼빼로 만들기 : 단계별 인터랙티브 커스텀 빼빼로 제작 및 선물 웹",
        "summary": "막대 두께 조절부터 회전 딥핑, 초코펜 데코레이션, 초코 굳히기, URL 선물하기까지 이어지는 체험형 제작 플로우를 1인 기획·개발·배포한 인터랙티브 웹 서비스.",
        "kpis": [],
        "details": [
            "<strong>체험형 단계별 제작 루프:</strong> 막대 두께 조절 → 회전 딥핑 → 초코펜 데코 → 초코 굳히기 → 선물하기로 이어지는 직관적인 상태 기반 게임 루프 구조화.",
            "<strong>멀티 디바이스 포인터 동기화:</strong> 모바일 터치와 PC 마우스 환경 모두에서 회전과 자유 드로잉이 매끄럽게 작동하도록 통합 포인터 이벤트 및 화면 비율 미세 조정.",
            "<strong>URL 기반 선물하기 및 공유:</strong> 완성된 커스텀 빼빼로 데이터를 URL 링크로 즉시 생성·전달하여 별도 설치 없이 유저 간 선물을 주고받을 수 있도록 구현."
        ],
        "tags": ["JavaScript", "Pointer Events", "Interactive UI", "URL Share"],
        "links": [
            { "label": "Live Demo", "url": "https://pepero.ggm.kr", "primary": true, "icon": "fa-solid fa-arrow-up-right-from-square" }
        ]
    }

};

const companies = {
    // 백엔드·대용량 트래픽 중심 기업 (프로젝트 3개)
    "b7m4-tx-lock": {
        badge: "BACKEND ENGINEER",
        title: "대규모 트래픽과 동시성 제어를<br>끝까지 파고드는 개발자",
        desc: "복잡한 사용자 트래픽 환경에서도 데이터 정합성을 지킬 수 있도록, 분산 락과 Lua Script 최적화로 병목을 해결해 온 백엔드 엔지니어입니다.",
        tags: ["Spring Boot", "Redis / Lua", "Concurrency", "Traffic Optimization"],
        techStack: {
            categories: [
                { label: "Backend", skills: "Java, Spring Boot, JPA, Redis" },
                { label: "Frontend", skills: "Next.js, React, TypeScript" }
            ],
            pills: ["Java", "Spring Boot", "Redis"]
        },
        projectIds: ["ticket-ing", "dental-stock", "fans-ticketing"],
    },

    // AI Native (프로젝트 4개)
    "x9k2-ax-core": {
        badge: "AI NATIVE",
        title: "AI의 추론과 수리적 무결성을 결합해<br>안전한 AX를 설계하는 엔지니어",
        desc: "AI 환각 리스크를 통제하기 위해, LLM의 의도 파싱과 수리 최적화·가드레일·트랜잭션 멱등성을 분리 설계하고 대규모 트래픽 병목까지 검증해 온 AX 엔지니어입니다.",
        tags: ["LLM Guardrails", "Mathematical Optimization", "Human-in-the-Loop", "Concurrency / k6"],
        techStack: {
            categories: [
                { label: "AI & Optimization", skills: "LLM Prompting/Guardrails, Python, Mathematical Optimization, RAG" },
                { label: "Backend & Concurrency", skills: "Java, Spring Boot, Redis/Redisson, Lua Script, Prisma" },
                { label: "Frontend & Test", skills: "Next.js, TypeScript, k6, JUnit5, GitHub Actions" }
            ],
            pills: ["LLM Guardrails", "Python", "Spring Boot", "Redis", "Next.js", "k6"]
        },
        projectIds: ["ax-pwc-hackathon", "promo-lens", "dental-stock", "ticket-ing"]
    },

    // toy project
    "U": {
        badge: "AI NATIVE",
        title: "AI와 함께 아이디어를 빠르게<br>서비스로 구현하는 빌더",
        desc: "기획부터 인터랙티브 웹 구현·배포까지",
        tags: ["AI-Assisted Dev", "Rapid Prototyping", "Interactive Web"],
        techStack: {
            categories: [
                { label: "Frontend & Interactive", skills: "HTML5, CSS3, Vanilla JS, Canvas/Web Audio, React" },
                { label: "AI Workflow", skills: "LLM, Rapid Prototyping" },
                { label: "Deploy & Storage", skills: "GitHub Pages, LocalStorage" }
            ],
            pills: ["HTML/CSS/JS", "React"]
        },
        projectIds: ["pancake-game", "pepero-maker", "fans-ticketing"]
    },
};
