import { useState, useEffect } from "react";
import { T, Badge, Card, Loader } from "../components/shared.jsx";
import { fetchConvert, fetchConversionTable } from "../api/client.js";

export default function CalculatorModule({ pair }) {
  const [amount,    setAmount]    = useState("1000");
  const [result,    setResult]    = useState(null);
  const [tableData, setTableData] = useState([]);
  const [loading,   setLoading]   = useState(false);

  const [from, to] = pair.code.split("/");

  useEffect(() => {
    fetchConversionTable(pair.base, from, to).then(setTableData);
  }, [pair.code]);

  useEffect(() => {
    const n = parseFloat(amount);
    if (!n || n <= 0) { setResult(null); return; }
    setLoading(true);
    fetchConvert(n, pair.base, from, to)
      .then(d => { setResult(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [amount, pair.code]);

  const rate = result?.rate ?? 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <Card
        title="Currency Calculator"
        subtitle={rate ? `Live rate: 1 ${from} = ${rate.toFixed(4)} ${to}` : "Enter an amount to calculate"}
        action={<Badge label="LIVE RATE" color={T.green}/>}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "end", gap: 16, marginBottom: 20 }}>
          <div>
            <div style={{ color: T.textDim, fontSize: 10, letterSpacing: 1, fontWeight: 700, marginBottom: 8 }}>YOU SEND ({from})</div>
            <input
              type="number" value={amount} onChange={e => setAmount(e.target.value)}
              style={{
                width: "100%", background: T.bg2, border: `2px solid ${T.blue}`,
                borderRadius: 10, padding: "14px 16px",
                color: T.text, fontSize: 22, fontWeight: 800, outline: "none",
              }}
            />
          </div>
          <div style={{ paddingBottom: 16, color: T.textDim, fontSize: 22 }}>→</div>
          <div>
            <div style={{ color: T.textDim, fontSize: 10, letterSpacing: 1, fontWeight: 700, marginBottom: 8 }}>AT LIVE RATE ({to})</div>
            <div style={{
              background: `${T.green}10`, border: `2px solid ${T.green}40`,
              borderRadius: 10, padding: "14px 16px",
              color: T.green, fontSize: 22, fontWeight: 800,
            }}>
              {loading ? "…" : result
                ? result.raw.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : "—"}
            </div>
          </div>
        </div>

        {result && (
          <div style={{ background: T.bg2, borderRadius: 10, padding: "14px 16px", border: `1px solid ${T.border}` }}>
            <div style={{ color: T.textSec, fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 12 }}>REALISTIC ESTIMATES AFTER PROVIDER FEES</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                ["Best case (1% fee)",    result.after_fee_1pct,   T.green, "Wise / online transfer"],
                ["Bank transfer (2%)",    result.after_fee_2pct,   T.amber, "Standard bank rate"],
                ["Airport counter (3.5%)",result.after_fee_3_5pct, T.red,   "Worst case scenario"],
              ].map(([label, val, color, note]) => (
                <div key={label} style={{ background: T.card, borderRadius: 8, padding: "12px 14px", border: `1px solid ${T.border}` }}>
                  <div style={{ color: T.textDim, fontSize: 10, marginBottom: 6 }}>{label}</div>
                  <div style={{ color, fontSize: 17, fontWeight: 800, marginBottom: 4 }}>
                    {val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {to}
                  </div>
                  <div style={{ color: T.textDim, fontSize: 10 }}>{note}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {tableData.length > 0 && (
        <Card title="Quick Reference" subtitle={`Common amounts at today's rate (1 ${from} = ${tableData[0] ? (tableData[0].gross / 100).toFixed(4) : "…"} ${to})`}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {[`Amount (${from})`, `You Receive (${to})`, "After 2% fee", "After 3.5% fee"].map(h => (
                  <th key={h} style={{ color: T.textDim, fontSize: 10, fontWeight: 700, padding: "8px 12px", textAlign: h.startsWith("Amount") ? "left" : "right", borderBottom: `1px solid ${T.border}`, letterSpacing: 0.3 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${T.border}22` }}
                  onMouseEnter={e => e.currentTarget.style.background = T.hover + "40"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td style={{ color: T.textSec, fontSize: 13, fontWeight: 700, padding: "10px 12px" }}>{row.amount.toLocaleString()}</td>
                  <td style={{ color: T.green, fontSize: 13, fontWeight: 800, padding: "10px 12px", textAlign: "right" }}>{row.gross.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                  <td style={{ color: T.amber, fontSize: 13, fontWeight: 700, padding: "10px 12px", textAlign: "right" }}>{row.after_2pct_fee.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                  <td style={{ color: T.red,   fontSize: 13, fontWeight: 700, padding: "10px 12px", textAlign: "right" }}>{row.after_3_5pct_fee.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
