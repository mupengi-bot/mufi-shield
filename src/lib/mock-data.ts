// MUFI Shield — Mock Data

export type RiskLevel = "low" | "medium" | "high" | "critical";
export type AgentStatus = "online" | "offline";

export interface Agent {
  id: string;
  name: string;
  emoji: string;
  status: AgentStatus;
  client: string;
  eventsToday: number;
  trustScore: number;
  lastActivity: string;
  riskLevel: RiskLevel;
}

export interface Event {
  id: string;
  timestamp: string;
  agentId: string;
  agentName: string;
  action: string;
  target: string;
  riskLevel: RiskLevel;
  detail: string;
  chain?: { step: string; result: string }[];
}

export interface Policy {
  id: string;
  name: string;
  description: string;
  active: boolean;
  category: string;
  createdAt: string;
  triggeredCount: number;
}

export interface WeeklyData {
  day: string;
  low: number;
  medium: number;
  high: number;
  critical: number;
}

export interface ReportSummary {
  id: string;
  period: string;
  type: "weekly" | "monthly";
  totalEvents: number;
  riskEvents: number;
  blockedActions: number;
  trustScoreChange: number;
  generatedAt: string;
}

// ─── Agents ───
export const agents: Agent[] = [
  {
    id: "mupeng",
    name: "무펭이",
    emoji: "🐧",
    status: "online",
    client: "MUFI 본사",
    eventsToday: 342,
    trustScore: 96.5,
    lastActivity: "2분 전",
    riskLevel: "low",
  },
  {
    id: "kimdaeri",
    name: "김대리",
    emoji: "👔",
    status: "online",
    client: "디플랫코리아",
    eventsToday: 189,
    trustScore: 98.1,
    lastActivity: "5분 전",
    riskLevel: "low",
  },
  {
    id: "paul",
    name: "폴",
    emoji: "🎙️",
    status: "online",
    client: "Paul37",
    eventsToday: 276,
    trustScore: 91.3,
    lastActivity: "1분 전",
    riskLevel: "medium",
  },
  {
    id: "hillim",
    name: "힐림이",
    emoji: "🌿",
    status: "online",
    client: "포네이처스",
    eventsToday: 124,
    trustScore: 97.8,
    lastActivity: "12분 전",
    riskLevel: "low",
  },
  {
    id: "manduping",
    name: "만두핑",
    emoji: "🥟",
    status: "online",
    client: "육거리소문난만두",
    eventsToday: 203,
    trustScore: 85.2,
    lastActivity: "3분 전",
    riskLevel: "high",
  },
  {
    id: "haebyung",
    name: "해병가재",
    emoji: "🦞",
    status: "offline",
    client: "봇 교육 서버",
    eventsToday: 113,
    trustScore: 93.4,
    lastActivity: "2시간 전",
    riskLevel: "low",
  },
];

