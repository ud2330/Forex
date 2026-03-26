import { useState, useEffect } from "react";
import { T, ICONS, Badge } from "../components/shared.jsx";

export default function WelcomeScreen({ onEnter }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh", background: T.bg,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      fontFamily: "'JetBrains Mono',monospace",
    }}>
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: `linear-gradient(${T.border}28 1px,transparent 1px),linear-gradient(90deg,${T.border}28 1px,transparent 1px)`,
        backgroundSize: "48px 48px", pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.blue}0A 0%, transparent 70%)`,
        top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none",
      }}/>

      <div style={{
        position: "relative", zIndex: 1, textAlign: "center", maxWidth: 560, padding: "0 24px",
        opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(32px)",
        transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 16,
          background: `linear-gradient(135deg,${T.blue},${T.green})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 32px", boxShadow: `0 0 40px ${T.blue}30`,
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
        </div>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: `${T.blue}12`, border: `1px solid ${T.blue}30`,
          borderRadius: 6, padding: "5px 14px", marginBottom: 24,
        }}>
          <div className="live-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: T.green }}/>
          <span style={{ color: T.blue, fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>FOREX INTELLIGENCE SUITE</span>
        </div>

        <h1 style={{
          fontFamily: "'Sora',sans-serif",
          fontSize: 42, fontWeight: 800, color: T.text,
          lineHeight: 1.15, letterSpacing: -1.5, marginBottom: 16,
        }}>
          Currency Decisions<br/>
          <span style={{ color: T.blue }}>Made Simple</span>
        </h1>

        <p style={{
          color: T.textSec, fontSize: 14, lineHeight: 1.8,
          marginBottom: 40, maxWidth: 420, margin: "0 auto 40px",
        }}>
          Real-time exchange rate tracking with clear, plain-English advice.
          Know exactly when to exchange money, what affects rates, and how to get the best deal.
        </p>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
          {["Live Rate Tracking","Best Time Alerts","News Impact","Calculator","Plain English Explanations"].map((f, i) => (
            <div key={i} style={{
              background: T.card, border: `1px solid ${T.border}`,
              borderRadius: 20, padding: "6px 14px",
              color: T.textSec, fontSize: 11, fontWeight: 600,
            }}>{f}</div>
          ))}
        </div>

        <button
          onClick={onEnter}
          style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: T.blue, border: "none", borderRadius: 10,
            padding: "14px 32px", color: "#fff",
            fontSize: 14, fontWeight: 700, letterSpacing: 0.3,
            boxShadow: `0 8px 32px ${T.blue}40`, transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = T.blue;    e.currentTarget.style.transform = "none"; }}
        >
          Get Started
          <span style={{ color: "rgba(255,255,255,0.7)" }}>{ICONS.arrow}</span>
        </button>

        <div style={{ marginTop: 24, color: T.textDim, fontSize: 11 }}>
          No account needed — select a currency pair and begin
        </div>
      </div>
    </div>
  );
}
