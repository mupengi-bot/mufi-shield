"use client";

import {
  Bot,
  Activity,
  AlertTriangle,
  ShieldCheck,
  Clock,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  summaryStats,
  events,
  agents,
  weeklyData,
  trustRadarData,
  getRiskBg,
  getStatusColor,
  type RiskLevel,
} from "@/lib/mock-data";

function SummaryCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[#71717a] text-xs font-medium uppercase tracking-wider">
          {label}
        </span>
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${accent || "#00ff88"}15` }}
        >
          <Icon className="w-4 h-4" style={{ color: accent || "#00ff88" }} />
        </div>
      </div>
      <p className="text-2xl font-bold font-mono">{value}</p>
      {sub && <p className="text-xs text-[#71717a] mt-1">{sub}</p>}
    </div>
  );
}

function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${getRiskBg(level)}`}
    >
      {level}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Overview</h2>
        <p className="text-sm text-[#71717a]">실시간 에이전트 보안 모니터링</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          icon={Bot}
          label="Total Agents"
          value={`${summaryStats.totalAgents}`}
          sub={`${summaryStats.activeAgents}개 활성`}
        />
        <SummaryCard
          icon={Activity}
          label="Events Today"
          value={summaryStats.eventsToday.toLocaleString()}
          sub="전일 대비 +12%"
          accent="#00ff88"
        />
        <SummaryCard
          icon={AlertTriangle}
          label="Risk Alerts"
          value={`${summaryStats.riskAlerts.total}`}
          sub={`critical ${summaryStats.riskAlerts.critical} · high ${summaryStats.riskAlerts.high}`}
          accent="#ff3b30"
        />
        <SummaryCard
          icon={ShieldCheck}
          label="Trust Score"
          value={`${summaryStats.trustScore}%`}
          sub="전체 평균"
          accent="#00ff88"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weekly Event Volume */}
        <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl p-5">
          <h3 className="text-sm font-medium mb-4">
            지난 7일 이벤트 볼륨
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis
                  dataKey="day"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111118",
                    border: "1px solid #1e1e2e",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "11px" }}
                />
                <Bar
                  dataKey="low"
                  stackId="a"
                  fill="#00ff88"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="medium"
                  stackId="a"
                  fill="#ff9f0a"
                />
                <Bar
                  dataKey="high"
                  stackId="a"
                  fill="#ff3b30"
                />
                <Bar
                  dataKey="critical"
                  stackId="a"
                  fill="#ff3b30"
                  opacity={0.6}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trust Score Radar */}
        <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl p-5">
          <h3 className="text-sm font-medium mb-4">
            에이전트별 신뢰도 스코어
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={trustRadarData}>
                <PolarGrid stroke="#1e1e2e" />
                <PolarAngleAxis
                  dataKey="agent"
                  stroke="#71717a"
                  fontSize={11}
                />
                <PolarRadiusAxis
                  domain={[70, 100]}
                  stroke="#1e1e2e"
                  fontSize={10}
                />
                <Radar
                  name="Trust Score"
                  dataKey="score"
                  stroke="#00ff88"
                  fill="#00ff88"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Event Feed + Agent Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Event Feed */}
        <div className="lg:col-span-2 bg-[#111118] border border-[#1e1e2e] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">실시간 이벤트 피드</h3>
            <span className="text-[10px] text-[#71717a] font-mono">
              LIVE · {events.length}건
            </span>
          </div>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#0a0a0f]/50 transition-colors group"
              >
                <div className="flex-shrink-0">
                  <Clock className="w-3 h-3 text-[#71717a]" />
                </div>
                <div className="flex-shrink-0 w-16">
                  <span className="text-[10px] font-mono text-[#71717a]">
                    {new Date(evt.timestamp).toLocaleTimeString("ko-KR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex-shrink-0 w-16">
                  <span className="text-xs font-medium">{evt.agentName}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#71717a] truncate block">
                    {evt.action}
                    <span className="text-[#71717a]/60"> → </span>
                    {evt.target}
                  </span>
                </div>
                <RiskBadge level={evt.riskLevel} />
              </div>
            ))}
          </div>
        </div>

        {/* Agent Status Cards */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">에이전트 상태</h3>
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4 hover:border-[#00ff88]/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{agent.emoji}</span>
                  <span className="text-sm font-medium">{agent.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}
                  />
                  <span className="text-[10px] text-[#71717a] font-mono">
                    {agent.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#71717a]">
                  오늘 {agent.eventsToday}건
                </span>
                <RiskBadge level={agent.riskLevel} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
