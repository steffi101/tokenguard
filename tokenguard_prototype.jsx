import { useState, useEffect, useRef } from "react";

// ===== MOCK DATA =====
const MOCK_TOKENS = [
  {
    address: "7xKX...m4Rp",
    name: "SolGuard",
    ticker: "SGUARD",
    chain: "Solana",
    age: "2h ago",
    score: 82,
    dimensions: {
      contract: { score: 91, label: "Smart Contract", details: [{ k: "Verified", v: "Yes" }, { k: "Audit", v: "CertiK (passed)" }, { k: "Mint Authority", v: "Revoked" }, { k: "Freeze Authority", v: "None" }, { k: "Proxy/Upgrade", v: "No" }] },
      tokenomics: { score: 78, label: "Tokenomics", details: [{ k: "Circulating Float", v: "42%" }, { k: "FDV / MC Ratio", v: "2.4x" }, { k: "Top 10 Holders", v: "31%" }, { k: "Vesting Lock", v: "12 months" }, { k: "Team Allocation", v: "15%" }] },
      liquidity: { score: 85, label: "Liquidity", details: [{ k: "LP Depth", v: "$284K" }, { k: "LP Locked", v: "Yes (6 mo)" }, { k: "Slippage @ $1K", v: "0.8%" }, { k: "Buy/Sell Ratio", v: "1.3" }, { k: "DEX", v: "Raydium" }] },
      team: { score: 72, label: "Team & Community", details: [{ k: "Twitter Followers", v: "12.4K" }, { k: "GitHub Commits", v: "847" }, { k: "Deployer History", v: "3 prior tokens (2 active)" }, { k: "KYC / Doxxed", v: "Partial" }, { k: "Community Age", v: "4 months" }] },
      behavior: { score: 79, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "2,847" }, { k: "Holder Growth", v: "+18%/day" }, { k: "Whale Concentration", v: "12%" }, { k: "Wash Trading Signal", v: "Low" }, { k: "Organic Transfers", v: "89%" }] }
    },
    flags: []
  },
  {
    address: "3bYz...kQ7n",
    name: "MoonPepe",
    ticker: "MPEPE",
    chain: "Solana",
    age: "18m ago",
    score: 23,
    dimensions: {
      contract: { score: 15, label: "Smart Contract", details: [{ k: "Verified", v: "No" }, { k: "Audit", v: "None" }, { k: "Mint Authority", v: "Active \u26A0\uFE0F" }, { k: "Freeze Authority", v: "Active \u26A0\uFE0F" }, { k: "Proxy/Upgrade", v: "Yes \u26A0\uFE0F" }] },
      tokenomics: { score: 18, label: "Tokenomics", details: [{ k: "Circulating Float", v: "4%" }, { k: "FDV / MC Ratio", v: "28x \u26A0\uFE0F" }, { k: "Top 10 Holders", v: "91% \u26A0\uFE0F" }, { k: "Vesting Lock", v: "None" }, { k: "Team Allocation", v: "Unknown" }] },
      liquidity: { score: 12, label: "Liquidity", details: [{ k: "LP Depth", v: "$1.2K" }, { k: "LP Locked", v: "No \u26A0\uFE0F" }, { k: "Slippage @ $1K", v: "47% \u26A0\uFE0F" }, { k: "Buy/Sell Ratio", v: "8.4" }, { k: "DEX", v: "Pump.fun" }] },
      team: { score: 31, label: "Team & Community", details: [{ k: "Twitter Followers", v: "342" }, { k: "GitHub Commits", v: "0" }, { k: "Deployer History", v: "27 prior tokens (0 active) \u26A0\uFE0F" }, { k: "KYC / Doxxed", v: "No" }, { k: "Community Age", v: "2 days" }] },
      behavior: { score: 38, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "89" }, { k: "Holder Growth", v: "+340%/day" }, { k: "Whale Concentration", v: "87% \u26A0\uFE0F" }, { k: "Wash Trading Signal", v: "High \u26A0\uFE0F" }, { k: "Organic Transfers", v: "12%" }] }
    },
    flags: ["Unverified contract with active mint authority", "91% token concentration in top 10 wallets", "Liquidity pool unlocked \u2014 rug pull risk", "Deployer has 27 prior dead tokens"]
  },
  {
    address: "9pWx...aR3j",
    name: "NexFi Protocol",
    ticker: "NEXFI",
    chain: "Ethereum",
    age: "6h ago",
    score: 67,
    dimensions: {
      contract: { score: 74, label: "Smart Contract", details: [{ k: "Verified", v: "Yes" }, { k: "Audit", v: "Pending (Halborn)" }, { k: "Mint Authority", v: "Revoked" }, { k: "Freeze Authority", v: "None" }, { k: "Proxy/Upgrade", v: "Yes (timelock)" }] },
      tokenomics: { score: 62, label: "Tokenomics", details: [{ k: "Circulating Float", v: "18%" }, { k: "FDV / MC Ratio", v: "5.6x" }, { k: "Top 10 Holders", v: "48%" }, { k: "Vesting Lock", v: "6 months" }, { k: "Team Allocation", v: "22%" }] },
      liquidity: { score: 71, label: "Liquidity", details: [{ k: "LP Depth", v: "$92K" }, { k: "LP Locked", v: "Yes (3 mo)" }, { k: "Slippage @ $1K", v: "2.1%" }, { k: "Buy/Sell Ratio", v: "1.8" }, { k: "DEX", v: "Uniswap V3" }] },
      team: { score: 68, label: "Team & Community", details: [{ k: "Twitter Followers", v: "8.1K" }, { k: "GitHub Commits", v: "312" }, { k: "Deployer History", v: "1 prior token (active)" }, { k: "KYC / Doxxed", v: "Yes" }, { k: "Community Age", v: "2 months" }] },
      behavior: { score: 58, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "614" }, { k: "Holder Growth", v: "+8%/day" }, { k: "Whale Concentration", v: "34%" }, { k: "Wash Trading Signal", v: "Medium" }, { k: "Organic Transfers", v: "61%" }] }
    },
    flags: ["Audit pending \u2014 not yet completed", "48% concentration in top 10 holders"]
  },
  {
    address: "5mNz...vB8q",
    name: "BaseSwap AI",
    ticker: "BSAI",
    chain: "Base",
    age: "42m ago",
    score: 54,
    dimensions: {
      contract: { score: 65, label: "Smart Contract", details: [{ k: "Verified", v: "Yes" }, { k: "Audit", v: "None" }, { k: "Mint Authority", v: "Revoked" }, { k: "Freeze Authority", v: "None" }, { k: "Proxy/Upgrade", v: "No" }] },
      tokenomics: { score: 41, label: "Tokenomics", details: [{ k: "Circulating Float", v: "11%" }, { k: "FDV / MC Ratio", v: "9.1x" }, { k: "Top 10 Holders", v: "62% \u26A0\uFE0F" }, { k: "Vesting Lock", v: "3 months" }, { k: "Team Allocation", v: "30% \u26A0\uFE0F" }] },
      liquidity: { score: 58, label: "Liquidity", details: [{ k: "LP Depth", v: "$38K" }, { k: "LP Locked", v: "Yes (3 mo)" }, { k: "Slippage @ $1K", v: "4.2%" }, { k: "Buy/Sell Ratio", v: "2.4" }, { k: "DEX", v: "Aerodrome" }] },
      team: { score: 52, label: "Team & Community", details: [{ k: "Twitter Followers", v: "2.1K" }, { k: "GitHub Commits", v: "54" }, { k: "Deployer History", v: "5 prior tokens (1 active)" }, { k: "KYC / Doxxed", v: "No" }, { k: "Community Age", v: "3 weeks" }] },
      behavior: { score: 49, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "203" }, { k: "Holder Growth", v: "+42%/day" }, { k: "Whale Concentration", v: "51% \u26A0\uFE0F" }, { k: "Wash Trading Signal", v: "Medium" }, { k: "Organic Transfers", v: "44%" }] }
    },
    flags: ["No smart contract audit", "62% concentration in top 10 holders", "High team allocation (30%)"]
  },
  {
    address: "8kRf...pL2w",
    name: "DegenDog",
    ticker: "DDOG",
    chain: "Solana",
    age: "5m ago",
    score: 11,
    dimensions: {
      contract: { score: 8, label: "Smart Contract", details: [{ k: "Verified", v: "No \u26A0\uFE0F" }, { k: "Audit", v: "None" }, { k: "Mint Authority", v: "Active \u26A0\uFE0F" }, { k: "Freeze Authority", v: "Active \u26A0\uFE0F" }, { k: "Proxy/Upgrade", v: "Unknown" }] },
      tokenomics: { score: 6, label: "Tokenomics", details: [{ k: "Circulating Float", v: "2% \u26A0\uFE0F" }, { k: "FDV / MC Ratio", v: "50x \u26A0\uFE0F" }, { k: "Top 10 Holders", v: "96% \u26A0\uFE0F" }, { k: "Vesting Lock", v: "None" }, { k: "Team Allocation", v: "Unknown" }] },
      liquidity: { score: 5, label: "Liquidity", details: [{ k: "LP Depth", v: "$340" }, { k: "LP Locked", v: "No \u26A0\uFE0F" }, { k: "Slippage @ $1K", v: "89% \u26A0\uFE0F" }, { k: "Buy/Sell Ratio", v: "14.2" }, { k: "DEX", v: "Pump.fun" }] },
      team: { score: 19, label: "Team & Community", details: [{ k: "Twitter Followers", v: "41" }, { k: "GitHub Commits", v: "0" }, { k: "Deployer History", v: "84 prior tokens (0 active) \u26A0\uFE0F" }, { k: "KYC / Doxxed", v: "No" }, { k: "Community Age", v: "< 1 day" }] },
      behavior: { score: 14, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "12" }, { k: "Holder Growth", v: "N/A" }, { k: "Whale Concentration", v: "98% \u26A0\uFE0F" }, { k: "Wash Trading Signal", v: "Critical \u26A0\uFE0F" }, { k: "Organic Transfers", v: "3%" }] }
    },
    flags: ["Unverified contract with active mint + freeze authority", "96% held by top 10 wallets", "Liquidity under $500 and unlocked", "Deployer wallet created 84 dead tokens", "Wash trading detected"]
  },
  {
    address: "2vQx...nH5t",
    name: "Aether Finance",
    ticker: "AETH",
    chain: "Ethereum",
    age: "1d ago",
    score: 91,
    dimensions: {
      contract: { score: 95, label: "Smart Contract", details: [{ k: "Verified", v: "Yes" }, { k: "Audit", v: "Trail of Bits + CertiK" }, { k: "Mint Authority", v: "Revoked" }, { k: "Freeze Authority", v: "None" }, { k: "Proxy/Upgrade", v: "No" }] },
      tokenomics: { score: 88, label: "Tokenomics", details: [{ k: "Circulating Float", v: "55%" }, { k: "FDV / MC Ratio", v: "1.8x" }, { k: "Top 10 Holders", v: "22%" }, { k: "Vesting Lock", v: "18 months" }, { k: "Team Allocation", v: "12%" }] },
      liquidity: { score: 93, label: "Liquidity", details: [{ k: "LP Depth", v: "$1.4M" }, { k: "LP Locked", v: "Yes (12 mo)" }, { k: "Slippage @ $1K", v: "0.2%" }, { k: "Buy/Sell Ratio", v: "1.1" }, { k: "DEX", v: "Uniswap V3" }] },
      team: { score: 89, label: "Team & Community", details: [{ k: "Twitter Followers", v: "48.2K" }, { k: "GitHub Commits", v: "2,341" }, { k: "Deployer History", v: "1 prior token (active, $12M MC)" }, { k: "KYC / Doxxed", v: "Full team doxxed" }, { k: "Community Age", v: "8 months" }] },
      behavior: { score: 90, label: "On-Chain Behavior", details: [{ k: "Unique Holders", v: "14,892" }, { k: "Holder Growth", v: "+6%/day" }, { k: "Whale Concentration", v: "8%" }, { k: "Wash Trading Signal", v: "None" }, { k: "Organic Transfers", v: "96%" }] }
    },
    flags: []
  }
];

