import { T, ICONS, Badge, Card, TrendIcon, Loader } from "../components/shared.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { fetchStrength } from "../api/client.js";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function StrengthModule() {
  const { data, loading } = useFetch(fetchStrength, []);
  if (loading || !data) return <Loader/>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <Card title="Currency Strength Ranking" subtitle="How each major currency is performing right now — higher score means stronger currency">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Rank","Currency","Strength Score","24h Change","Status"].map(h => (
                <th key={h} style={{ color: T.textDim, fontSize: 10, fontWeight: 700, padding: "8px 12px", textAlign: "left", borderBottom: `1px solid ${T.border}`, letterSpacing: 0.3 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${T.border}22` }}
                onMouseEnter={e => e.currentTarget.style.background = T.hover + "40"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ color: T.textDim, fontSize: 12, padding: "11px 12px" }}>#{i + 1}</td>
                <td style={{ color: T.text, fontSize: 14, fontWeight: 800, padding: "11px 12px" }}>{d.currency}</td>
                <td style={{ padding: "11px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1, height: 6, background: T.border, borderRadius: 3, overflow: "hidden", maxWidth: 120 }}>
                      <div style={{ height: "100%", width: `${d.score}%`, background: d.score > 70 ? T.green : d.score > 55 ? T.blue : T.amber, borderRadius: 3 }}/>
                    </div>
                    <span style={{ color: T.text, fontSize: 12, fontWeight: 700 }}>{d.score}</span>
                  </div>
                </td>
                <td style={{ padding: "11px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <TrendIcon up={d.change >= 0} size={12}/>
                    <span style={{ color: d.change >= 0 ? T.green : T.red, fontSize: 12, fontWeight: 700 }}>
                      {d.change >= 0 ? "+" : ""}{d.change}%
                    </span>
                  </div>
                </td>
                <td style={{ padding: "11px 12px" }}>
                  <Badge
                    label={d.score > 70 ? "Strong" : d.score > 55 ? "Neutral" : "Weak"}
                    color={d.score > 70 ? T.green : d.score > 55 ? T.blue : T.amber}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Visual Comparison" subtitle="Strength score for each currency (100 = maximum strength)">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} layout="vertical" barSize={18}>
            <CartesianGrid strokeDasharray="3 3" stroke={`${T.border}80`} horizontal={false}/>
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: T.textSec }}/>
            <YAxis type="category" dataKey="currency" tick={{ fontSize: 12, fill: T.text, fontWeight: 700 }} width={36}/>
            <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
              <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "8px 12px" }}>
                <div style={{ color: T.textSec, fontSize: 11, marginBottom: 4 }}>{label}</div>
                <div style={{ color: T.blue, fontSize: 13, fontWeight: 700 }}>Score: {payload[0]?.value}</div>
              </div>
            ) : null}/>
            <Bar dataKey="score" radius={[0,6,6,0]} name="Score">
              {data.map((d, i) => <Cell key={i} fill={d.score > 70 ? T.green : d.score > 55 ? T.blue : T.amber}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ background: `${T.blue}08`, border: `1px solid ${T.blue}20`, borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10 }}>
        <span style={{ color: T.blue, marginTop: 1, flexShrink: 0 }}>{ICONS.info}</span>
        <div style={{ color: T.textSec, fontSize: 12, lineHeight: 1.7 }}>
          <strong style={{ color: T.blue }}>What does this mean for you? </strong>
          If you want to send USD to INR and USD is "Strong," you will get more Rupees per Dollar — a good time to exchange.
          If USD is "Weak," you get fewer Rupees — consider waiting.
        </div>
      </div>
    </div>
  );
}
