"use client";

import { useEffect, useRef, useState } from "react";

/* ───────── helpers ───────── */

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function TerminalTyping({ text, delay = 60 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, delay);
    return () => clearInterval(id);
  }, [text, delay]);
  return (
    <span className="font-mono text-[#00ff88]">
      {displayed}
      {!done && <span className="animate-pulse">▌</span>}
    </span>
  );
}

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </section>
  );
}

/* ───────── icons (inline SVG) ───────── */

function IconTrace() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="1.5">
      <path d="M3 12h4l3-9 4 18 3-9h4" />
    </svg>
  );
}
function IconRisk() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#ff3b30" strokeWidth="1.5">
      <path d="M12 2L2 22h20L12 2z" />
      <path d="M12 10v4M12 18h.01" />
    </svg>
  );
}
function IconAudit() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 8h10M7 12h6M7 16h8" />
    </svg>
  );
}
function IconPolicy() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="1.5">
      <path d="M12 2L4 5v6c0 5.5 3.4 10.7 8 12 4.6-1.3 8-6.5 8-12V5l-8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

/* ───────── main ───────── */

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,255,136,0.08),transparent)]" />

      {/* ─── Nav ─── */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-lg font-bold">
          <span className="text-2xl">🛡️</span>
          <span>
            MUFI <span className="text-[#00ff88]">Shield</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          <a href="#cta" className="hover:text-white transition-colors">Get Started</a>
        </div>
        <a
          href="#cta"
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20 hover:bg-[#00ff88]/20 transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* ─── Hero ─── */}
      <Section className="relative z-10 px-6 pt-20 pb-28 max-w-5xl mx-auto text-center">
        <div className="mb-6 inline-block px-4 py-1.5 rounded-full border border-[#00ff88]/20 bg-[#00ff88]/5 text-[#00ff88] text-sm font-mono">
          No agent action goes undetected
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          AI Agent Security,
          <br />
          <span className="text-[#00ff88]">Simplified.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Monitor every AI agent action. Detect risks. Stay compliant.
          <br className="hidden sm:block" />
          The security layer your autonomous agents need.
        </p>

        {/* Terminal typing */}
        <div className="inline-block bg-[#0d0d14] border border-white/10 rounded-lg px-6 py-3 mb-10 font-mono text-sm text-left">
          <span className="text-gray-500">$</span>{" "}
          <TerminalTyping text="shield --monitor all-agents --mode realtime" delay={50} />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="px-8 py-3.5 rounded-lg bg-[#00ff88] text-[#0a0a0f] font-semibold text-base hover:bg-[#00dd77] transition-colors shadow-[0_0_30px_rgba(0,255,136,0.2)]"
          >
            Get Started
          </a>
          <a
            href="#dashboard"
            className="px-8 py-3.5 rounded-lg border border-white/10 text-gray-300 font-medium text-base hover:border-white/30 hover:text-white transition-colors"
          >
            View Demo →
          </a>
        </div>
      </Section>

      {/* ─── Problem ─── */}
      <Section className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Traditional Security Tools <span className="text-[#ff3b30]">Weren&apos;t Built for AI Agents</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            IAM, SIEM, and API security were designed for humans and static services.
            AI agents are autonomous, unpredictable, and operate across system boundaries.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              label: "IAM",
              problem: "Identity-based access control can't track chain-of-thought decisions",
              color: "#ff3b30",
            },
            {
              label: "SIEM",
              problem: "Log aggregation misses the intent behind agent actions",
              color: "#ff3b30",
            },
            {
              label: "API Security",
              problem: "Rate limiting doesn't prevent autonomous data exfiltration",
              color: "#ff3b30",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#ff3b30]/20 transition-colors"
            >
              <div className="text-sm font-mono text-[#ff3b30] mb-2">{item.label}</div>
              <p className="text-gray-400 text-sm leading-relaxed">{item.problem}</p>
            </div>
          ))}
        </div>
        <p className="text-center mt-10 text-[#00ff88] font-medium">
          You need a security layer built specifically for AI agents. →
        </p>
      </Section>

      {/* ─── Features ─── */}
      <Section id="features" className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to <span className="text-[#00ff88]">Secure AI Agents</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Four pillars of agent security — from execution tracing to automated policy enforcement.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              icon: <IconTrace />,
              title: "Execution Tracing",
              desc: "Track every tool call, API request, and file access. Visualize session-level execution paths across systems.",
            },
            {
              icon: <IconRisk />,
              title: "Risk Detection",
              desc: "Detect PII access, mass deletion, unauthorized channel access, and abnormal behavior patterns in real-time.",
            },
            {
              icon: <IconAudit />,
              title: "Audit Trail",
              desc: "Immutable logs for every agent action — identity, tool, timestamp, input/output. Search, filter, and export for compliance.",
            },
            {
              icon: <IconPolicy />,
              title: "Policy Engine",
              desc: "Define allow/block rules per agent. Control sensitive data access with masking, blocking, or approval workflows.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="group p-8 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#00ff88]/30 hover:shadow-[0_0_30px_rgba(0,255,136,0.05)] transition-all duration-300"
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-[#00ff88] transition-colors">
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── How it works ─── */}
      <Section id="how-it-works" className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three Steps to <span className="text-[#00ff88]">Full Visibility</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Connect",
              desc: "Integrate MUFI Shield with your AI agents via SDK or API. One-line setup for OpenClaw agents.",
              code: "shield connect --agent mupengi",
            },
            {
              step: "02",
              title: "Monitor",
              desc: "Every action is captured, classified, and scored for risk in real-time. Zero performance overhead.",
              code: "shield status --live",
            },
            {
              step: "03",
              title: "Protect",
              desc: "Set policies, receive alerts, and auto-block risky actions before they cause damage.",
              code: "shield policy --enforce strict",
            },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="text-5xl font-bold text-[#00ff88]/20 mb-4 font-mono">{s.step}</div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="inline-block bg-[#0d0d14] border border-white/10 rounded px-4 py-2 font-mono text-xs text-[#00ff88]">
                $ {s.code}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── Dashboard Preview ─── */}
      <Section id="dashboard" className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your Agent Security <span className="text-[#00ff88]">Command Center</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A real-time dashboard showing agent activity, risk scores, and policy compliance at a glance.
          </p>
        </div>
        {/* Dashboard placeholder */}
        <div className="rounded-xl border border-white/10 bg-[#0d0d14] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-[#ff3b30]" />
            <div className="w-3 h-3 rounded-full bg-[#ffcc00]" />
            <div className="w-3 h-3 rounded-full bg-[#00ff88]" />
            <span className="ml-3 text-xs text-gray-500 font-mono">shield.mufi.kr/dashboard</span>
          </div>
          <div className="p-8 min-h-[350px] flex flex-col items-center justify-center gap-6">
            {/* Mock dashboard content */}
            <div className="w-full grid grid-cols-4 gap-4">
              {[
                { label: "Active Agents", value: "12", color: "#00ff88" },
                { label: "Events (24h)", value: "3,847", color: "#00ff88" },
                { label: "High Risk", value: "3", color: "#ff3b30" },
                { label: "Policies", value: "24", color: "#00ff88" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/[0.03] rounded-lg p-4 border border-white/5">
                  <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold font-mono" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
            {/* Mock event feed */}
            <div className="w-full space-y-2">
              {[
                { time: "01:42:03", agent: "mupengi", action: "tool_call: web_search", risk: "low" },
                { time: "01:41:58", agent: "kimdaeri", action: "file_write: /data/report.csv", risk: "medium" },
                { time: "01:41:52", agent: "mupengi", action: "pii_access: phone_number", risk: "high" },
                { time: "01:41:45", agent: "paul37", action: "api_call: discord.send_message", risk: "low" },
              ].map((evt, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-2 bg-white/[0.02] rounded-lg text-xs font-mono border border-white/5">
                  <span className="text-gray-500">{evt.time}</span>
                  <span className="text-[#00ff88]">{evt.agent}</span>
                  <span className="text-gray-400 flex-1">{evt.action}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      evt.risk === "high"
                        ? "bg-[#ff3b30]/20 text-[#ff3b30]"
                        : evt.risk === "medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-[#00ff88]/10 text-[#00ff88]"
                    }`}
                  >
                    {evt.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <Section id="cta" className="relative z-10 px-6 py-24 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Start monitoring your
          <br />
          <span className="text-[#00ff88]">AI agents today</span>
        </h2>
        <p className="text-gray-400 mb-10">
          Get early access to MUFI Shield. Be the first to know when we launch.
        </p>
        <form
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full sm:flex-1 px-5 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:border-[#00ff88]/50 focus:ring-1 focus:ring-[#00ff88]/30 transition-colors"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#00ff88] text-[#0a0a0f] font-semibold text-sm hover:bg-[#00dd77] transition-colors shadow-[0_0_30px_rgba(0,255,136,0.2)] whitespace-nowrap"
          >
            Get Early Access
          </button>
        </form>
      </Section>

      {/* ─── Footer ─── */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span className="text-xl">🛡️</span>
            <span>
              MUFI <span className="text-[#00ff88]">Shield</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#features" className="hover:text-gray-300 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-gray-300 transition-colors">How it works</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Docs</a>
            <a href="#" className="hover:text-gray-300 transition-colors">GitHub</a>
          </div>
          <div className="text-xs text-gray-600">
            Powered by <span className="text-gray-400">MUFI</span> · © 2026
          </div>
        </div>
      </footer>
    </main>
  );
}