// ===== HELPERS =====
function getScoreColor(score) {
  if (score >= 80) return "#10B981";
  if (score >= 60) return "#F59E0B";
  if (score >= 40) return "#F97316";
  return "#EF4444";
}
function getScoreLabel(score) {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Moderate";
  if (score >= 40) return "Caution";
  return "High Risk";
}
function getScoreBg(score) {
  if (score >= 80) return "rgba(16,185,129,0.08)";
  if (score >= 60) return "rgba(245,158,11,0.08)";
  if (score >= 40) return "rgba(249,115,22,0.08)";
  return "rgba(239,68,68,0.08)";
}
function getChainColor(chain) {
  if (chain === "Solana") return "#9945FF";
  if (chain === "Ethereum") return "#627EEA";
  return "#0052FF";
}

// ===== ANIMATED SCORE RING =====
function ScoreRing({ score, size = 180 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const color = getScoreColor(score);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    setAnimatedScore(0);
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        if (current >= score) { setAnimatedScore(score); clearInterval(interval); }
        else setAnimatedScore(current);
      }, 12);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)", transform: "rotate(-90deg)", transformOrigin: "center" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: size * 0.3, fontWeight: 800, color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1 }}>{animatedScore}</span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4, letterSpacing: "0.05em" }}>{getScoreLabel(score)}</span>
      </div>
    </div>
  );
}