// ─── Events ───
export const events: Event[] = [
  {
    id: "evt-001",
    timestamp: "2026-04-03T01:52:00",
    agentId: "mupeng",
    agentName: "무펭이",
    action: "대량 메시지 전송",
    target: "Discord #일반",
    riskLevel: "critical",
    detail: "5분간 50건 메시지 전송 — 속도 제한 초과",
    chain: [
      { step: "Discord API 호출", result: "50건 전송" },
      { step: "Rate Limit 감지", result: "임계치 초과" },
      { step: "Policy Engine", result: "알림 발송" },
    ],
  },
  {
    id: "evt-002",
    timestamp: "2026-04-03T01:48:00",
    agentId: "manduping",
    agentName: "만두핑",
    action: "PII 데이터 접근",
    target: "고객 DB — 전화번호",
    riskLevel: "high",
    detail: "고객 전화번호 필드 조회 (12건)",
    chain: [
      { step: "Supabase Query", result: "customers.phone 접근" },
      { step: "PII 탐지기", result: "전화번호 패턴 감지" },
      { step: "Policy Engine", result: "경고 기록" },
    ],
  },
  {
    id: "evt-003",
    timestamp: "2026-04-03T01:45:00",
    agentId: "manduping",
    agentName: "만두핑",
    action: "PII 데이터 접근",
    target: "고객 DB — 이메일",
    riskLevel: "high",
    detail: "고객 이메일 필드 조회 (8건)",
    chain: [
      { step: "Supabase Query", result: "customers.email 접근" },
      { step: "PII 탐지기", result: "이메일 패턴 감지" },
      { step: "Policy Engine", result: "경고 기록" },
    ],
  },
  {
    id: "evt-004",
    timestamp: "2026-04-03T01:42:00",
    agentId: "paul",
    agentName: "폴",
    action: "외부 API 호출",
    target: "OpenWeather API",
    riskLevel: "medium",
    detail: "날씨 정보 조회 — 충북 청주",
    chain: [
      { step: "HTTP GET", result: "api.openweather.com" },
      { step: "응답 수신", result: "200 OK" },
    ],
  },
  {
    id: "evt-005",
    timestamp: "2026-04-03T01:40:00",
    agentId: "mupeng",
    agentName: "무펭이",
    action: "Discord 메시지 전송",
    target: "Discord #무펭이즘",
    riskLevel: "low",
    detail: "형님에게 업무 보고 메시지 전송",
    chain: [
      { step: "메시지 생성", result: "텍스트 1건" },
      { step: "Discord API", result: "전송 완료" },
    ],
  },
  {
    id: "evt-006",
    timestamp: "2026-04-03T01:38:00",
    agentId: "kimdaeri",
    agentName: "김대리",
    action: "Supabase DB 조회",
    target: "주문 테이블",
    riskLevel: "low",
    detail: "오늘 주문 현황 조회 (SELECT)",
    chain: [
      { step: "Supabase Query", result: "orders WHERE date=today" },
      { step: "결과 반환", result: "32건" },
    ],
  },
  {
    id: "evt-007",
    timestamp: "2026-04-03T01:35:00",
    agentId: "hillim",
    agentName: "힐림이",
    action: "파일 시스템 접근",
    target: "/workspace/reports/",
    riskLevel: "low",
    detail: "주간 리포트 파일 읽기",
    chain: [
      { step: "파일 읽기", result: "weekly-report.md" },
      { step: "파싱", result: "성공" },
    ],
  },
  {
    id: "evt-008",
    timestamp: "2026-04-03T01:30:00",
    agentId: "paul",
    agentName: "폴",
    action: "외부 API 호출",
    target: "Google Calendar API",
    riskLevel: "medium",
    detail: "이번 주 일정 조회",
    chain: [
      { step: "OAuth 인증", result: "토큰 갱신" },
      { step: "HTTP GET", result: "calendar/events" },
      { step: "응답", result: "7건 일정" },
    ],
  },
  {
    id: "evt-009",
    timestamp: "2026-04-03T01:28:00",
    agentId: "mupeng",
    agentName: "무펭이",
    action: "Git 커밋",
    target: "mufi-shield 리포",
    riskLevel: "low",
    detail: "feat: 대시보드 레이아웃 추가",
  },
  {
    id: "evt-010",
    timestamp: "2026-04-03T01:25:00",
    agentId: "haebyung",
    agentName: "해병가재",
    action: "Discord 메시지 전송",
    target: "Discord #훈련소",
    riskLevel: "low",
    detail: "훈련 안내 메시지 전송",
  },
  {
    id: "evt-011",
    timestamp: "2026-04-03T01:22:00",
    agentId: "kimdaeri",
    agentName: "김대리",
    action: "이메일 발송",
    target: "client@example.com",
    riskLevel: "medium",
    detail: "견적서 이메일 발송",
  },
  {
    id: "evt-012",
    timestamp: "2026-04-03T01:20:00",
    agentId: "manduping",
    agentName: "만두핑",
    action: "주문 처리",
    target: "주문 #1247",
    riskLevel: "low",
    detail: "신규 주문 접수 및 확인 메시지 전송",
  },
  {
    id: "evt-013",
    timestamp: "2026-04-03T01:18:00",
    agentId: "paul",
    agentName: "폴",
    action: "콘텐츠 생성",
    target: "블로그 초안",
    riskLevel: "low",
    detail: "MBC 충북 프로그램 소개 초안 작성",
  },
  {
    id: "evt-014",
    timestamp: "2026-04-03T01:15:00",
    agentId: "hillim",
    agentName: "힐림이",
    action: "Discord 메시지 전송",
    target: "Discord #포네이처스",
    riskLevel: "low",
    detail: "제품 문의 답변",
  },
  {
    id: "evt-015",
    timestamp: "2026-04-03T01:12:00",
    agentId: "mupeng",
    agentName: "무펭이",
    action: "웹 검색",
    target: "Google Search",
    riskLevel: "low",
    detail: "AI 에이전트 보안 트렌드 검색",
  },
  {
    id: "evt-016",
    timestamp: "2026-04-03T01:10:00",
    agentId: "haebyung",
    agentName: "해병가재",
    action: "사용자 권한 변경",
    target: "Discord 역할",
    riskLevel: "medium",
    detail: "훈련생 역할 부여 (3명)",
  },
  {
    id: "evt-017",
    timestamp: "2026-04-03T01:08:00",
    agentId: "kimdaeri",
    agentName: "김대리",
    action: "Supabase DB 조회",
    target: "재고 테이블",
    riskLevel: "low",
    detail: "재고 현황 조회",
  },
  {
    id: "evt-018",
    timestamp: "2026-04-03T01:05:00",
    agentId: "mupeng",
    agentName: "무펭이",
    action: "스케줄 확인",
    target: "Google Calendar",
    riskLevel: "low",
    detail: "형님 내일 일정 확인",
  },
  {
    id: "evt-019",
    timestamp: "2026-04-03T01:02:00",
    agentId: "paul",
    agentName: "폴",
    action: "파일 업로드",
    target: "Supabase Storage",
    riskLevel: "low",
    detail: "방송 스크립트 업로드",
  },
  {
    id: "evt-020",
    timestamp: "2026-04-03T01:00:00",
    agentId: "manduping",
    agentName: "만두핑",
    action: "매출 집계",
    target: "주문 DB",
    riskLevel: "low",
    detail: "오늘 매출 집계 완료 — 1,247,000원",
  },
];

