export type SkillGroup = {
  label: string;
  englishLabel: string;
  description: string;
  skills: string[];
  accent?: boolean;
};

export type PortfolioProject = {
  number: string;
  title: string;
  category: string;
  overview: string;
  duration: string;
  team: string;
  background: string;
  role: string;
  implementations: string[];
  technologies: string[];
  result: string;
  featured?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    englishLabel: "01",
    description: "웹 화면과 공통 UI를 구성하고, 라우팅·서버 상태 처리와 반응형 화면을 구현합니다.",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "jQuery", "Ajax", "React Router", "React Query", "Bootstrap"],
    accent: true,
  },
  {
    label: "Backend",
    englishLabel: "02",
    description: "Node.js 및 Express.js API와 웹 서비스 로직을 다루고, 외부 결제 및 서비스 데이터를 연동합니다.",
    skills: ["Node.js", "Express.js", "ASP", "JSP", "REST API", "JSON", "Axios", "KCP Payment"],
  },
  {
    label: "Database",
    englishLabel: "03",
    description: "데이터 구조를 설계하고 SQL과 Stored Procedure로 조회 및 가공 로직을 구현합니다.",
    skills: ["MSSQL", "MySQL", "MariaDB", "SQL", "Stored Procedure"],
  },
  {
    label: "Tools & DevOps",
    englishLabel: "04",
    description: "Git을 통해 변경 이력을 관리하고, 개발 도구와 Windows 및 Linux 기반 서비스의 운영 환경을 활용합니다.",
    skills: ["Git", "GitHub", "Windows", "Linux", "NGINX", "PM2"],
  },
  {
    label: "AI-Assisted Development",
    englishLabel: "05",
    description:
      "AI를 활용해 코드의 생성·수정, 기존 코드 분석·리팩터링, 오류 분석·디버깅, 요구사항 구조화와 프롬프트 작성을 보조합니다. 생성 코드는 검토와 검증을 통해 실행 합니다.",
    skills: ["ChatGPT", "Claude", "OpenAI Codex", "Claude Code", "Cursor AI"],
    accent: true,
  },
];

