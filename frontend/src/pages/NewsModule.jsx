import { T, Badge, Card, TrendIcon, Loader } from "../components/shared.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { fetchNews, fetchEvents } from "../api/client.js";

export default function NewsModule() {
  const { data: news,   loading: nl } = useFetch(fetchNews,   []);
  const { data: events, loading: el } = useFetch(fetchEvents, []);

  if (nl || el || !news || !events) return <Loader/>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <Card title="Latest News — What It Means For Your Money" subtitle="Each headline explained in plain English — no financial jargon">
        {news.map((n, i) => {
          const up = n.direction === "up";
          return (
            <div key={i} style={{
              background: T.bg2, border: `1px solid ${T.border}`,
              borderLeft: `3px solid ${up ? T.green : T.red}`,
              borderRadius: 8, padding: "14px 16px", marginBottom: 10,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
                <div style={{ color: T.text, fontSize: 13, fontWeight: 600, lineHeight: 1.5, flex: 1 }}>{n.title}</div>
                <Badge label={n.impact} color={n.impact === "High" ? T.red : T.amber}/>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <TrendIcon up={up} size={12}/>
                  <span style={{ color: up ? T.green : T.red, fontSize: 12, fontWeight: 700 }}>
                    {up ? "Positive signal" : "Negative signal"}
                  </span>
                </div>
                <div style={{ width: 1, height: 12, background: T.border }}/>
                <span style={{ color: T.textSec, fontSize: 12 }}>{n.effect}</span>
              </div>
            </div>
          );
        })}
      </Card>

      <Card title="Upcoming Events That Could Move Rates" subtitle="Mark these in your calendar if you are planning to exchange money">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["When","Event","Expected Impact"].map(h => (
                <th key={h} style={{ color: T.textDim, fontSize: 10, fontWeight: 700, padding: "8px 12px", textAlign: "left", borderBottom: `1px solid ${T.border}`, letterSpacing: 0.3 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.map((e, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${T.border}22` }}
                onMouseEnter={ev => ev.currentTarget.style.background = T.hover + "40"}
                onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "10px 12px" }}><Badge label={e.when} color={T.blue} size={10}/></td>
                <td style={{ color: T.text, fontSize: 12, fontWeight: 600, padding: "10px 12px" }}>{e.event}</td>
                <td style={{ color: T.textSec, fontSize: 12, padding: "10px 12px" }}>{e.expected_impact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
