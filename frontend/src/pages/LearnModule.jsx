import { useState } from "react";
import { T, ICONS, Badge } from "../components/shared.jsx";

const ITEMS = [
  { q: "Why does the exchange rate change every day?",
    a: "Think of currencies like any other commodity — the price goes up when more people want to buy and down when fewer want it. Every day, millions of banks, businesses, governments and individuals buy and sell currencies to pay for imports, investments and travel. All those transactions push the rate up or down. Big news — like a government raising interest rates — can cause a large move in minutes." },
  { q: "Why does my bank give a worse rate than Google shows?",
    a: 'The rate on Google is called the "mid-market rate" — the fair, real value with no markup. Banks and exchange counters add their profit margin on top of this. This hidden fee is usually 1–4%. On a ₹1 lakh transfer, a 3% markup means you lose ₹3,000. Always ask your provider: "What is the total amount I receive after all fees?" and compare at least two providers before exchanging.' },
  { q: "When is the best time to exchange money?",
    a: "Weekday mornings (Tuesday and Wednesday are often best) when all markets are fully active tend to have slightly better rates. Avoid exchanging right before or after major news events — the rate can swing sharply in either direction. If you are not in a rush and the rate is lower than it was last week, waiting a few days often helps. If you need the money urgently, exchange now — a small rate difference matters less than timing your actual need." },
  { q: "What makes a currency stronger or weaker?",
    a: "Three main forces: (1) Interest rates — when a country raises rates, investors move money there to earn more, increasing demand for that currency and making it stronger. (2) Economic health — strong jobs data, high GDP growth and good exports signal a healthy economy, attracting investment and strengthening the currency. (3) Political stability — uncertainty, elections and government crises make investors nervous; they move their money to safer currencies." },
  { q: "Is it safe to use online transfer services like Wise or Remitly?",
    a: "Yes — regulated services like Wise, Remitly, Western Union and PayPal are safe for most personal transfers. They are licenced by financial authorities and typically offer better rates than banks. For India, they are authorised under RBI's Money Transfer Service Scheme. For very large amounts above 10 lakh rupees, a bank wire transfer may offer additional safeguards." },
  { q: "Airport counter vs bank vs online transfer — which is best?",
    a: "In order from best to worst rate: (1) Online services like Wise — usually closest to the real rate with low flat fees. (2) Your home bank — reasonable rate, especially if you have a premium account. (3) Local exchange shops in the city — can be competitive, always compare. (4) Airport or hotel counters — worst rates, often 5–8% above mid-market. If you must use an airport counter, exchange the minimum amount you need and convert the rest elsewhere." },
  { q: "What does 'volatile' currency mean?",
    a: "A volatile currency is one whose rate changes quickly and unpredictably — up and down in large swings. Bitcoin is extremely volatile. The Indian Rupee is moderately volatile. The Swiss Franc is very stable. Higher volatility means higher risk — the rate you see today might be very different tomorrow. If you are planning a large transfer, check the volatility rating and consider whether timing matters to you." },
];

export default function LearnModule() {
  const [open, setOpen] = useState(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{
        background: `linear-gradient(135deg,${T.bg2},${T.card})`,
        border: `1px solid ${T.border}`, borderRadius: 12, padding: 24, marginBottom: 8,
      }}>
        <Badge label="PLAIN ENGLISH GUIDE" color={T.blue}/>
        <h2 style={{ fontFamily: "'Sora',sans-serif", color: T.text, fontSize: 20, fontWeight: 800, margin: "12px 0 8px", letterSpacing: -0.3 }}>
          Currency Explained Simply
        </h2>
        <p style={{ color: T.textSec, fontSize: 13, lineHeight: 1.7 }}>
          Real answers to real questions — no financial jargon, no confusing charts.
          Just honest explanations that help you make better decisions with your money.
        </p>
      </div>

      {ITEMS.map((item, i) => (
        <div key={i} style={{
          background: T.card, border: `1px solid ${open === i ? T.blue : T.border}`,
          borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s",
        }}>
          <button onClick={() => setOpen(open === i ? null : i)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 14,
            padding: "15px 18px", background: "transparent", border: "none", textAlign: "left",
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: 6, flexShrink: 0,
              background: open === i ? `${T.blue}20` : T.bg2,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: open === i ? T.blue : T.textDim, transition: "all 0.2s",
            }}>
              {open === i ? ICONS.check : ICONS.info}
            </div>
            <span style={{ flex: 1, fontWeight: 700, fontSize: 13, color: T.text, lineHeight: 1.5 }}>{item.q}</span>
            <span style={{ color: T.textDim, fontSize: 18, transition: "transform 0.2s", transform: open === i ? "rotate(180deg)" : "none", flexShrink: 0 }}>⌄</span>
          </button>
          {open === i && (
            <div style={{
              padding: "14px 18px 18px 56px",
              fontSize: 13, color: T.textSec, lineHeight: 1.85,
              borderTop: `1px solid ${T.border}`,
            }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
