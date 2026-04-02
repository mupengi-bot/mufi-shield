"use client";

import { useState } from "react";
import {
  Filter,
  X,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import {
  events,
  agents,
  getRiskBg,
  type RiskLevel,
  type Event,
} from "@/lib/mock-data";

const riskLevels: (RiskLevel | "all")[] = ["all", "low", "medium", "high", "critical"];

export default function EventsPage() {
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "all">("all");
  const [agentFilter, setAgentFilter] = useState<string>("all");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filtered = events.filter((e) => {
    if (riskFilter !== "all" && e.riskLevel !== riskFilter) return false;
    if (agentFilter !== "all" && e.agentId !== agentFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Events</h2>
        <p className="text-sm text-[#71717a]">전체 에이전트 이벤트 타임라인</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-[#71717a]" />
          <span className="text-xs text-[#71717a]">필터:</span>
        </div>

        {/* Risk Level Filter */}
        <div className="relative">
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value as RiskLevel | "all")}
            className="appearance-none bg-[#111118] border border-[#1e1e2e] rounded-xl px-3 py-1.5 text-xs pr-7 outline-none focus:border-[#00ff88]/30"
          >
            <option value="all">전체 위험도</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <ChevronDown className="w-3 h-3 text-[#71717a] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Agent Filter */}
        <div className="relative">
          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="appearance-none bg-[#111118] border border-[#1e1e2e] rounded-xl px-3 py-1.5 text-xs pr-7 outline-none focus:border-[#00ff88]/30"
          >
            <option value="all">전체 에이전트</option>
            {agents.map((a) => (
              <option key={a.id} value={a.id}>
                {a.emoji} {a.name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-[#71717a] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <span className="text-[10px] text-[#71717a] font-mono ml-auto">
          {filtered.length}건
        </span>
      </div>

      {/* Events Table */}
      <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e]">
              {["시간", "에이전트", "액션", "대상", "위험도", ""].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-[10px] font-medium text-[#71717a] uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((evt) => (
              <tr
                key={evt.id}
                className="border-b border-[#1e1e2e]/50 hover:bg-[#0a0a0f]/50 transition-colors"
              >
                <td className="px-5 py-3 text-[10px] font-mono text-[#71717a]">
                  {new Date(evt.timestamp).toLocaleTimeString("ko-KR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </td>
                <td className="px-5 py-3 text-xs font-medium">
                  {evt.agentName}
                </td>
                <td className="px-5 py-3 text-xs text-[#e4e4e7]">
                  {evt.action}
                </td>
                <td className="px-5 py-3 text-xs text-[#71717a]">
                  {evt.target}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${getRiskBg(evt.riskLevel)}`}
                  >
                    {evt.riskLevel}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => setSelectedEvent(evt)}
                    className="text-[10px] text-[#00ff88] hover:underline"
                  >
                    상세
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-[#1e1e2e]">
              <div>
                <h3 className="font-bold text-sm">{selectedEvent.action}</h3>
                <p className="text-[10px] text-[#71717a] font-mono">
                  {selectedEvent.id} ·{" "}
                  {new Date(selectedEvent.timestamp).toLocaleString("ko-KR")}
                </p>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-2 rounded-xl hover:bg-[#0a0a0f] transition-colors"
              >
                <X className="w-4 h-4 text-[#71717a]" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0a0a0f] rounded-xl p-3">
                  <p className="text-[10px] text-[#71717a] mb-1">에이전트</p>
                  <p className="text-sm font-medium">
                    {selectedEvent.agentName}
                  </p>
                </div>
                <div className="bg-[#0a0a0f] rounded-xl p-3">
                  <p className="text-[10px] text-[#71717a] mb-1">위험도</p>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${getRiskBg(selectedEvent.riskLevel)}`}
                  >
                    {selectedEvent.riskLevel}
                  </span>
                </div>
              </div>

              <div className="bg-[#0a0a0f] rounded-xl p-3">
                <p className="text-[10px] text-[#71717a] mb-1">상세</p>
                <p className="text-xs">{selectedEvent.detail}</p>
              </div>

              {/* Execution Chain */}
              {selectedEvent.chain && (
                <div>
                  <p className="text-[10px] text-[#71717a] uppercase tracking-wider mb-3">
                    실행 체인
                  </p>
                  <div className="space-y-2">
                    {selectedEvent.chain.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-[#0a0a0f] rounded-xl p-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#1e1e2e] flex items-center justify-center text-[10px] font-mono text-[#71717a]">
                          {i + 1}
                        </div>
                        <span className="text-xs">{step.step}</span>
                        <ArrowRight className="w-3 h-3 text-[#71717a]" />
                        <span className="text-xs text-[#00ff88]">
                          {step.result}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