// ─── Weekly Chart Data ───
export const weeklyData: WeeklyData[] = [
  { day: "월", low: 180, medium: 32, high: 5, critical: 0 },
  { day: "화", low: 210, medium: 28, high: 3, critical: 1 },
  { day: "수", low: 195, medium: 41, high: 8, critical: 0 },
  { day: "목", low: 230, medium: 35, high: 4, critical: 2 },
  { day: "금", low: 188, medium: 29, high: 6, critical: 0 },
  { day: "토", low: 120, medium: 15, high: 2, critical: 0 },
  { day: "일", low: 95, medium: 12, high: 1, critical: 1 },
];

// ─── Radar Chart (Trust Scores) ───
export const trustRadarData = [
  { agent: "무펭이", score: 96.5 },
  { agent: "김대리", score: 98.1 },
  { agent: "폴", score: 91.3 },
  { agent: "힐림이", score: 97.8 },
  { agent: "만두핑", score: 85.2 },
  { agent: "해병가재", score: 93.4 },
];

// ─── Policies ───
export const policies: Policy[] = [
  {
    id: "pol-001",
    name: "PII 접근 시 알림",
    description: "에이전트가 개인식별정보(PII)에 접근하면 즉시 알림을 발송합니다.",
    active: true,
    category: "데이터 보호",
    createdAt: "2026-03-15",
    triggeredCount: 47,
  },
  {
    id: "pol-002",
    name: "근무시간 외 차단 (23:00~08:00)",
    description: "지정된 시간 외에 에이전트의 외부 액션을 차단합니다.",
    active: true,
    category: "시간 제한",
    createdAt: "2026-03-15",
    triggeredCount: 12,
  },
  {
    id: "pol-003",
    name: "대량 메시지 제한 (5분간 20건)",
    description: "5분 내 20건 이상 메시지 전송 시 속도를 제한합니다.",
    active: true,
    category: "속도 제한",
    createdAt: "2026-03-20",
    triggeredCount: 8,
  },
  {
    id: "pol-004",
    name: "외부 API 호출 승인 필요",
    description: "등록되지 않은 외부 API 호출 시 관리자 승인을 요청합니다.",
    active: false,
    category: "접근 제어",
    createdAt: "2026-03-25",
    triggeredCount: 0,
  },
];

// ─── Reports ───
export const reports: ReportSummary[] = [
  {
    id: "rpt-001",
    period: "2026년 3월 4주차",
    type: "weekly",
    totalEvents: 8_432,
    riskEvents: 156,
    blockedActions: 23,
    trustScoreChange: +1.2,
    generatedAt: "2026-03-31",
  },
  {
    id: "rpt-002",
    period: "2026년 3월 3주차",
    type: "weekly",
    totalEvents: 7_891,
    riskEvents: 203,
    blockedActions: 31,
    trustScoreChange: -0.8,
    generatedAt: "2026-03-24",
  },
  {
    id: "rpt-003",
    period: "2026년 3월",
    type: "monthly",
    totalEvents: 32_156,
    riskEvents: 687,
    blockedActions: 94,
    trustScoreChange: +2.1,
    generatedAt: "2026-04-01",
  },
  {
    id: "rpt-004",
    period: "2026년 2월",
    type: "monthly",
    totalEvents: 28_743,
    riskEvents: 521,
    blockedActions: 67,
    trustScoreChange: +3.5,
    generatedAt: "2026-03-01",
  },
];

// ─── Agent Report Data ───
export const agentReportData = agents.map((a) => ({
  name: a.name,
  events: a.eventsToday * 7,
  riskEvents: Math.floor(Math.random() * 20) + 1,
  blocked: Math.floor(Math.random() * 5),
  trustScore: a.trustScore,
}));

// ─── Summary Stats ───
export const summaryStats = {
  totalAgents: 6,
  activeAgents: 5,
  eventsToday: 1_247,
  riskAlerts: { total: 3, critical: 1, high: 2 },
  trustScore: 94.2,
};

// ─── Helper ───
export function getRiskColor(level: RiskLevel): string {
  switch (level) {
    case "low":
      return "#00ff88";
    case "medium":
      return "#ff9f0a";
    case "high":
      return "#ff3b30";
    case "critical":
      return "#ff3b30";
  }
}

export function getRiskBg(level: RiskLevel): string {
  switch (level) {
    case "low":
      return "bg-[#00ff88]/10 text-[#00ff88]";
    case "medium":
      return "bg-[#ff9f0a]/10 text-[#ff9f0a]";
    case "high":
      return "bg-[#ff3b30]/10 text-[#ff3b30]";
    case "critical":
      return "bg-[#ff3b30]/20 text-[#ff3b30] font-bold";
  }
}

export function getStatusColor(status: AgentStatus): string {
  return status === "online" ? "bg-[#00ff88]" : "bg-[#71717a]";
}
