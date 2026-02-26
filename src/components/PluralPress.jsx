import { useState, useEffect, useRef } from "react";


/* ─── Styles ─── */
const css = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes scanline {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
  @keyframes pulse-bar {
    0%, 100% { transform: scaleY(.35); opacity: .25; }
    50%       { transform: scaleY(1);   opacity: 1; }
  }
  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position:  400px 0; }
  }

  .pp-root * { box-sizing: border-box; margin: 0; padding: 0; }

  .pp-root {
    --ink:       #0b0b0b;
    --paper:     #f2ede3;
    --paper-alt: #e8e1d3;
    --cream:     #faf7f0;
    --red:       #b91c1c;
    --red-dim:   #7f1d1d;
    --gold:      #92400e;
    --gray:      #3d3a30;
    --rule:      #0b0b0b;
    --mono:      'Syne Mono', monospace;
    --serif:     'Cormorant Garamond', Georgia, serif;
    --sans:      'Syne', sans-serif;

    font-family: var(--serif);
    background: var(--paper);
    color: var(--ink);
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
  }

  /* noise grain */
  .pp-root::before {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.045'/%3E%3C/svg%3E");
    pointer-events: none; z-index: 9999;
  }

  /* ── TICKER ── */
  .pp-ticker-wrap {
    background: var(--ink);
    overflow: hidden;
    white-space: nowrap;
    padding: 6px 0;
    border-bottom: 2px solid var(--red);
  }
  .pp-ticker-inner {
    display: inline-block;
    animation: ticker 28s linear infinite;
    font-family: var(--mono);
    font-size: .58rem;
    letter-spacing: .18em;
    color: var(--red);
    text-transform: uppercase;
  }
  .pp-ticker-sep { color: #444; margin: 0 1.5rem; }

  /* ── MASTHEAD ── */
  .pp-masthead {
    border-bottom: 3px double var(--ink);
    background: var(--cream);
    position: sticky; top: 0; z-index: 50;
  }
  .pp-masthead-inner {
    max-width: 1200px; margin: 0 auto;
    padding: 0 2rem;
  }
  .pp-masthead-top {
    display: flex; align-items: center;
    justify-content: space-between;
    padding: .6rem 0;
    border-bottom: 1px solid var(--ink);
    font-family: var(--mono);
    font-size: .58rem;
    letter-spacing: .15em;
    text-transform: uppercase;
    color: var(--gray);
  }
  .pp-badge {
    background: var(--red);
    color: #fff;
    padding: .2rem .75rem;
    letter-spacing: .25em;
    font-size: .55rem;
  }
  .pp-masthead-main {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: .8rem 0;
    gap: 1rem;
  }
  .pp-brand {
    font-family: var(--serif);
    font-size: clamp(3rem, 7vw, 5rem);
    font-weight: 900;
    line-height: .92;
    letter-spacing: -.03em;
    text-align: center;
    grid-column: 2;
  }
  .pp-brand-accent { color: var(--red); }
  .pp-brand-sub {
    font-family: var(--mono);
    font-size: .52rem;
    letter-spacing: .35em;
    text-transform: uppercase;
    color: var(--gray);
    text-align: center;
    padding-bottom: .4rem;
  }
  .pp-nav-left, .pp-nav-right {
    font-family: var(--mono);
    font-size: .58rem;
    letter-spacing: .12em;
    color: var(--gray);
    text-transform: uppercase;
  }
  .pp-nav-right { text-align: right; }

  /* ── HERO ── */
  .pp-hero {
    border-bottom: 2px solid var(--ink);
    display: grid;
    grid-template-columns: 220px 1fr 220px;
  }
  .pp-hero-col {
    padding: 2rem 1.5rem;
    border-right: 1px solid var(--ink);
  }
  .pp-hero-col:last-child { border-right: none; border-left: 1px solid var(--ink); }
  .pp-col-label {
    font-family: var(--mono);
    font-size: .5rem;
    letter-spacing: .3em;
    text-transform: uppercase;
    color: var(--gray);
    border-bottom: 1px solid var(--paper-alt);
    padding-bottom: .5rem;
    margin-bottom: 1rem;
  }
  .pp-quote {
    font-style: italic;
    font-size: .95rem;
    line-height: 1.6;
    color: var(--ink);
    font-weight: 500;
    padding-left: .75rem;
    border-left: 2px solid var(--red);
    margin-bottom: 1rem;
  }
  .pp-stat-num {
    font-family: var(--serif);
    font-size: 2.8rem;
    font-weight: 700;
    line-height: 1;
    color: var(--ink);
  }
  .pp-stat-lbl {
    font-family: var(--mono);
    font-size: .55rem;
    letter-spacing: .12em;
    color: var(--gray);
    text-transform: uppercase;
    margin-top: .2rem;
  }
  .pp-stat { margin-bottom: 1.25rem; }

  .pp-hero-center {
    padding: 3rem 2.5rem;
    display: flex; flex-direction: column; justify-content: center;
    background: var(--cream);
  }
  .pp-eyebrow {
    font-family: var(--mono);
    font-size: .55rem; letter-spacing: .3em;
    text-transform: uppercase; color: var(--red);
    margin-bottom: .75rem;
  }
  .pp-headline {
    font-family: var(--serif);
    font-size: clamp(1.8rem, 3vw, 2.8rem);
    font-weight: 600; line-height: 1.15;
    margin-bottom: 1.1rem;
  }
  .pp-hero-body {
    font-size: 1rem; line-height: 1.75;
    color: var(--ink); font-weight: 400;
    max-width: 520px;
  }

  /* ── SEARCH ── */
  .pp-search-section {
    max-width: 900px; margin: 0 auto;
    padding: 3rem 2rem;
  }
  .pp-section-rule {
    display: flex; align-items: center; gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .pp-section-rule-label {
    font-family: var(--mono);
    font-size: .55rem; letter-spacing: .3em;
    text-transform: uppercase; color: var(--gray);
    white-space: nowrap;
  }
  .pp-rule-line { flex:1; height:1px; background: var(--ink); }

  .pp-search-box {
    background: var(--cream);
    border: 2px solid var(--ink);
    position: relative;
    box-shadow: 5px 5px 0 var(--ink);
    transition: box-shadow .2s;
  }
  .pp-search-box:focus-within {
    box-shadow: 8px 8px 0 var(--red);
  }
  .pp-textarea {
    width: 100%; border: none; background: transparent;
    padding: 1.5rem 1.5rem .75rem;
    font-family: var(--serif);
    font-size: 1.1rem; line-height: 1.65;
    color: var(--ink); resize: none;
    min-height: 130px; outline: none;
  }
  .pp-textarea::placeholder {
    color: var(--gray); font-style: italic;
  }
  .pp-search-bar {
    display: flex; align-items: center;
    justify-content: space-between;
    padding: .75rem 1.5rem;
    border-top: 1px solid var(--paper-alt);
  }
  .pp-chips { display: flex; gap: .5rem; }
  .pp-chip {
    font-family: var(--mono);
    font-size: .55rem; letter-spacing: .15em;
    text-transform: uppercase;
    padding: .3rem .8rem;
    border: 1px solid var(--paper-alt);
    background: transparent; color: var(--gray);
    cursor: pointer; transition: all .15s;
  }
  .pp-chip:hover, .pp-chip.active {
    background: var(--ink); color: var(--cream);
    border-color: var(--ink);
  }
  .pp-btn {
    font-family: var(--mono);
    font-size: .65rem; letter-spacing: .2em;
    text-transform: uppercase;
    padding: .7rem 2.2rem;
    background: var(--red); color: #fff;
    border: 2px solid var(--red);
    cursor: pointer; transition: all .2s;
  }
  .pp-btn:hover:not(:disabled) {
    background: var(--ink); border-color: var(--ink);
  }
  .pp-btn:disabled { opacity: .45; cursor: not-allowed; }
  .pp-hint {
    font-family: var(--mono);
    font-size: .5rem; letter-spacing: .12em;
    color: var(--gray); text-transform: uppercase;
    margin-top: .75rem;
  }

  /* ── LOADING ── */
  .pp-loading {
    text-align: center; padding: 5rem 2rem;
    animation: fadeUp .4s ease forwards;
  }
  .pp-bars {
    display: inline-flex; gap: 5px;
    align-items: flex-end; height: 44px;
    margin-bottom: 1.5rem;
  }
  .pp-bar {
    width: 7px; background: var(--ink); border-radius: 1px;
    animation: pulse-bar .9s ease-in-out infinite;
  }
  .pp-bar:nth-child(1){animation-delay:0s;height:20px}
  .pp-bar:nth-child(2){animation-delay:.12s;height:32px}
  .pp-bar:nth-child(3){animation-delay:.24s;height:16px}
  .pp-bar:nth-child(4){animation-delay:.36s;height:40px}
  .pp-bar:nth-child(5){animation-delay:.48s;height:26px}
  .pp-loading-msg {
    font-family: var(--mono);
    font-size: .65rem; letter-spacing: .2em;
    text-transform: uppercase; color: var(--gray);
    transition: opacity .3s;
  }

  /* ── RESULTS ── */
  .pp-results {
    max-width: 1200px; margin: 0 auto;
    padding: 0 2rem 5rem;
    animation: fadeUp .5s ease forwards;
  }
  .pp-results-head {
    border-top: 3px double var(--ink);
    border-bottom: 3px double var(--ink);
    padding: 1.25rem 0;
    margin-bottom: 2rem;
    display: flex; align-items: center;
    justify-content: space-between;
  }
  .pp-results-query {
    font-family: var(--serif);
    font-size: 1.5rem; font-style: italic; font-weight: 600;
  }
  .pp-results-meta {
    font-family: var(--mono);
    font-size: .55rem; letter-spacing: .15em;
    text-transform: uppercase; color: var(--gray);
    text-align: right;
  }
  .pp-results-grid {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 2rem;
  }

  /* Synthesis */
  .pp-synthesis {
    background: var(--cream);
    border: 2px solid var(--ink);
    padding: 2.25rem;
    position: relative;
  }
  .pp-synthesis::before {
    content: 'SYNTHESIS';
    position: absolute; top: -11px; left: 1.5rem;
    font-family: var(--mono); font-size: .5rem;
    letter-spacing: .3em; text-transform: uppercase;
    background: var(--red); color: #fff;
    padding: .15rem .6rem;
  }
  .pp-synthesis-text {
    font-size: 1.05rem; line-height: 1.82; font-weight: 500; color: var(--ink);
  }
  .pp-synthesis-text p { margin-bottom: 1rem; }
  .pp-synthesis-text p:last-child { margin-bottom: 0; }

  /* Spectrum */
  .pp-spectrum { margin-top: 1.75rem; padding-top: 1.5rem; border-top: 1px solid var(--paper-alt); }
  .pp-spectrum-lbl {
    font-family: var(--mono); font-size: .5rem;
    letter-spacing: .2em; text-transform: uppercase;
    color: var(--gray); margin-bottom: .75rem;
  }
  .pp-spectrum-track {
    height: 8px; position: relative;
    background: linear-gradient(to right, #1d4ed8, #6b7280, #b91c1c);
  }
  .pp-spectrum-dot {
    position: absolute; top: -5px;
    width: 18px; height: 18px;
    background: var(--ink);
    transform: translateX(-50%);
    transition: left .6s cubic-bezier(.34,1.56,.64,1);
  }
  .pp-spectrum-ends {
    display: flex; justify-content: space-between;
    font-family: var(--mono); font-size: .5rem;
    color: var(--gray); letter-spacing: .1em;
    margin-top: .3rem;
  }

  /* Key points */
  .pp-kp-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 1px; background: var(--ink);
    border: 2px solid var(--ink);
    margin-top: 1.5rem;
  }
  .pp-kp {
    background: var(--paper); padding: 1.25rem;
    animation: fadeUp .4s ease forwards; opacity: 0;
  }
  .pp-kp-num {
    font-family: var(--serif); font-size: 2.4rem;
    font-weight: 700; color: var(--red); line-height: 1;
    margin-bottom: .4rem;
  }
  .pp-kp-text {
    font-size: .85rem; line-height: 1.6; color: var(--ink); font-weight: 400;
  }

  /* Sources */
  .pp-sources-panel {
    display: flex; flex-direction: column; gap: .85rem;
  }
  .pp-sources-head {
    font-family: var(--mono); font-size: .5rem;
    letter-spacing: .25em; text-transform: uppercase;
    color: var(--gray); border-bottom: 1px solid var(--ink);
    padding-bottom: .5rem; margin-bottom: .25rem;
  }
  .pp-source {
    border: 1px solid var(--paper-alt);
    background: var(--cream);
    padding: 1rem;
    cursor: default;
    transition: border-color .15s, transform .15s;
    position: relative; overflow: hidden;
    animation: fadeUp .4s ease forwards; opacity: 0;
  }
  .pp-source::after {
    content: '';
    position: absolute; left: 0; top: 0; bottom: 0;
    width: 3px; background: var(--red);
    transform: scaleY(0); transition: transform .2s;
    transform-origin: bottom;
  }
  .pp-source:hover { border-color: var(--ink); transform: translateX(3px); }
  .pp-source:hover::after { transform: scaleY(1); }
  .pp-source-name {
    font-family: var(--serif);
    font-size: .95rem; font-weight: 700;
    margin-bottom: .3rem;
  }
  .pp-bias {
    font-family: var(--mono);
    font-size: .5rem; letter-spacing: .12em;
    text-transform: uppercase;
    padding: .15rem .45rem; display: inline-block;
    margin-bottom: .45rem;
  }
  .left  { background: #dbeafe; color: #1e3a8a; }
  .center{ background: #f3f4f6; color: #374151; }
  .right { background: #fee2e2; color: #7f1d1d; }
  .pp-source-excerpt {
    font-size: .82rem; line-height: 1.6; color: var(--ink); font-weight: 400;
  }
  .pp-source-link {
    font-family: var(--mono); font-size: .5rem;
    letter-spacing: .1em; text-transform: uppercase;
    color: var(--red); text-decoration: none;
    display: inline-block; margin-top: .45rem;
  }
  .pp-source-link::after { content: ' →'; }

  /* Footer */
  .pp-footer {
    border-top: 3px double var(--ink);
    padding: 1.5rem 2rem;
    display: flex; justify-content: space-between; align-items: center;
    max-width: 1200px; margin: 0 auto;
  }
  .pp-footer-brand {
    font-family: var(--serif);
    font-size: 1.2rem; font-weight: 700;
  }
  .pp-footer-brand span { color: var(--red); }
  .pp-footer-copy {
    font-family: var(--mono); font-size: .5rem;
    letter-spacing: .12em; text-transform: uppercase;
    color: var(--gray);
  }
  .pp-ornament {
    text-align: center; color: #c9bfaa;
    font-size: 1rem; letter-spacing: .5rem;
    padding: 1.5rem;
    font-family: var(--serif);
  }

  /* Error */
  .pp-error {
    background: #fee2e2; border: 2px solid var(--red);
    padding: 1.5rem; color: var(--red-dim);
    font-family: var(--mono); font-size: .75rem;
    letter-spacing: .05em;
  }

  @media (max-width: 900px) {
    .pp-hero { grid-template-columns: 1fr; }
    .pp-hero-col { display: none; }
    .pp-masthead-main { grid-template-columns: 1fr; }
    .pp-nav-left, .pp-nav-right { display: none; }
    .pp-brand { grid-column: 1; }
    .pp-results-grid { grid-template-columns: 1fr; }
    .pp-kp-grid { grid-template-columns: 1fr; }
  }
`;

/* ─── Ticker content ─── */
const TICKERS = [
  "PLURALPRESS", "·", "No agenda. No sponsors. No spin.", "·",
  "Plural journalism for a polarized world", "·",
  "Left. Right. Center. All in one synthesis.", "·",
  "AI-powered · Real-time · Source-agnostic", "·",
  "The press doesn't choose sides here.", "·",
  "PLURALPRESS", "·", "No agenda. No sponsors. No spin.", "·",
  "Plural journalism for a polarized world", "·",
  "Left. Right. Center. All in one synthesis.", "·",
];

/* ─── Loading messages ─── */
const LOADING_MSGS = [
  "Scanning live sources...",
  "Mapping editorial bias...",
  "Crossing divergent perspectives...",
  "Detecting notable omissions...",
  "Identifying consensus points...",
  "Assembling plural synthesis...",
];

/* ─── Counter hook ─── */
function useCounter(target, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); return; }
      setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

/* ─── Main Component ─── */
export default function PluralPress() {

  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("global");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const counter = useCounter(47);
  const resultsRef = useRef(null);
  const timerRef = useRef(null);
  const msgIdxRef = useRef(0);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const startTicker = () => {
    msgIdxRef.current = 0;
    setLoadingMsg(LOADING_MSGS[0]);
    timerRef.current = setInterval(() => {
      msgIdxRef.current = (msgIdxRef.current + 1) % LOADING_MSGS.length;
      setLoadingMsg(LOADING_MSGS[msgIdxRef.current]);
    }, 2000);
  };

  const stopTicker = () => clearInterval(timerRef.current);

  const analyze = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    startTicker();
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

    const system = `You are PluralPress, a neutral AI journalist. Your mission is to analyze a news topic from multiple ideological and editorial angles, without taking sides.

When given a topic, search the web for recent coverage, then return ONLY valid JSON with this exact schema:
{
  "synthesis": "3-5 paragraphs of plural synthesis in English. Balanced, referencing left, right, and center perspectives. Highlight what each side emphasizes and what each may be omitting.",
  "keyPoints": [
    {"num": "01", "text": "key point 1"},
    {"num": "02", "text": "key point 2"},
    {"num": "03", "text": "key point 3"}
  ],
  "sources": [
    {
      "name": "Media outlet name",
      "bias": "left|center|right",
      "excerpt": "How this outlet covers the topic (1-2 sentences)",
      "url": "URL if known, else #"
    }
  ],
  "spectrumBalance": 50
}

spectrumBalance: 0 = all left, 100 = all right, 50 = balanced.
Return ONLY the JSON. No preamble, no markdown fences.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{
            role: "user",
            content: `Analyze media coverage of this topic (region: ${region}): "${query.trim()}"`,
          }],
        }),
      });
      const data = await res.json();
      const text = data.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("");
      const clean = text.replace(/```json|```/g, "").trim();
      setResult({ ...JSON.parse(clean), query: query.trim(), timestamp: new Date().toLocaleTimeString("en-US") });
    } catch (e) {
      setError(e.message || "Unknown error");
    } finally {
      stopTicker();
      setLoading(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="pp-root">

        {/* TICKER */}
        <div className="pp-ticker-wrap">
          <div className="pp-ticker-inner">
            {TICKERS.map((t, i) => (
              <span key={i}>
                {t === "·" ? <span className="pp-ticker-sep">◆</span> : t}
                {t !== "·" && <span style={{ marginRight: "2rem" }} />}
              </span>
            ))}
          </div>
        </div>

        {/* MASTHEAD */}
        <header className="pp-masthead">
          <div className="pp-masthead-inner">
            <div className="pp-masthead-top">
              <span>{today}</span>
              <span className="pp-badge">PluralPress</span>
              <span>Synthesis · Analysis · Pluralism</span>
            </div>
            <div className="pp-masthead-main">
              <div className="pp-nav-left">
                Plural Journalism<br />
                Real-Time Sources<br />
                Zero Editorial Bias
              </div>
              <div style={{ gridColumn: 2, textAlign: "center" }}>
                <div className="pp-brand">
                  Synthesis<span className="pp-brand-accent">AI</span>
                </div>
                <div className="pp-brand-sub">
                  by PluralPress &nbsp;·&nbsp; The news, without the agenda
                </div>
              </div>
              <div className="pp-nav-right">
                Breaking · Analysis<br />
                World · Politics<br />
                Science · Economy
              </div>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="pp-hero">
          <div className="pp-hero-col">
            <div className="pp-col-label">Why It Matters</div>
            <div className="pp-quote">"The media you trust is funded by someone with an agenda."</div>
            <div className="pp-quote">"A press without pluralism is sponsored propaganda."</div>
            <div className="pp-quote">"Synthesis doesn't pick sides. It listens to all of them."</div>
          </div>

          <div className="pp-hero-center">
            <div className="pp-eyebrow">Editorial Manifesto</div>
            <h1 className="pp-headline">
              The AI that has no owner,<br />no political godfather.
            </h1>
            <p className="pp-hero-body">
              Media outlets are shaped by the interests that fund them. SíntesisAI cross-references 
              dozens of sources — left, right, and center — and returns an honest, unbiased synthesis. 
              The plural journalism that major outlets can't — or won't — do.
            </p>
          </div>

          <div className="pp-hero-col">
            <div className="pp-col-label">Coverage Stats</div>
            <div className="pp-stat">
              <div className="pp-stat-num">{counter}</div>
              <div className="pp-stat-lbl">live media outlets</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-num">360°</div>
              <div className="pp-stat-lbl">political spectrum covered</div>
            </div>
            <div className="pp-stat">
              <div className="pp-stat-num">0</div>
              <div className="pp-stat-lbl">advertisers who influence output</div>
            </div>
          </div>
        </section>

        <div className="pp-ornament">— ◆ ◆ ◆ —</div>

        {/* SEARCH */}
        <section className="pp-search-section">
          <div className="pp-section-rule">
            <span className="pp-section-rule-label">Query the Press</span>
            <div className="pp-rule-line" />
          </div>

          <div className="pp-search-box">
            <textarea
              className="pp-textarea"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) analyze(); }}
              placeholder="Paste a news story, headline, or topic for plural analysis…"
              maxLength={1200}
              rows={5}
            />
            <div className="pp-search-bar">
              <div className="pp-chips">
                {["global", "americas", "europe", "asia"].map((r) => (
                  <button
                    key={r}
                    className={`pp-chip${region === r ? " active" : ""}`}
                    onClick={() => setRegion(r)}
                  >
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
              <button className="pp-btn" onClick={analyze} disabled={loading || !query.trim()}>
                {loading ? "Analyzing…" : "Analyze →"}
              </button>
            </div>
          </div>
          <div className="pp-hint">⌘ + Enter to submit &nbsp;·&nbsp; {query.length}/1200 characters</div>
        </section>

        {/* RESULTS AREA */}
        <div ref={resultsRef} />

        {loading && (
          <div className="pp-loading">
            <div className="pp-bars">
              {[0,1,2,3,4].map(i => <div key={i} className="pp-bar" />)}
            </div>
            <div className="pp-loading-msg">{loadingMsg}</div>
          </div>
        )}

        {error && !loading && (
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 2rem 3rem" }}>
            <div className="pp-error">Error: {error}</div>
          </div>
        )}

        {result && !loading && (
          <section className="pp-results">
            <div className="pp-results-head">
              <div className="pp-results-query">"{result.query}"</div>
              <div className="pp-results-meta">
                {result.sources?.length || 0} sources &nbsp;·&nbsp; {result.timestamp}
              </div>
            </div>

            <div className="pp-results-grid">
              {/* Left: synthesis + key points */}
              <div>
                <div className="pp-synthesis">
                  <div className="pp-synthesis-text">
                    {result.synthesis.split("\n").filter(p => p.trim()).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="pp-spectrum">
                    <div className="pp-spectrum-lbl">Coverage spectrum analyzed</div>
                    <div className="pp-spectrum-track">
                      <div className="pp-spectrum-dot" style={{ left: `${result.spectrumBalance ?? 50}%` }} />
                    </div>
                    <div className="pp-spectrum-ends">
                      <span>◀ Left</span>
                      <span>Center</span>
                      <span>Right ▶</span>
                    </div>
                  </div>
                </div>

                {result.keyPoints?.length > 0 && (
                  <>
                    <div className="pp-section-rule" style={{ marginTop: "2rem" }}>
                      <span className="pp-section-rule-label">Key Points</span>
                      <div className="pp-rule-line" />
                    </div>
                    <div className="pp-kp-grid">
                      {result.keyPoints.map((kp, i) => (
                        <div key={i} className="pp-kp" style={{ animationDelay: `${i * 0.1}s` }}>
                          <div className="pp-kp-num">{kp.num}</div>
                          <div className="pp-kp-text">{kp.text}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Right: sources */}
              <div className="pp-sources-panel">
                <div className="pp-sources-head">Sources Analyzed</div>
                {result.sources?.map((src, i) => (
                  <div key={i} className="pp-source" style={{ animationDelay: `${i * 0.08}s` }}>
                    <div className="pp-source-name">{src.name}</div>
                    <span className={`pp-bias ${src.bias}`}>
                      {src.bias === "left" ? "Left-leaning" : src.bias === "right" ? "Right-leaning" : "Center"}
                    </span>
                    <div className="pp-source-excerpt">{src.excerpt}</div>
                    {src.url && src.url !== "#" && (
                      <a href={src.url} target="_blank" rel="noreferrer" className="pp-source-link">
                        Read source
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="pp-ornament">— ◆ —</div>

        {/* FOOTER */}
        <footer className="pp-footer">
          <div className="pp-footer-brand">
            Synthesis<span>AI</span> &nbsp;<span style={{ color: "#c9bfaa", fontSize: "1rem" }}>by</span>&nbsp;
            <span style={{ color: "var(--red)", fontSize: "1.1rem" }}>PluralPress</span>
          </div>
          <div className="pp-footer-copy">
            The AI has no agenda. The news does.
          </div>
        </footer>

      </div>
    </>
  );
}
