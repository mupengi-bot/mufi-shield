"use client";

import { useState } from "react";
import { X, Clock, ExternalLink } from "lucide-react";
import {
  agents,
  events,
  getRiskBg,
  getStatusColor,
  type Agent,
} from "@/lib/mock-data";

export default function AgentsPage() {
  const [selected, setSelected] = useState<Agent | null>(null);

  const agentEvents = selected
    ? events.filter((e) => e.agentId === selected.id)
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Agents</h2>
        <p className="text-sm text-[#71717a]">등록된 AI 에이전트 관리</p>
      </div>

      {/* Table */}
      <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e]">
              {["에이전트", "상태", "고객사", "이벤트 수", "마지막 활동", "신뢰도", "위험도"].map(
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
            {agents.map((agent) => (
              <tr
                key={agent.id}
                onClick={() => setSelected(agent)}
                className="border-b border-[#1e1e2e]/50 hover:bg-[#0a0a0f]/50 cursor-pointer transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{agent.emoji}</span>
                    <span className="text-sm font-medium">{agent.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}
                    />
                    <span className="text-xs font-mono text-[#71717a]">
                      {agent.status}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs text-[#71717a]">
                  {agent.client}
                </td>
                <td className="px-5 py-3 text-xs font-mono">
                  {agent.eventsToday.toLocaleString()}
                </td>
                <td className="px-5 py-3 text-xs text-[#71717a]">
                  {agent.lastActivity}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-mono ${
                      agent.trustScore >= 95
                        ? "text-[#00ff88]"
                        : agent.trustScore >= 90
                          ? "text-[#ff9f0a]"
                          : "text-[#ff3b30]"
                    }`}
                  >
                    {agent.trustScore}%
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${getRiskBg(agent.riskLevel)}`}
                  >
                    {agent.riskLevel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-[#1e1e2e]">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{selected.emoji}</span>
                <div>
                  <h3 className="font-bold">{selected.name}</h3>
                  <p className="text-xs text-[#71717a]">{selected.client}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-xl hover:bg-[#0a0a0f] transition-colors"
              >
                <X className="w-4 h-4 text-[#71717a]" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#0a0a0f] rounded-xl p-3 text-center">
                  <p className="text-lg font-bold font-mono">
                    {selected.eventsToday}
                  </p>
                  <p className="text-[10px] text-[#71717a]">오늘 이벤트</p>
                </div>
                <div className="bg-[#0a0a0f] rounded-xl p-3 text-center">
                  <p
                    className={`text-lg font-bold font-mono ${
                      selected.trustScore >= 95
                        ? "text-[#00ff88]"
                        : selected.trustScore >= 90
                          ? "text-[#ff9f0a]"
                          : "text-[#ff3b30]"
                    }`}
                  >
                    {selected.trustScore}%
                  </p>
                  <p className="text-[10px] text-[#71717a]">신뢰도</p>
                </div>
                <div className="bg-[#0a0a0f] rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <div
                      className={`w-2 h-2 rounded-full ${getStatusColor(selected.status)}`}
                    />
                    <p className="text-sm font-mono">{selected.status}</p>
                  </div>
                  <p className="text-[10px] text-[#71717a]">상태</p>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h4 className="text-xs font-medium text-[#71717a] mb-3 uppercase tracking-wider">
                  실행 타임라인
                </h4>
                {agentEvents.length === 0 ? (
                  <p className="text-xs text-[#71717a]">이벤트 없음</p>
                ) : (
                  <div className="space-y-2">
                    {agentEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="flex items-start gap-3 p-3 bg-[#0a0a0f] rounded-xl"
                      >
                        <Clock className="w-3 h-3 text-[#71717a] mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-[#71717a]">
                              {new Date(evt.timestamp).toLocaleTimeString(
                                "ko-KR",
                                { hour: "2-digit", minute: "2-digit" }
                              )}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${getRiskBg(evt.riskLevel)}`}
                            >
                              {evt.riskLevel}
                            </span>
                          </div>
                          <p className="text-xs mt-1">{evt.action}</p>
                          <p className="text-[10px] text-[#71717a]">
                            {evt.detail}
                          </p>
                          {evt.chain && (
                            <div className="mt-2 space-y-1">
                              {evt.chain.map((step, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2 text-[10px]"
                                >
                                  <ExternalLink className="w-2.5 h-2.5 text-[#71717a]" />
                                  <span className="text-[#71717a]">
                                    {step.step}
                                  </span>
                                  <span className="text-[#00ff88]">
                                    → {step.result}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
