import { T, Badge, Card, ChartTip, Loader } from "../components/shared.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { fetchWeekly, fetchForecast } from "../api/client.js";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

export default function TimingModule({ pair }) {
  const [from, to] = pair.code.split("/");
  const { data: weekData, loading: wl } = useFetch(() => fetchWeekly(pair.base),   [pair.code]);
  const { data: forecast, loading: fl } = useFetch(() => fetchForecast(pair.base), [pair.code]);

  if (wl || fl || !weekData || !forecast) return <Loader/>;

  const { week, best_day: bestDay, worst_day: worstDay } = weekData;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card style={{ border: `1px solid ${T.green}30`, background: `${T.green}06` }}>
          <div style={{ color: T.green, fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>BEST DAY THIS WEEK</div>
          <div style={{ color: T.text, fontFamily: "'Sora',sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 6 }}>{bestDay}</div>
          <div style={{ color: T.textSec, fontSize: 12 }}>Rate is historically highest on this day — aim to exchange in the morning</div>
        </Card>
        <Card style={{ border: `1px solid ${T.red}30`, background: `${T.red}06` }}>
          <div style={{ color: T.red, fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>AVOID THIS DAY</div>
          <div style={{ color: T.text, fontFamily: "'Sora',sans-serif", fontSize: 32, fontWeight: 800, marginBottom: 6 }}>{worstDay}</div>
          <div style={{ color: T.textSec, fontSize: 12 }}>Rate tends to dip on this day — if possible, exchange on a different day</div>
        </Card>
      </div>

      <Card title="Rate Forecast — This Week" subtitle={`Expected ${to} per 1 ${from} by day`}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={week} barSize={36}>
            <CartesianGrid strokeDasharray="3 3" stroke={`${T.border}80`}/>
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: T.textSec }}/>
            <YAxis domain={["auto","auto"]} tick={{ fontSize: 10, fill: T.textSec }} width={62}/>
            <Tooltip content={p => <ChartTip {...p}/>}/>
            <Bar dataKey="rate" radius={[6,6,0,0]} name="Rate">
              {week.map((d, i) => (
                <Cell key={i} fill={d.day === bestDay ? T.green : d.day === worstDay ? T.red : T.blue}/>
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 20, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
          {[[T.green, "Best day"], [T.red, "Worst day"], [T.blue, "Normal"]].map(([c, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: c }}/>
              <span style={{ color: T.textSec, fontSize: 11 }}>{l}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="24-Hour Rate Forecast" subtitle="Hourly estimate based on recent market behaviour">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={forecast}>
            <CartesianGrid strokeDasharray="3 3" stroke={`${T.border}80`}/>
            <XAxis dataKey="hour" tick={{ fontSize: 9, fill: T.textSec }} interval={3}/>
            <YAxis domain={["auto","auto"]} tick={{ fontSize: 10, fill: T.textSec }} width={62}/>
            <Tooltip content={p => <ChartTip {...p}/>}/>
            <Line type="monotone" dataKey="forecast" stroke={T.amber} strokeWidth={2} dot={false} name="Forecast"/>
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card title="When to Exchange — Quick Guide">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Situation","What to do","Why"].map(h => (
                <th key={h} style={{ color: T.textDim, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, padding: "8px 12px", textAlign: "left", borderBottom: `1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Rate is high right now",      "Exchange now",              "You get more for your money today"],
              ["Rate fell this week",         "Wait a few days",           "Rates often recover after a short dip"],
              ["Big news event coming up",    "Wait until after the news", "Rates move sharply on news — wait for stability"],
              ["You need money urgently",     "Exchange now regardless",   "A small rate difference matters less than timing your need"],
              ["Sending a large amount",      "Split into 2–3 transfers",  "Reduces your risk if the rate changes mid-transfer"],
            ].map(([s, a, w], i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${T.border}22` }}
                onMouseEnter={e => e.currentTarget.style.background = T.hover + "40"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ color: T.text, fontSize: 12, fontWeight: 600, padding: "11px 12px" }}>{s}</td>
                <td style={{ padding: "11px 12px" }}><Badge label={a} color={a.includes("now") ? T.green : T.amber}/></td>
                <td style={{ color: T.textSec, fontSize: 12, padding: "11px 12px" }}>{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