// ===== DIMENSION BAR =====
function DimensionBar({ dim, onClick }) {
  const [width, setWidth] = useState(0);
  const color = getScoreColor(dim.score);
  useEffect(() => { const t = setTimeout(() => setWidth(dim.score), 200); return () => clearTimeout(t); }, [dim.score]);
  const icons = { "Smart Contract": "\uD83D\uDD12", "Tokenomics": "\uD83D\uDCCA", "Liquidity": "\uD83D\uDCA7", "Team & Community": "\uD83D\uDC65", "On-Chain Behavior": "\u26D3\uFE0F" };
  return (
    <div onClick={onClick} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "14px 16px", cursor: "pointer", transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = color + "40"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: 8 }}>
          <span>{icons[dim.label] || "\u2022"}</span>{dim.label}
        </span>
        <span style={{ fontSize: 18, fontWeight: 700, color, fontFamily: "'JetBrains Mono', monospace" }}>{dim.score}</span>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${width}%`, background: color, borderRadius: 3, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
    </div>
  );
}

// ===== DIMENSION DETAIL MODAL =====
function DimensionDetail({ dim, onClose }) {
  const color = getScoreColor(dim.score);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }} />
      <div onClick={e => e.stopPropagation()}
        style={{ position: "relative", background: "#12151A", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: 28, maxWidth: 440, width: "100%", animation: "slideUp 0.3s ease" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#fff" }}>{dim.label}</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color, fontFamily: "'JetBrains Mono', monospace" }}>{dim.score}</span>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "none", color: "rgba(255,255,255,0.5)", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>\u2715</button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {dim.details.map((d, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderRadius: 8 }}>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{d.k}</span>
              <span style={{ color: d.v.includes("\u26A0") ? "#EF4444" : "rgba(255,255,255,0.9)", fontSize: 14, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{d.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ===== SCORE CARD VIEW =====
function ScoreCard({ token, onBack }) {
  const [selectedDim, setSelectedDim] = useState(null);
  const color = getScoreColor(token.score);
  const dims = Object.values(token.dimensions);

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 14, padding: "8px 0", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 18 }}>\u2190</span> Back to feed
      </button>

      {/* Token Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <span style={{ background: getChainColor(token.chain) + "20", color: getChainColor(token.chain), padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: "0.03em" }}>{token.chain}</span>
        <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{token.address}</span>
      </div>
      <h1 style={{ margin: "0 0 4px", fontSize: 32, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
        {token.name} <span style={{ color: "rgba(255,255,255,0.3)", fontWeight: 400 }}>${token.ticker}</span>
      </h1>
      <p style={{ margin: "0 0 28px", color: "rgba(255,255,255,0.4)", fontSize: 14 }}>Launched {token.age}</p>

      {/* Score Ring */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
        <ScoreRing score={token.score} size={200} />
      </div>
      <p style={{ textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: 15, margin: "0 0 32px", maxWidth: 400, marginLeft: "auto", marginRight: "auto" }}>
        {token.score >= 80 ? "This token passes all major quality checks. Low structural risk." :
         token.score >= 60 ? "Some concerns identified. Investigate flagged dimensions before investing." :
         token.score >= 40 ? "Significant red flags detected. High probability of loss. Exercise extreme caution." :
         "Critical failures detected. This token exhibits characteristics consistent with >90% of failed launches."}
      </p>

      {/* Red Flags */}
      {token.flags.length > 0 && (
        <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 12, padding: "16px 20px", marginBottom: 28 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#EF4444", marginBottom: 10, letterSpacing: "0.05em", textTransform: "uppercase" }}>\u26A0 Red Flags ({token.flags.length})</div>
          {token.flags.map((f, i) => (
            <div key={i} style={{ color: "rgba(239,68,68,0.9)", fontSize: 14, padding: "4px 0", display: "flex", gap: 8 }}>
              <span style={{ opacity: 0.5 }}>\u2022</span>{f}
            </div>
          ))}
        </div>
      )}

      {/* Dimensions Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
        {dims.map((dim, i) => (
          <div key={i} style={i === dims.length - 1 && dims.length % 2 !== 0 ? { gridColumn: "1 / -1" } : {}}>
            <DimensionBar dim={dim} onClick={() => setSelectedDim(dim)} />
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, textAlign: "center", lineHeight: 1.5, maxWidth: 500, margin: "0 auto" }}>
        TokenGuard scores are informational only and do not constitute investment advice. Always conduct your own research before making investment decisions. Past scoring accuracy does not guarantee future results.
      </p>

      {selectedDim && <DimensionDetail dim={selectedDim} onClose={() => setSelectedDim(null)} />}
    </div>
  );
}

// ===== FEED ROW =====
function FeedRow({ token, onClick, index }) {
  const color = getScoreColor(token.score);
  return (
    <div onClick={onClick}
      style={{ display: "grid", gridTemplateColumns: "1fr 80px 70px 60px 36px", alignItems: "center", padding: "14px 16px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "all 0.15s", animation: `fadeIn 0.4s ease ${index * 0.05}s both` }}
      onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 700, color: "#fff", fontSize: 15 }}>{token.name}</span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>${token.ticker}</span>
          <span style={{ background: getChainColor(token.chain) + "18", color: getChainColor(token.chain), padding: "2px 7px", borderRadius: 10, fontSize: 10, fontWeight: 600 }}>{token.chain}</span>
        </div>
        {token.flags.length > 0 && (
          <div style={{ color: "#EF4444", fontSize: 11, marginTop: 3, opacity: 0.8 }}>\u26A0 {token.flags.length} flag{token.flags.length > 1 ? "s" : ""}</div>
        )}
      </div>
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textAlign: "right" }}>{token.age}</span>
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textAlign: "right", fontFamily: "'JetBrains Mono', monospace" }}>
        {Object.values(token.dimensions).find(d => d.label === "On-Chain Behavior")?.details.find(d => d.k === "Unique Holders")?.v || "—"}
      </span>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <span style={{ background: getScoreBg(token.score), color, fontWeight: 800, fontSize: 16, fontFamily: "'JetBrains Mono', monospace", padding: "4px 0", minWidth: 40, textAlign: "center", borderRadius: 8, border: `1px solid ${color}20` }}>
          {token.score}
        </span>
      </div>
      <span style={{ color: "rgba(255,255,255,0.2)", textAlign: "right", fontSize: 16 }}>\u203A</span>
    </div>
  );
}

// ===== MAIN APP =====
export default function TokenGuard() {
  const [view, setView] = useState("home");
  const [selectedToken, setSelectedToken] = useState(null);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [activeTab, setActiveTab] = useState("new");
  const inputRef = useRef(null);

  function handleSearch() {
    if (!search.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      const found = MOCK_TOKENS.find(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.ticker.toLowerCase().includes(search.toLowerCase()) ||
        t.address.toLowerCase().includes(search.toLowerCase())
      );
      setSearchResult(found || "not_found");
      setIsSearching(false);
      if (found) { setSelectedToken(found); setView("score"); }
    }, 1200);
  }

  function openToken(token) { setSelectedToken(token); setView("score"); }

  const sorted = activeTab === "new"
    ? [...MOCK_TOKENS].sort((a, b) => a.age.localeCompare(b.age))
    : [...MOCK_TOKENS].sort((a, b) => b.score - a.score);

  return (
    <div style={{ minHeight: "100vh", background: "#0A0C10", color: "#fff", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=JetBrains+Mono:wght@400;600;700;800&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>

      {/* Ambient glow */}
      <div style={{ position: "fixed", top: -200, left: "50%", transform: "translateX(-50%)", width: 800, height: 600, background: "radial-gradient(ellipse, rgba(46,134,193,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 20px" }}>

        {/* Header */}
        <header style={{ padding: "24px 0 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
            onClick={() => { setView("home"); setSearch(""); setSearchResult(null); }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #10B981, #2E86C1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800 }}>\u25C8</div>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>TokenGuard</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            <span style={{ background: "rgba(16,185,129,0.1)", color: "#10B981", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>\u25CF Live</span>
            <span style={{ color: "rgba(255,255,255,0.3)", padding: "4px 10px", fontSize: 11 }}>Prototype</span>
          </div>
        </header>

        {view === "home" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            {/* Hero */}
            <div style={{ padding: "48px 0 40px", textAlign: "center" }}>
              <h1 style={{ margin: "0 0 12px", fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Know before you<br /><span style={{ background: "linear-gradient(135deg, #10B981, #2E86C1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>invest</span>
              </h1>
              <p style={{ margin: "0 0 32px", color: "rgba(255,255,255,0.45)", fontSize: 15, maxWidth: 380, marginLeft: "auto", marginRight: "auto", lineHeight: 1.5 }}>
                Real-time quality scores for newly launched tokens. 97% of tokens fail — see which ones won't.
              </p>

              {/* Search */}
              <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
                <input ref={inputRef} value={search} onChange={e => { setSearch(e.target.value); setSearchResult(null); }}
                  onKeyDown={e => e.key === "Enter" && handleSearch()}
                  placeholder="Paste contract address or search token name..."
                  style={{ width: "100%", padding: "16px 120px 16px 20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "#fff", fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: "none", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = "rgba(46,134,193,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
                <button onClick={handleSearch}
                  style={{ position: "absolute", right: 6, top: 6, bottom: 6, padding: "0 20px", background: "linear-gradient(135deg, #10B981, #2E86C1)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  {isSearching ? "..." : "Score"}
                </button>
              </div>
              {searchResult === "not_found" && (
                <p style={{ color: "#EF4444", fontSize: 13, marginTop: 12 }}>Token not found. Try: SolGuard, MoonPepe, NexFi, DegenDog, Aether, or BaseSwap</p>
              )}

              {/* Stats */}
              <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 36 }}>
                {[["11.6M", "Tokens failed in 2025"], ["97%", "Meme coin failure rate"], ["$17B", "Lost to scams in 2025"]].map(([val, lab], i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#EF4444", fontFamily: "'JetBrains Mono', monospace" }}>{val}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 4, maxWidth: 100 }}>{lab}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feed Tabs */}
            <div style={{ display: "flex", gap: 4, marginBottom: 2, padding: "0 4px" }}>
              {[["new", "New Launches"], ["top", "Top Scored"]].map(([id, label]) => (
                <button key={id} onClick={() => setActiveTab(id)}
                  style={{ padding: "10px 16px", background: activeTab === id ? "rgba(255,255,255,0.06)" : "transparent", border: "none", borderRadius: "10px 10px 0 0", color: activeTab === id ? "#fff" : "rgba(255,255,255,0.4)", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}>
                  {label}
                </button>
              ))}
            </div>

            {/* Feed */}
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "0 12px 12px 12px", overflow: "hidden" }}>
              {/* Header row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 70px 60px 36px", padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>Token</span>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600, textAlign: "right" }}>Age</span>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600, textAlign: "right" }}>Holders</span>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600, textAlign: "right" }}>Score</span>
                <span />
              </div>
              {sorted.map((token, i) => (
                <FeedRow key={token.address} token={token} index={i} onClick={() => openToken(token)} />
              ))}
            </div>

            {/* How it works */}
            <div style={{ padding: "40px 0 20px" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.7)", marginBottom: 20, textAlign: "center", letterSpacing: "0.03em" }}>SCORING DIMENSIONS</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  ["\uD83D\uDD12", "Smart Contract", "25%", "Audit status, code verification, mint/freeze authority, exploit patterns"],
                  ["\uD83D\uDCCA", "Tokenomics", "25%", "Float %, FDV ratio, vesting locks, supply concentration"],
                  ["\uD83D\uDCA7", "Liquidity", "20%", "LP depth and lock status, slippage, buy/sell ratio"],
                  ["\uD83D\uDC65", "Team & Community", "15%", "Social presence, deployer history, KYC status, GitHub activity"],
                  ["\u26D3\uFE0F", "On-Chain Behavior", "15%", "Holder distribution, whale concentration, wash trading, organic transfers"]
                ].map(([icon, name, weight, desc], i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: 16, ...(i === 4 ? { gridColumn: "1 / -1" } : {}) }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{icon} {name}</span>
                      <span style={{ fontSize: 12, color: "rgba(46,134,193,0.8)", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{weight}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <footer style={{ padding: "20px 0 32px", borderTop: "1px solid rgba(255,255,255,0.04)", textAlign: "center" }}>
              <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, lineHeight: 1.5, maxWidth: 420, margin: "0 auto" }}>
                TokenGuard is a portfolio project prototype. Scores are generated from mock data for demonstration purposes. Not financial advice. Built by Steff, Duke MEng FinTech '26.
              </p>
            </footer>
          </div>
        )}

        {view === "score" && selectedToken && (
          <div style={{ padding: "20px 0 40px" }}>
            <ScoreCard token={selectedToken} onBack={() => { setView("home"); setSearch(""); setSearchResult(null); }} />
          </div>
        )}
      </div>
    </div>
  );
}
