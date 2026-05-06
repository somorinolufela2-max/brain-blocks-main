import { useState } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Sora:wght@400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #111; }
  `}</style>
);

// ─── Design tokens ────────────────────────────────────────────────────────────
const token = {
  blue:      "#4f6ef7",
  blueDark:  "#3a56e4",
  blueCard:  "#4f6ef7",
  blueGrey:  "#5b6ea8",
  green:     "#22c55e",
  black:     "#000",
  white:     "#fff",
  pixelFont: "'Press Start 2P', monospace",
  bodyFont:  "'Sora', sans-serif",
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  page: {
    fontFamily: token.bodyFont,
    background: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "20px 0",
  },
  inner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  phone: {
    width: 402,
    minHeight: 874,
    background: token.black,
    borderRadius: 36,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 40px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06)",
    paddingBottom: 44,
  },
  gameOver: {
    fontFamily: token.pixelFont,
    fontSize: 54,
    lineHeight: 1.15,
    color: token.white,
    textAlign: "center",
    padding: "52px 24px 40px",
    letterSpacing: -1,
    textShadow: "0 0 40px rgba(79,110,247,0.4)",
  },
  cardsRow: {
    display: "flex",
    gap: 12,
    padding: "0 20px",
    width: "100%",
  },
  cardBase: {
    flex: 1,
    borderRadius: 20,
    padding: "18px 14px 22px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    minWidth: 0,
  },
  checkBadge: {
    position: "absolute",
    top: -12,
    left: -10,
    width: 32,
    height: 32,
    background: token.green,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2.5px solid #000",
    zIndex: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.25)",
    border: "2.5px solid rgba(255,255,255,0.25)",
    marginBottom: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
  },
  cardDesc: {
    fontSize: 11.5,
    fontWeight: 500,
    color: "rgba(255,255,255,0.88)",
    textAlign: "center",
    lineHeight: 1.55,
    marginBottom: 8,
  },
  handle: { fontWeight: 700, color: token.white },
  cardTime: {
    fontFamily: token.pixelFont,
    fontSize: 15,
    color: token.white,
    marginTop: 4,
    letterSpacing: -0.5,
  },
  bannerBase: {
    margin: "20px 20px 0",
    width: "calc(100% - 40px)",
    borderRadius: 999,
    padding: "16px 20px",
    textAlign: "center",
    letterSpacing: "0.01em",
  },
  bannerWin: {
    background: "rgba(79,110,247,0.22)",
    border: "1px solid rgba(79,110,247,0.38)",
    fontSize: 16,
    fontWeight: 700,
    color: token.white,
  },
  bannerLose: {
    background: "rgba(55,70,160,0.55)",
    border: "1px solid rgba(79,110,247,0.40)",
    fontFamily: token.pixelFont,
    fontSize: 13,
    color: token.white,
    lineHeight: 1.4,
  },
  creditNote: {
    marginTop: 12,
    fontSize: 12.5,
    fontWeight: 500,
    color: "rgba(255,255,255,0.55)",
    textAlign: "center",
  },
  creditAmount: { color: token.green, fontWeight: 700 },
  ctaBtn: {
    margin: "22px 20px 0",
    width: "calc(100% - 40px)",
    padding: 18,
    background: `linear-gradient(135deg, #5b7bff 0%, ${token.blueDark} 100%)`,
    color: token.white,
    fontFamily: token.bodyFont,
    fontSize: 14,
    fontWeight: 600,
    border: "none",
    borderRadius: 999,
    cursor: "pointer",
    textAlign: "center",
    boxShadow: "0 8px 28px rgba(79,110,247,0.38)",
  },
  toggleRow: {
    display: "flex",
    gap: 10,
    marginBottom: 28,
  },
  toggleBtn: (active) => ({
    padding: "9px 22px",
    borderRadius: 999,
    border: "none",
    cursor: "pointer",
    fontFamily: token.bodyFont,
    fontSize: 13,
    fontWeight: 600,
    background: active ? token.blue : "rgba(255,255,255,0.1)",
    color: token.white,
    transition: "background 0.2s",
  }),
};

// ─── CheckBadge ───────────────────────────────────────────────────────────────
function CheckBadge() {
  return (
    <div style={S.checkBadge}>
      <svg width={15} height={15} viewBox="0 0 24 24"
        fill="none" stroke="#fff" strokeWidth={3.5}
        strokeLinecap="round" strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  );
}

// ─── PlayerCard ───────────────────────────────────────────────────────────────
/**
 * @param {{
 *   isWinner: boolean,
 *   handle?: string,   // opponent handle, e.g. "@Akinyemi" — omit for "You"
 *   emoji: string,
 *   time: string
 * }} props
 */
function PlayerCard({ isWinner, handle, emoji, time }) {
  return (
    <div style={{
      ...S.cardBase,
      background: isWinner ? token.blueCard : token.blueGrey,
    }}>
      {isWinner && <CheckBadge />}
      <div style={S.avatar}>{emoji}</div>
      <p style={S.cardDesc}>
        {handle
          ? <><span style={S.handle}>{handle}</span><br />completed the<br />Puzzle in</>
          : <>You completed<br />the Puzzle in</>
        }
      </p>
      <span style={S.cardTime}>{time}</span>
    </div>
  );
}

