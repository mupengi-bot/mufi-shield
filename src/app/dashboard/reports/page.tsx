"use client";

import {
  FileText,
  Download,
  TrendingUp,
  TrendingDown,
  Calendar,
  BarChart3,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { reports, agentReportData } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Reports</h2>
        <p className="text-sm text-[#71717a]">보안 리포트 및 통계</p>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-[#111118] border border-[#1e1e2e] rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00ff88]/10 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#00ff88]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium">{report.period}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Calendar className="w-3 h-3 text-[#71717a]" />
                    <span className="text-[10px] text-[#71717a]">
                      {report.type === "weekly" ? "주간" : "월간"} ·{" "}
                      {report.generatedAt}
                    </span>
                  </div>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${
                  report.type === "weekly"
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-purple-500/10 text-purple-400"
                }`}
              >
                {report.type}
              </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#0a0a0f] rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <BarChart3 className="w-3 h-3 text-[#71717a]" />
                  <span className="text-[10px] text-[#71717a]">총 이벤트</span>
                </div>
                <p className="text-sm font-bold font-mono">
                  {report.totalEvents.toLocaleString()}
                </p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <ShieldAlert className="w-3 h-3 text-[#ff3b30]" />
                  <span className="text-[10px] text-[#71717a]">
                    위험 이벤트
                  </span>
                </div>
                <p className="text-sm font-bold font-mono text-[#ff3b30]">
                  {report.riskEvents.toLocaleString()}
                </p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3 h-3 text-[#ff9f0a]" />
                  <span className="text-[10px] text-[#71717a]">차단 액션</span>
                </div>
                <p className="text-sm font-bold font-mono text-[#ff9f0a]">
                  {report.blockedActions}
                </p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  {report.trustScoreChange >= 0 ? (
                    <TrendingUp className="w-3 h-3 text-[#00ff88]" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-[#ff3b30]" />
                  )}
                  <span className="text-[10px] text-[#71717a]">
                    신뢰도 변화
                  </span>
                </div>
                <p
                  className={`text-sm font-bold font-mono ${
                    report.trustScoreChange >= 0
                      ? "text-[#00ff88]"
                      : "text-[#ff3b30]"
                  }`}
                >
                  {report.trustScoreChange >= 0 ? "+" : ""}
                  {report.trustScoreChange}%
                </p>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl text-xs text-[#71717a] hover:text-[#e4e4e7] hover:border-[#00ff88]/20 transition-colors">
              <Download className="w-3.5 h-3.5" />
              PDF 다운로드
            </button>
          </div>
        ))}
      </div>

      {/* Agent Summary Table */}
      <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#1e1e2e]">
          <h3 className="text-sm font-medium">에이전트별 요약</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e]">
              {["에이전트", "총 이벤트", "위험 이벤트", "차단", "신뢰도"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-left text-[10px] font-medium text-[#71717a] uppercase tracking-wider"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {agentReportData.map((row) => (
              <tr
                key={row.name}
                className="border-b border-[#1e1e2e]/50 hover:bg-[#0a0a0f]/50 transition-colors"
              >
                <td className="px-5 py-3 text-sm font-medium">{row.name}</td>
                <td className="px-5 py-3 text-xs font-mono">
                  {row.events.toLocaleString()}
                </td>
                <td className="px-5 py-3 text-xs font-mono text-[#ff3b30]">
                  {row.riskEvents}
                </td>
                <td className="px-5 py-3 text-xs font-mono text-[#ff9f0a]">
                  {row.blocked}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-mono ${
                      row.trustScore >= 95
                        ? "text-[#00ff88]"
                        : row.trustScore >= 90
                          ? "text-[#ff9f0a]"
                          : "text-[#ff3b30]"
                    }`}
                  >
                    {row.trustScore}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