export const projects: PortfolioProject[] = [
  {
    number: "01",
    title: "RFEMO 홈페이지 전면 리뉴얼",
    category: "SERVICE RENEWAL · FULL-STACK",
    overview:
      "기존 ASP 기반 홈페이지를 React·TypeScript와 Node.js·Express.js 구조로 전면 리뉴얼했습니다.",
    duration: "2024.09 — 2025.01 · 약 5개월",
    team: "2명",
    background:
      "기존 홈페이지는 DB 구조의 노후화와 확장성 및 유지보수 한계가 있었습니다. 중복되는 UI와 수동 확인이 필요한 문의·결제 업무도 개선 대상이었습니다.",
    role: "Full-stack 개발, DB 설계, 공통 컴포넌트 및 주요 사용자 기능 개발, 관리자 시스템과 결제 연동을 맡았습니다.",
    implementations: [
      "기존 ASP 소스와 DB 구조를 분석하고 React 프론트엔드와 Node.js/Express 백엔드 분리 구조를 도입",
      "공통 버튼·모달을 패키지화해 중복 UI 구현을 줄이고 공통 컴포넌트 기반을 구축",
      "Q&A 문의·KCP 결제 발생 및 답변 완료 시 SMS·이메일 자동 알림 프로세스 구현",
      "Git/GitHub를 신규 프로젝트에 도입해 소스코드 변경 이력 관리 체계 구성",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "JavaScript", "MSSQL", "REST API", "KCP", "GitHub", "Linux", "NGINGX", "PM2"],
    result:
      "2025년 1월 서비스를 정식 오픈했습니다. 기존 ASP 홈페이지를 새 구조로 전환하고 DB·API·화면·결제·관리자 기능을 포함한 서비스 기반을 성공적으로 구축했습니다.",
    featured: true,
  },
  {
    number: "02",
    title: "RCS Web 발송 서비스",
    category: "MESSAGING PLATFORM EXTENSION",
    overview:
      "SMS/LMS/MMS 중심의 기존 메시징 플랫폼에 RCS Web 발송 서비스를 새로 구축했습니다.",
    duration: "2024.01 — 2025.06 · 1년 6개월",
    team: "3명",
    background:
      "기존 시스템과 신규 RCS 서비스간 데이터 구조를 함께 유지하면서, 메시지 유형마다 다른 규격과 지속적으로 변경되는 외부 방침을 처리해야 했습니다.",
    role: "DB 설계, Web 발송 페이지, 메시지 처리 로직과 관리자 기능 개발에 참여했습니다.",
    implementations: [
      "메시지 유형별 데이터 구조를 분석해 JSON 메시지 데이터와 DB 데이터를 조합하는 구조 설계",
      "RCS Web 발송에 필요한 메시지·콘텐츠 처리 구현",
      "MSSQL Stored Procedure 기반 조회 및 재발송 로직 개발로 이후 서비스와 데이터 구조 변경에 대한 유지보수 효율 향상",
      "외부 규격 변경에 대응하며 서비스와 데이터 구조를 지속적으로 유지보수",
    ],
    technologies: ["ASP", "JavaScript", "JSON", "Ajax", "MSSQL", "SQL", "Stored Procedure"],
    result:
      "기존 메시징 플랫폼에 RCS Web 발송과 관리자 기능을 확장하고, 외부 규격 변경에 대응하며 서비스를 운영했습니다.",
  },
  {
    number: "03",
    title: "통합 API · Brand Message",
    category: "API INTEGRATION · NEW SERVICE",
    overview:
      "신규 메시징 서비스와 브랜드 메시지를 기존 메시징 시스템에 연결하는 통합 API를 구축했습니다.",
    duration: "2025.06 — 2026.03 · 약 9개월",
    team: "4명",
    background:
      "기존 메시징 플랫폼을 전면 교체하지 않고 신규 서비스와 기존 메시지 데이터가 연동되도록 요청·응답 규격과 데이터 흐름을 설계해야 했습니다.",
    role: "DB 설계, 서비스 로직 설계 및 개발, Web 발송 페이지, API 연동과 관리자 기능을 개발했습니다.",
    implementations: [
      "외부 서비스와 사내 메시징 시스템의 요청·응답 규격 분석",
      "기존 메시지 데이터와 연계할 수 있는 DB/API 구조 설계",
      "REST API·JSON 기반 데이터 연동과 메시지 처리 로직 구현",
      "Web 발송 페이지와 관리자 기능 개발 및 운영 기반 구성",
    ],
    technologies: ["ASP", "JAVA", "JSON", "REST API", "MSSQL", "SQL", "Stored Procedure"],
    result:
      "기존 메시징 플랫폼을 전면 교체하지 않고 신규 메시지 서비스를 기존 시스템에 통합할 수 있는 구조를 성공적으로 구축했습니다.",
    featured: true,
    },
  {
    number: "04",
    title: "사내 통합 관리자 페이지",
    category: "INTERNAL TOOL · MANAGEMENT SYSTEM",
    overview:
      "여러 고객사 사이트에 흩어진 반복 관리 작업을 사내 통합 관리자에서 처리하도록 개선했습니다.",
    duration: "재직 기간 중 상시",
    team: "1명",
    background:
      "10개 이상의 사이트에서 같은 설정과 데이터를 수정할 때 사이트별 관리자 페이지에 각각 접속해야 했고, 반복 작업에 1시간 30분에서 2시간이 걸렸습니다.",
    role: "업무 흐름 분석, 관리자 기능 개발, DB 연동과 고객사 사이트 통합 관리를 진행했습니다.",
    implementations: [
      "사이트별 ASP 소스, DB 구조와 Stored Procedure를 분석해 공통 관리 항목과 차이를 파악",
      "각 사이트 DB와 업무 로직을 사내 관리자 페이지에 연동",
      "여러 사이트의 데이터를 한 화면에서 조회하고 수정할 수 있는 통합 기능 구현",
      "운영 담당자가 필요한 데이터를 직접 수정할 수 있도록 처리 범위 확장",
    ],
    technologies: ["ASP", "JavaScript", "jQuery", "Ajax", "MSSQL", "SQL", "Stored Procedure"],
    result:
      "반복 작업 시간을 20분 이내로 단축해 약 75% 이상 절감했습니다. 운영 담당자의 직접 수정 범위를 넓혀 반복 개발 요청과 수작업도 줄였습니다.",
  },
  {
    number: "05",
    title: "Legacy Service 운영 및 유지보수",
    category: "LEGACY SERVICE",
    overview:
      "10개 이상의 ASP/ASP.NET 기반 고객사 웹 서비스를 유지보수하고, 메시징 서비스 운영과 기술 지원을 수행했습니다.",
    duration: "재직 기간 중 상시",
    team: "1명",
    background:
      "사이트마다 코드와 DB 구조가 달랐고 일부 시스템은 문서가 부족해 기존 코드와 데이터 흐름을 직접 파악해야 했습니다.",
    role: "레거시 분석, 기능 개발, SQL·프로시저 수정, 장애 대응과 고객사 기술 지원을 담당했습니다.",
    implementations: [
      "화면 현상만 보지 않고 ASP/ASP.NET 서버 로직부터 MSSQL Query와 Stored Procedure까지 데이터 흐름 추적",
      "오류 원인을 분석해 수정하고 필요한 기능 개선을 반영",
      "고객사 및 협력사 기술 문의 대응과 메시징 모듈 설치·연동 지원",
    ],
    technologies: ["ASP", "ASP.NET", "JavaScript", "jQuery", "Ajax", "MSSQL", "Linux"],
    result:
      "신규 개발뿐 아니라 다수 운영 서비스의 분석, 기능 개선, DB 수정, 장애 대응과 기술 지원까지 End-to-End로 수행했습니다.",
  },
];