// ─── GameOverScreen ───────────────────────────────────────────────────────────
/**
 * GameOverScreen
 *
 * Single component that covers both post-game outcomes.
 *
 * Props:
 *   isWinner        {boolean} – true → "You Win", false → opponent wins
 *   myTime          {string}  – current user's completion time   (default "3:10sec")
 *   myEmoji         {string}  – avatar emoji for current user    (default "🧑")
 *   opponentHandle  {string}  – opponent's @username             (default "@Akinyemi")
 *   opponentTime    {string}  – opponent's completion time       (default "5:42sec")
 *   opponentEmoji   {string}  – avatar emoji for opponent        (default "👨🏾")
 *   prize           {string}  – prize amount string              (default "N900")
 *   onNewChallenge  {fn}      – callback when CTA is pressed
 */
function GameOverScreen({
  isWinner       = true,
  myTime         = "3:10sec",
  myEmoji        = "🧑",
  opponentHandle = "@Akinyemi",
  opponentTime   = "5:42sec",
  opponentEmoji  = "👨🏾",
  prize          = "N900",
  onNewChallenge,
}) {

  // ── Handlers ───────────────────────────────────────────────────────────────

  /**
   * startNewChallenge
   * Navigates the user to the Create Challenge screen.
   * Replace console.log with your router call, e.g.:
   *   navigate('/create-challenge')
   *   router.push('/create-challenge')
   */
  function startNewChallenge() {
    if (typeof onNewChallenge === "function") {
      onNewChallenge();
    } else {
      console.log("Navigate → Create Challenge screen");
    }
  }

  // ── Derived layout values ──────────────────────────────────────────────────
  // Winner always appears on the LEFT card with the green checkmark
  const leftCard = isWinner
    ? { isWinner: true,  handle: null,           emoji: myEmoji,       time: myTime }
    : { isWinner: true,  handle: opponentHandle, emoji: opponentEmoji, time: opponentTime };

  const rightCard = isWinner
    ? { isWinner: false, handle: opponentHandle, emoji: opponentEmoji, time: opponentTime }
    : { isWinner: false, handle: null,           emoji: myEmoji,       time: myTime };

  const bannerText = isWinner
    ? "🎉 You Win! 🎉"
    : `${opponentHandle} Wins! 😤`;

  const creditLine = isWinner
    ? <><span style={S.creditAmount}>{prize}</span> credited to your wallet</>
    : <><span style={S.creditAmount}>{prize}</span> credited into {opponentHandle}'s wallet</>;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={S.phone}>

      {/* GAME OVER heading */}
      <h1 style={S.gameOver}>GAME<br />OVER</h1>

      {/* Player comparison cards */}
      <div style={S.cardsRow}>
        <PlayerCard {...leftCard} />
        <PlayerCard {...rightCard} />
      </div>

      {/* Outcome banner */}
      <div style={{
        ...S.bannerBase,
        ...(isWinner ? S.bannerWin : S.bannerLose),
      }}>
        {bannerText}
      </div>

      {/* Prize credit note */}
      <p style={S.creditNote}>{creditLine}</p>

      {/* Start a New Challenge CTA */}
      <button style={S.ctaBtn} onClick={startNewChallenge}>
        Start a New Challenge
      </button>

    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
/**
 * Root App — demo wrapper that lets you preview both states.
 * In production, render <GameOverScreen> directly with the correct props.
 */
export default function App() {
  const [mode, setMode] = useState("win"); // "win" | "lose"

  return (
    <>
      <FontLoader />
      <div style={S.page}>
        <div style={S.inner}>

          {/* State toggle — remove in production */}
          <div style={S.toggleRow}>
            <button style={S.toggleBtn(mode === "win")}  onClick={() => setMode("win")}>
              You Win
            </button>
            <button style={S.toggleBtn(mode === "lose")} onClick={() => setMode("lose")}>
              @Paul Wins
            </button>
          </div>

          {/* You Win state */}
          {mode === "win" && (
            <GameOverScreen
              isWinner
              myTime="3:10sec"
              myEmoji="🧑"
              opponentHandle="@Akinyemi"
              opponentTime="5:42sec"
              opponentEmoji="👨🏾"
              prize="N900"
              onNewChallenge={() => console.log("Navigate → Create Challenge")}
            />
          )}

          {/* Opponent Wins state */}
          {mode === "lose" && (
            <GameOverScreen
              isWinner={false}
              myTime="5:42sec"
              myEmoji="🧑"
              opponentHandle="@Paul"
              opponentTime="3:10sec"
              opponentEmoji="👨🏾"
              prize="N900"
              onNewChallenge={() => console.log("Navigate → Create Challenge")}
            />
          )}

        </div>
      </div>
    </>
  );
}
