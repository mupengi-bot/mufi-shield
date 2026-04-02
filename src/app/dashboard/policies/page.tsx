"use client";

import { useState } from "react";
import {
  ShieldCheck,
  ShieldOff,
  Plus,
  X,
  Tag,
  Zap,
} from "lucide-react";
import { policies, type Policy } from "@/lib/mock-data";

export default function PoliciesPage() {
  const [policyList, setPolicyList] = useState<Policy[]>(policies);
  const [showAdd, setShowAdd] = useState(false);

  const togglePolicy = (id: string) => {
    setPolicyList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Policies</h2>
          <p className="text-sm text-[#71717a]">에이전트 보안 정책 관리</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#00ff88]/10 text-[#00ff88] rounded-xl text-sm hover:bg-[#00ff88]/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          정책 추가
        </button>
      </div>

      {/* Policy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {policyList.map((policy) => (
          <div
            key={policy.id}
            className={`bg-[#111118] border rounded-2xl p-5 transition-colors ${
              policy.active
                ? "border-[#00ff88]/20"
                : "border-[#1e1e2e] opacity-60"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    policy.active
                      ? "bg-[#00ff88]/10"
                      : "bg-[#1e1e2e]"
                  }`}
                >
                  {policy.active ? (
                    <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
                  ) : (
                    <ShieldOff className="w-4 h-4 text-[#71717a]" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-medium">{policy.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Tag className="w-3 h-3 text-[#71717a]" />
                    <span className="text-[10px] text-[#71717a]">
                      {policy.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Toggle */}
              <button
                onClick={() => togglePolicy(policy.id)}
                className={`w-10 h-5 rounded-full transition-colors relative ${
                  policy.active ? "bg-[#00ff88]" : "bg-[#1e1e2e]"
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${
                    policy.active ? "left-5.5" : "left-0.5"
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-[#71717a] mb-3">
              {policy.description}
            </p>

            <div className="flex items-center justify-between text-[10px] text-[#71717a]">
              <div className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                <span>트리거 {policy.triggeredCount}회</span>
              </div>
              <span>생성: {policy.createdAt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Policy Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111118] border border-[#1e1e2e] rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-[#1e1e2e]">
              <h3 className="font-bold text-sm">새 정책 추가</h3>
              <button
                onClick={() => setShowAdd(false)}
                className="p-2 rounded-xl hover:bg-[#0a0a0f] transition-colors"
              >
                <X className="w-4 h-4 text-[#71717a]" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs text-[#71717a] mb-1.5 block">
                  정책 이름
                </label>
                <input
                  type="text"
                  placeholder="예: 민감 데이터 마스킹"
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#00ff88]/30 placeholder:text-[#71717a]/50"
                />
              </div>

              <div>
                <label className="text-xs text-[#71717a] mb-1.5 block">
                  설명
                </label>
                <textarea
                  placeholder="정책 설명을 입력하세요..."
                  rows={3}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#00ff88]/30 resize-none placeholder:text-[#71717a]/50"
                />
              </div>

              <div>
                <label className="text-xs text-[#71717a] mb-1.5 block">
                  카테고리
                </label>
                <select className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#00ff88]/30">
                  <option>데이터 보호</option>
                  <option>시간 제한</option>
                  <option>속도 제한</option>
                  <option>접근 제어</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAdd(false)}
                  className="flex-1 px-4 py-2 bg-[#1e1e2e] text-[#71717a] rounded-xl text-sm hover:bg-[#1e1e2e]/80 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={() => setShowAdd(false)}
                  className="flex-1 px-4 py-2 bg-[#00ff88]/10 text-[#00ff88] rounded-xl text-sm hover:bg-[#00ff88]/20 transition-colors"
                >
                  추가
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
