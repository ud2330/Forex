import { T, ICONS } from "./shared.jsx";

export default function TopNav({ pair, onChangePair }) {
  const [from, to] = pair.code.split("/");
  return (
    <div style={{
      height: 60, background: T.bg2, borderBottom: `1px solid ${T.border}`,
      display: "flex", alignItems: "center", padding: "0 24px", gap: 16,
    }}>
      <button onClick={onChangePair} style={{
        display: "flex", alignItems: "center", gap: 8,
        background: T.card, border: `1px solid ${T.border}`,
        borderRadius: 8, padding: "7px 14px", transition: "all 0.15s",
      }}
        onMouseEnter={e => e.currentTarget.style.borderColor = T.blue}
        onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
      >
        <span style={{ color: T.text, fontSize: 13, fontWeight: 800 }}>{from}</span>
        <span style={{ color: T.textDim, fontSize: 12 }}>/</span>
        <span style={{ color: T.blue, fontSize: 13, fontWeight: 800 }}>{to}</span>
        <span style={{ color: T.textDim }}>{ICONS.chevron}</span>
      </button>

      <div style={{ flex: 1 }}/>

      <div style={{ color: T.textDim, fontSize: 11 }}>
        Updated {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
      </div>

      <button style={{ background: "transparent", border: `1px solid ${T.border}`, borderRadius: 8, padding: 8, color: T.textSec }}>
        {ICONS.bell}
      </button>

      <div style={{
        width: 32, height: 32, borderRadius: "50%",
        background: `linear-gradient(135deg,${T.blue},${T.green})`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ color: "#fff", fontSize: 12, fontWeight: 800 }}>U</span>
      </div>
    </div>
  );
}
