import React from "react";

// ─── Inline styles (no external CSS file needed) ────────────────────────────
const styles = {
  body: {
    fontFamily: "'Sora', sans-serif",
    background: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    margin: 0,
  },
  phone: {
    width: 402,
    minHeight: 874,
    background: "#000",
    borderRadius: 36,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow:
      "0 40px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06)",
    paddingBottom: 40,
  },
  gameOver: {
    fontFamily: "'Press Start 2P', monospace",
    fontSize: 54,
    lineHeight: 1.15,
    color: "#fff",
    textAlign: "center",
    padding: "52px 24px 40px",
    letterSpacing: -1,
    textShadow: "0 0 40px rgba(79,110,247,0.35)",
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
  cardWinner: { background: "#4f6ef7" },
  cardLoser:  { background: "#5b6ea8" },
  checkBadge: {
    position: "absolute",
    top: -12,
    left: -10,
    width: 32,
    height: 32,
    background: "#22c55e",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2.5px solid #000",
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.25)",
    border: "2.5px solid rgba(255,255,255,0.25)",
    marginBottom: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    overflow: "hidden",
  },
  cardDesc: {
    fontSize: 11.5,
    fontWeight: 500,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    lineHeight: 1.55,
    marginBottom: 8,
  },
  handle: { fontWeight: 700, color: "#fff" },
  cardTime: {
    fontFamily: "'Press Start 2P', monospace",
    fontSize: 15,
    color: "#fff",
    marginTop: 4,
    letterSpacing: -0.5,
  },
  winBanner: {
    margin: "20px 20px 0",
    width: "calc(100% - 40px)",
    background: "rgba(55,70,160,0.55)",
    border: "1px solid rgba(79,110,247,0.4)",
    borderRadius: 999,
    padding: "16px 20px",
    textAlign: "center",
    fontFamily: "'Press Start 2P', monospace",
    fontSize: 13,
    color: "#fff",
    letterSpacing: "0.02em",
    lineHeight: 1.4,
  },
  creditNote: {
    marginTop: 12,
    fontSize: 12.5,
    fontWeight: 500,
    color: "rgba(255,255,255,0.55)",
    textAlign: "center",
  },
  creditAmount: { color: "#22c55e", fontWeight: 700 },
  ctaBtn: {
    margin: "22px 20px 0",
    width: "calc(100% - 40px)",
    padding: "18px",
    background: "linear-gradient(135deg, #5b7bff 0%, #3a56e4 100%)",
    color: "#fff",
    fontFamily: "'Sora', sans-serif",
    fontSize: 14,
    fontWeight: 600,
    border: "none",
    borderRadius: 999,
    cursor: "pointer",
    letterSpacing: "0.02em",
    textAlign: "center",
    boxShadow: "0 8px 28px rgba(79,110,247,0.38)",
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Green checkmark badge shown on the winner card */
function CheckBadge() {
  return (
    <div style={styles.checkBadge}>
      <svg
        width={15}
        height={15}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  );
}

/**
 * PlayerCard
 * @param {{ isWinner: boolean, handle: string|null, emoji: string, time: string }} props
 */
function PlayerCard({ isWinner, handle, emoji, time }) {
  const cardStyle = {
    ...styles.cardBase,
    ...(isWinner ? styles.cardWinner : styles.cardLoser),
  };

  return (
    <div style={cardStyle}>
      {isWinner && <CheckBadge />}
      <div style={styles.avatar}>{emoji}</div>
      <p style={styles.cardDesc}>
        {handle ? (
          <>
            <span style={styles.handle}>{handle}</span>
            <br />
            completed the
            <br />
            Puzzle in
          </>
        ) : (
          <>
            You completed
            <br />
            the Puzzle in
          </>
        )}
      </p>
      <span style={styles.cardTime}>{time}</span>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

/**
 * GameOverScreen
 *
 * Displays the post-game result when the opponent (@Paul) wins.
 *
 * Props (all optional – defaults match the Figma design):
 *   winnerHandle  {string}  – username of the winner        (default "@Paul")
 *   winnerTime    {string}  – winner's completion time      (default "3:10sec")
 *   loserTime     {string}  – local player's time           (default "5:42sec")
 *   prize         {string}  – prize amount string           (default "N900")
 *   onNewChallenge {fn}     – called when CTA is pressed
 */
export default function GameOverScreen({
  winnerHandle  = "@Paul",
  winnerTime    = "3:10sec",
  loserTime     = "5:42sec",
  prize         = "N900",
  onNewChallenge,
}) {
  // ── Handlers ──────────────────────────────────────────────────────────────

  /**
   * startNewChallenge
   * Navigates the user to the Create Challenge screen.
   * Wire this to your router: e.g. navigate('/create-challenge')
   */
  function startNewChallenge() {
    if (typeof onNewChallenge === "function") {
      onNewChallenge();
    }
    // Default fallback – replace with router.push('/create-challenge')
    console.log("Navigate → Create Challenge screen");
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Google Fonts – load once at app level in production */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Sora:wght@400;500;600;700&display=swap');
      `}</style>

      <div style={styles.body}>
        <div style={styles.phone}>

          {/* ── GAME OVER heading ── */}
          <h1 style={styles.gameOver}>
            GAME
            <br />
            OVER
          </h1>

          {/* ── Player cards ── */}
          <div style={styles.cardsRow}>
            {/* Winner */}
            <PlayerCard
              isWinner
              handle={winnerHandle}
              emoji="👨🏾"
              time={winnerTime}
            />
            {/* Loser (current user) */}
            <PlayerCard
              isWinner={false}
              handle={null}
              emoji="🧑"
              time={loserTime}
            />
          </div>

          {/* ── Winner banner ── */}
          <div style={styles.winBanner}>
            {winnerHandle} Wins! 😤
          </div>

          {/* ── Prize credit note ── */}
          <p style={styles.creditNote}>
            <span style={styles.creditAmount}>{prize}</span>{" "}
            credited into {winnerHandle}'s wallet
          </p>

          {/* ── CTA ── */}
          <button style={styles.ctaBtn} onClick={startNewChallenge}>
            Start a New Challenge
          </button>

        </div>
      </div>
    </>
  );
}
