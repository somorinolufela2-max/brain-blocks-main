import { useState } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #111; font-family: 'Sora', sans-serif; }
  `}</style>
);

// ─── Design tokens ────────────────────────────────────────────────────────────
const token = {
  blue:       "#4f6ef7",
  blueDark:   "#3a56e4",
  blueTag:    "rgba(79,110,247,0.18)",
  blueBorder: "rgba(79,110,247,0.35)",
  card:       "#16161f",
  inputBg:    "#ffffff",
  border:     "rgba(255,255,255,0.08)",
  text:       "#ffffff",
  muted:      "rgba(255,255,255,0.45)",
  green:      "#22c55e",
  black:      "#000",
  bodyFont:   "'Sora', sans-serif",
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
  phone: {
    width: 402,
    minHeight: 874,
    background: token.black,
    borderRadius: 36,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 40px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06)",
  },

  // ── Top bar ──
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "30px 24px 20px",
  },
  tagBtn: {
    background: token.blueTag,
    border: `1px solid ${token.blueBorder}`,
    color: token.blue,
    fontFamily: token.bodyFont,
    fontSize: 14,
    fontWeight: 600,
    padding: "10px 22px",
    borderRadius: 999,
    letterSpacing: "0.01em",
    cursor: "default",
  },
  balanceBlock: { textAlign: "right" },
  balanceLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: token.muted,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: 3,
  },
  balanceRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    justifyContent: "flex-end",
  },
  balanceAmount: {
    fontSize: 16,
    fontWeight: 700,
    color: token.text,
    letterSpacing: "-0.01em",
  },

  // ── Divider ──
  divider: {
    height: 1,
    background: token.border,
    margin: "0 0 30px",
  },

  // ── Content ──
  content: {
    padding: "0 20px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    flex: 1,
  },

  // ── Dropdown ──
  dropdown: {
    background: "#1c1c28",
    border: `1px solid ${token.border}`,
    borderRadius: 999,
    padding: "15px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "default",
    position: "relative",
  },
  dropdownLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.6)",
    flex: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    paddingRight: 8,
  },
  dropdownSelected: {
    color: token.text,
    fontWeight: 600,
  },

  // ── Amount field ──
  amountField: {
    background: token.inputBg,
    borderRadius: 999,
    padding: "15px 22px",
    display: "flex",
    alignItems: "center",
  },
  amountInput: {
    border: "none",
    outline: "none",
    background: "transparent",
    fontFamily: token.bodyFont,
    fontSize: 14,
    fontWeight: 500,
    color: "#888",
    width: "100%",
  },

  // ── Proceed button ──
  proceedBtn: {
    width: "100%",
    padding: 17,
    background: `linear-gradient(135deg, #5b7bff 0%, ${token.blueDark} 100%)`,
    color: token.text,
    fontFamily: token.bodyFont,
    fontSize: 15,
    fontWeight: 600,
    border: "none",
    borderRadius: 999,
    cursor: "pointer",
    letterSpacing: "0.02em",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(79,110,247,0.35)",
  },

  // ── Dropdown menu ──
  dropdownMenu: {
    position: "absolute",
    top: "calc(100% + 8px)",
    left: 0,
    right: 0,
    background: "#1c1c28",
    border: `1px solid ${token.border}`,
    borderRadius: 16,
    overflow: "hidden",
    zIndex: 10,
    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
  },
  dropdownItem: {
    padding: "14px 20px",
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.75)",
    cursor: "pointer",
    fontFamily: token.bodyFont,
    borderBottom: `1px solid rgba(255,255,255,0.06)`,
  },
  dropdownItemLast: {
    padding: "14px 20px",
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.75)",
    cursor: "pointer",
    fontFamily: token.bodyFont,
  },
};

// ─── EyeIcon ──────────────────────────────────────────────────────────────────
function EyeIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24"
      fill="none" stroke="rgba(255,255,255,0.5)"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// ─── ChevronIcon ──────────────────────────────────────────────────────────────
