import { useState, useCallback, useEffect } from "react";
import { T } from "./components/shared.jsx";
import Sidebar    from "./components/Sidebar.jsx";
import TopNav     from "./components/TopNav.jsx";
import WelcomeScreen    from "./pages/WelcomeScreen.jsx";
import PairSelector     from "./pages/PairSelector.jsx";
import Dashboard        from "./pages/Dashboard.jsx";
import TimingModule     from "./pages/TimingModule.jsx";
import CalculatorModule from "./pages/CalculatorModule.jsx";
import StrengthModule   from "./pages/StrengthModule.jsx";
import NewsModule       from "./pages/NewsModule.jsx";
import LearnModule      from "./pages/LearnModule.jsx";

const PAGE_TITLES = {
  dashboard:  ["Dashboard",         "Live rate overview and exchange signal"],
  timing:     ["Best Timing",       "When is the best time to exchange your money"],
  calculator: ["Calculator",        "See exactly how much you will receive"],
  strength:   ["Currency Strength", "How each major currency is performing right now"],
  news:       ["News Impact",       "What today's news means for your exchange rate"],
  learn:      ["Learn",             "Currency explained in plain English"],
};

export default function App() {
  const [screen, setScreen] = useState("welcome"); // welcome | select | app
  const [pair,   setPair]   = useState(null);
  const [tab,    setTab]    = useState("dashboard");

  const handleEnter  = () => setScreen("select");
  const handleSelect = useCallback(p => {
    try { localStorage.setItem("fxpair", JSON.stringify(p)); } catch {}
    setPair(p);
    setScreen("app");
  }, []);
  const handleChange = () => setScreen("select");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fxpair"));
      if (saved) setPair(saved);
    } catch {}
  }, []);

  if (screen === "welcome") return <WelcomeScreen onEnter={handleEnter}/>;
  if (screen === "select")  return <PairSelector   onSelect={handleSelect}/>;

  const [pageTitle, pageSub] = PAGE_TITLES[tab];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg, fontFamily: "'JetBrains Mono',monospace" }}>
      <Sidebar active={tab} onChange={setTab}/>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopNav pair={pair} onChangePair={handleChange}/>

        <div style={{ background: T.bg2, borderBottom: `1px solid ${T.border}`, padding: "18px 28px" }}>
          <h1 style={{ color: T.text, fontSize: 18, fontWeight: 800, margin: "0 0 4px", letterSpacing: -0.3 }}>
            {pageTitle}
          </h1>
          <p style={{ color: T.textSec, fontSize: 12, margin: 0 }}>
            {pageSub} &mdash; tracking{" "}
            <span style={{ color: T.blue, fontWeight: 700 }}>{pair?.code}</span>
            {" "}({pair?.name})
          </p>
        </div>

        <div style={{
          flex: 1, overflowY: "auto", padding: 28,
          scrollbarWidth: "thin", scrollbarColor: `${T.border} transparent`,
        }}>
          {tab === "dashboard"  && <Dashboard        pair={pair}/>}
          {tab === "timing"     && <TimingModule      pair={pair}/>}
          {tab === "calculator" && <CalculatorModule  pair={pair}/>}
          {tab === "strength"   && <StrengthModule/>}
          {tab === "news"       && <NewsModule/>}
          {tab === "learn"      && <LearnModule/>}
        </div>
      </div>
    </div>
  );
}
