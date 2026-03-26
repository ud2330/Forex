import { T, ICONS } from "./shared.jsx";

const NAV = [
  { id: "dashboard",  label: "Dashboard",    icon: "home"     },
  { id: "timing",     label: "Best Timing",  icon: "zap"      },
  { id: "calculator", label: "Calculator",   icon: "calc"     },
  { id: "strength",   label: "Strength",     icon: "bar"      },
  { id: "news",       label: "News Impact",  icon: "news"     },
  { id: "learn",      label: "Learn",        icon: "book"     },
];

export default function Sidebar({ active, onChange }) {
  return (
    <div style={{
      width: 220, minHeight: "100vh", background: "#0F0F14",
      borderRight: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column", flexShrink: 0,
    }}>
      <div style={{ padding: "20px 16px 16px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: `linear-gradient(135deg,${T.blue},${T.green})`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "#fff" }}>{ICONS.activity}</span>
          </div>
          <div>
            <div style={{ color: T.text, fontSize: 13, fontWeight: 800 }}>ForexIQ</div>
            <div style={{ color: T.textDim, fontSize: 9, letterSpacing: 1 }}>INTELLIGENCE SUITE</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {NAV.map(item => {
          const on = active === item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 8, marginBottom: 2,
              background:  on ? `${T.blue}18`            : "transparent",
              border:      on ? `1px solid ${T.blue}28`  : "1px solid transparent",
              borderLeft:  on ? `3px solid ${T.blue}`    : "3px solid transparent",
              transition: "all 0.15s", textAlign: "left", color: on ? T.text : T.textSec,
            }}>
              <span style={{ color: on ? T.blue : T.textSec }}>{ICONS[item.icon]}</span>
              <span style={{ fontSize: 12, fontWeight: on ? 700 : 500 }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ padding: "12px 14px", borderTop: `1px solid ${T.border}` }}>
        <div style={{ background: `${T.green}10`, border: `1px solid ${T.green}28`, borderRadius: 8, padding: "10px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
            <div className="live-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: T.green }}/>
            <span style={{ color: T.green, fontSize: 10, fontWeight: 700 }}>LIVE DATA</span>
          </div>
          <div style={{ color: T.textDim, fontSize: 9 }}>Alpha Vantage · FRED · NewsAPI</div>
        </div>
      </div>
    </div>
  );
}
