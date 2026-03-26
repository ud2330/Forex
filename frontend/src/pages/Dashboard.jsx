import { T, ICONS, Badge, Card, ChartTip, TrendIcon, Loader } from "../components/shared.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { fetchHistory } from "../api/client.js";
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

function MetricCard({ label, value, change, note, color = T.blue, icon }) {
  const up = parseFloat(change) >= 0;
  return (
    <div
      style={{
        background: T.card, border: `1px solid ${T.border}`,
        borderRadius: 12, padding: 20, transition: "all 0.2s", cursor: "default",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = `0 8px 24px ${color}18`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none";        e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span style={{ color: T.textSec, fontSize: 10, letterSpacing: 1, fontWeight: 700 }}>{label}</span>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", color }}>
          {ICONS[icon]}
        </div>
      </div>
      <div style={{ color: T.text, fontSize: 26, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <TrendIcon up={up} size={12}/>
        <span style={{ color: up ? T.green : T.red, fontSize: 11, fontWeight: 700 }}>{up ? "+" : ""}{change}%</span>
        <span style={{ color: T.textSec, fontSize: 11 }}>{note}</span>
      </div>
    </div>
  );
}

export default function Dashboard({ pair }) {
  const [from, to] = pair.code.split("/");
  const { data, loading } = useFetch(() => fetchHistory(pair.base), [pair.code]);

  if (loading || !data) return <Loader/>;

  const { history, signal: sig, current_rate: rate, high_30d, low_30d } = data;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Signal banner */}
      <div style={{
        background:  sig.up ? `${T.green}0C` : `${T.red}0C`,
        border:      `1px solid ${sig.up ? T.green : T.red}28`,
        borderLeft:  `4px solid ${sig.up ? T.green : T.red}`,
        borderRadius: 10, padding: "14px 18px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ color: sig.up ? T.green : T.red, fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
            {sig.up ? "GOOD TIME TO EXCHANGE" : "CONSIDER WAITING"}
          </div>
          <div style={{ color: T.text, fontSize: 14, fontWeight: 600 }}>
            {sig.up
              ? `${from} is stronger than usual — you get more ${to} per ${from} right now`
              : `${from} has weakened — waiting a few days may get you a better rate`}
          </div>
        </div>
        <Badge label={`${sig.pct}% vs 5-day avg`} color={sig.up ? T.green : T.red}/>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        <MetricCard label="CURRENT RATE" value={rate.toFixed(4)}      change={sig.up ? `+${sig.pct}` : `-${sig.pct}`} note="vs 5-day avg"    color={T.blue}  icon="activity"/>
        <MetricCard label="30-DAY HIGH"  value={high_30d.toFixed(4)}  change="+1.2"                                    note="since last month" color={T.green} icon="bar"/>
        <MetricCard label="30-DAY LOW"   value={low_30d.toFixed(4)}   change="-0.8"                                    note="since last month" color={T.amber} icon="zap"/>
        <MetricCard label="VOLATILITY"   value={pair.volatility}       change={sig.up ? "0.4" : "-0.6"}                note="today"            color={T.red}   icon="layers"/>
      </div>

      {/* Chart */}
      <Card
        title={`Rate — Last 30 Days`}
        subtitle={`How much ${to} you get for 1 ${from} · includes 7-day average line`}
        action={<Badge label="LIVE" color={T.green}/>}
      >
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={history}>
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={T.blue} stopOpacity={0.25}/>
                <stop offset="95%" stopColor={T.blue} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={`${T.border}80`}/>
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: T.textSec }} interval={5}/>
            <YAxis domain={["auto","auto"]} tick={{ fontSize: 10, fill: T.textSec }} width={62}/>
            <Tooltip content={p => <ChartTip {...p}/>}/>
            <Area type="monotone" dataKey="rate" stroke={T.blue}  fill="url(#rg)" strokeWidth={2.5} dot={false} name="Rate"/>
            <Line type="monotone" dataKey="sma7" stroke={T.amber} strokeWidth={1.5} dot={false} strokeDasharray="5 4" name="7-day Avg"/>
          </AreaChart>
        </ResponsiveContainer>

        <div style={{ display: "flex", gap: 20, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
          {[["30 days ago", history[0].rate.toFixed(4)], ["Today", rate.toFixed(4)], ["Change", `${sig.up ? "+" : "-"}${sig.pct}%`]].map(([l, v], i) => (
            <div key={i}>
              <div style={{ color: T.textDim, fontSize: 10 }}>{l}</div>
              <div style={{ color: i === 2 ? (sig.up ? T.green : T.red) : T.text, fontWeight: 800, fontSize: 14 }}>{v}</div>
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 }}>
            {[[T.blue, "Rate"], [T.amber, "7-day Avg"]].map(([c, n]) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 2, background: c, borderRadius: 2 }}/>
                <span style={{ color: T.textSec, fontSize: 11 }}>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Tip */}
      <div style={{
        background: `${T.amber}08`, border: `1px solid ${T.amber}28`,
        borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10,
      }}>
        <span style={{ color: T.amber, marginTop: 1 }}>{ICONS.info}</span>
        <div style={{ color: T.textSec, fontSize: 12, lineHeight: 1.7 }}>
          <strong style={{ color: T.amber }}>What you see vs what you get: </strong>
          The rate shown here is the real mid-market rate. Banks and exchange counters add their own margin (usually 1–4%) on top.
          Always ask your provider: <em>"What is the final amount I receive, including all charges?"</em>
        </div>
      </div>
    </div>
  );
}