function ChevronIcon({ open }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24"
      fill="none" stroke={token.blue}
      strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ─── FundingMethodDropdown ────────────────────────────────────────────────────
const FUNDING_METHODS = ["Bank Transfer", "Card Payment", "USSD", "Wallet Top-up"];

/**
 * FundingMethodDropdown
 * Displays the "Choose How you want to Fund your Wallet" selector.
 * @param {{ selected: string|null, onSelect: (method: string) => void }} props
 */
function FundingMethodDropdown({ selected, onSelect }) {
  const [open, setOpen] = useState(false);

  /**
   * handleSelect
   * Sets the chosen funding method and closes the dropdown.
   * In production this triggers any downstream state (e.g. show USSD code, card form).
   */
  function handleSelect(method) {
    onSelect(method);
    setOpen(false);
  }

  return (
    <div style={{ position: "relative" }}>
      <div style={S.dropdown} onClick={() => setOpen((v) => !v)}>
        <span style={{ ...S.dropdownLabel, ...(selected ? S.dropdownSelected : {}) }}>
          {selected || "Choose How you want to Fund your Wallet"}
        </span>
        <ChevronIcon open={open} />
      </div>

      {open && (
        <div style={S.dropdownMenu}>
          {FUNDING_METHODS.map((method, i) => (
            <div
              key={method}
              style={i === FUNDING_METHODS.length - 1 ? S.dropdownItemLast : S.dropdownItem}
              onClick={() => handleSelect(method)}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(79,110,247,0.12)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              {method}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── FundWallet ───────────────────────────────────────────────────────────────
/**
 * FundWallet
 *
 * Full fund-wallet screen component.
 *
 * Props:
 *   walletBalance   {string}  – formatted balance string         (default "N128,390.00")
 *   onProceed       {fn}      – called with { method, amount } when Proceed is tapped
 *   onToggleBalance {fn}      – called when the eye icon is tapped (show/hide balance)
 */
function FundWallet({
  walletBalance   = "N128,390.00",
  onProceed,
  onToggleBalance,
}) {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [amount, setAmount]                 = useState("");

  // ── Handlers ───────────────────────────────────────────────────────────────

  /**
   * handleMethodSelect
   * Stores the chosen funding method in local state.
   * Extend here to show method-specific instructions (e.g. USSD code, card form).
   */
  function handleMethodSelect(method) {
    setSelectedMethod(method);
  }

  /**
   * handleAmountChange
   * Keeps the entered amount in sync with local state.
   * Filters non-numeric characters for safety.
   */
  function handleAmountChange(e) {
    const raw = e.target.value.replace(/[^0-9.]/g, "");
    setAmount(raw);
  }

  /**
   * handleProceed
   * Validates inputs then calls the onProceed callback with { method, amount }.
   * Wire onProceed to your API call or navigation:
   *   e.g. navigate('/payment-confirmation', { state: { method, amount } })
   */
  function handleProceed() {
    if (!selectedMethod) {
      alert("Please select a funding method.");
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    if (typeof onProceed === "function") {
      onProceed({ method: selectedMethod, amount: parseFloat(amount) });
    } else {
      console.log("Proceed →", { method: selectedMethod, amount });
    }
  }

  /**
   * handleToggleBalance
   * Shows or hides the wallet balance.
   * Wire onToggleBalance to your visibility state in the parent.
   */
  function handleToggleBalance() {
    if (typeof onToggleBalance === "function") {
      onToggleBalance();
    } else {
      console.log("Toggle balance visibility");
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={S.phone}>

      {/* Top bar */}
      <div style={S.topBar}>
        <div style={S.tagBtn}>Fund Wallet</div>
        <div style={S.balanceBlock}>
          <div style={S.balanceLabel}>Wallet Balance</div>
          <div style={S.balanceRow}>
            <span style={S.balanceAmount}>{walletBalance}</span>
            <span style={{ cursor: "pointer" }} onClick={handleToggleBalance}>
              <EyeIcon />
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={S.divider} />

      {/* Main content */}
      <div style={S.content}>

        {/* Funding method dropdown */}
        <FundingMethodDropdown
          selected={selectedMethod}
          onSelect={handleMethodSelect}
        />

        {/* Amount input */}
        <div style={S.amountField}>
          <input
            type="text"
            placeholder="Add Amount"
            value={amount}
            onChange={handleAmountChange}
            style={S.amountInput}
          />
        </div>

        {/* Proceed CTA */}
        <button style={S.proceedBtn} onClick={handleProceed}>
          Proceed
        </button>

      </div>
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <FontLoader />
      <div style={S.page}>
        <FundWallet
          walletBalance="N128,390.00"
          onProceed={({ method, amount }) =>
            console.log(`Fund wallet: ₦${amount} via ${method}`)
          }
          onToggleBalance={() => console.log("Toggle balance visibility")}
        />
      </div>
    </>
  );
}
