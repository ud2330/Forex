import { useState } from "react";
import { T, ICONS, Badge } from "../components/shared.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { fetchPairs } from "../api/client.js";

const FAV = ["USD/INR", "EUR/USD", "AED/INR"];

export default function PairSelector({ onSelect }) {
  const [q, setQ]           = useState("");
  const { data: pairs = [] } = useFetch(fetchPairs, []);

  const shown = q
    ? pairs.filter(p => p.code.toLowerCase().includes(q.toLowerCase()) || p.name.toLowerCase().includes(q.toLowerCase()))
    : pairs;

  return (
    <div style={{
      minHeight: "100vh", background: T.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, fontFamily: "'JetBrains Mono',monospace", position: "relative",
    }}>
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: `linear-gradient(${T.border}22 1px,transparent 1px),linear-gradient(90deg,${T.border}22 1px,transparent 1px)`,
        backgroundSize: "48px 48px", pointerEvents: "none",
      }}/>

      <div className="fade-up" style={{
        background: T.card, border: `1px solid ${T.border}`,
        borderRadius: 16, padding: 36, width: "100%", maxWidth: 580,
        boxShadow: `0 0 80px ${T.blue}10`, position: "relative", zIndex: 1,
      }}>
        <div style={{ marginBottom: 28, textAlign: "center" }}>
          <Badge label="STEP 1 OF 1" color={T.blue}/>
          <h2 style={{
            fontFamily: "'Sora',sans-serif",
            color: T.text, fontSize: 22, fontWeight: 800,
            margin: "12px 0 6px", letterSpacing: -0.5,
          }}>Select a Currency Pair</h2>
          <p style={{ color: T.textSec, fontSize: 12 }}>
            Choose the two currencies you want to track and analyse
          </p>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 24 }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: T.textDim }}>
            {ICONS.search}
          </div>
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search pairs — USD/INR, Euro, Rupee..."
            style={{
              width: "100%", background: T.bg2, border: `1px solid ${T.border}`,
              borderRadius: 8, padding: "10px 14px 10px 40px",
              color: T.text, fontSize: 13, outline: "none",
            }}
          />
        </div>

        {/* Quick select */}
        {!q && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ color: T.textDim, fontSize: 10, letterSpacing: 1.5, fontWeight: 700, marginBottom: 10 }}>QUICK SELECT</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {FAV.map(code => {
                const p = pairs.find(x => x.code === code);
                return p ? (
                  <button key={code} onClick={() => onSelect(p)} style={{
                    background: `${T.amber}10`, border: `1px solid ${T.amber}30`,
                    borderRadius: 6, padding: "6px 14px",
                    color: T.amber, fontSize: 12, fontWeight: 700, transition: "all 0.15s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = `${T.amber}20`}
                    onMouseLeave={e => e.currentTarget.style.background = `${T.amber}10`}
                  >{code}</button>
                ) : null;
              })}
            </div>
          </div>
        )}

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, maxHeight: 320, overflowY: "auto" }}>
          {shown.map(p => (
            <button key={p.code} onClick={() => onSelect(p)} style={{
              background: T.bg2, border: `1px solid ${T.border}`,
              borderRadius: 10, padding: "12px 14px", textAlign: "left",
              display: "flex", flexDirection: "column", gap: 5, transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.blue; e.currentTarget.style.background = `${T.blue}08`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.bg2; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: T.text, fontSize: 13, fontWeight: 700 }}>{p.code}</span>
                <Badge
                  label={p.volatility}
                  color={p.volatility === "Low" ? T.green : p.volatility === "High" || p.volatility === "Very High" ? T.red : T.amber}
                  size={9}
                />
              </div>
              <span style={{ color: T.textSec, fontSize: 10, lineHeight: 1.4 }}>{p.name}</span>
              <span style={{ color: T.textDim, fontSize: 9 }}>{p.hours}</span>
            </button>
          ))}
        </div>

        {q && shown.length === 0 && (
          <div style={{ textAlign: "center", color: T.textSec, fontSize: 13, padding: 24 }}>
            No pairs found for "{q}"
          </div>
        )}
      </div>
    </div>
  );
}
