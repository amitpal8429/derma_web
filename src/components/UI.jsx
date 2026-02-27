import theme from "../styles/theme.js";
const T = theme;

export function Badge({ text, color, soft }) {
  return (
    <span
      style={{
        background: soft,
        color: color,
        fontSize: "0.68rem",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        padding: "0.25rem 0.65rem",
        borderRadius: "100px",
        border: `1px solid ${color}44`,
        display: "inline-block",
      }}
    >
      {text}
    </span>
  );
}
export function LevelBadge({ level }) {
  const map = {
    Beginner:     [T.green, T.greenSoft],
    Intermediate: [T.gold,  T.goldSoft],
    Advanced:     [T.pink,  T.pinkSoft],
  };
  const [color, soft] = map[level] || [T.accent, T.accentSoft];
  return <Badge text={level} color={color} soft={soft} />;
}

export function Stars({ count = 5, size = "0.85rem" }) {
  return (
    <span style={{ color: T.gold, fontSize: size, letterSpacing: "1px" }}>
      {"★".repeat(Math.round(count))}
    </span>
  );
}

export function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", margin: "1.25rem 0" }}>
      <div style={{ flex: 1, height: "1px", background: T.border }} />
      {label && <span style={{ color: T.textFaint, fontSize: "0.75rem", fontFamily: T.body }}>{label}</span>}
      <div style={{ flex: 1, height: "1px", background: T.border }} />
    </div>
  );
}
export function SectionHeader({ eyebrow, title, subtitle, centered = false }) {
  return (
    <div style={{ textAlign: centered ? "center" : "left", marginBottom: "2.5rem" }}>
      {eyebrow && (
        <div style={{ color: T.accent, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: T.body, marginBottom: "0.5rem" }}>
          ✦ {eyebrow}
        </div>
      )}
      <h2 style={{ fontFamily: T.display, fontSize: "clamp(2rem, 4vw, 2.8rem)", color: T.text, marginBottom: subtitle ? "0.6rem" : 0 }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: T.textMuted, fontSize: "0.95rem", fontFamily: T.body, maxWidth: centered ? "520px" : "none", margin: centered ? "0 auto" : "0" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
export function StatCard({ value, label, color = T.text }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${T.border}`, borderRadius: T.radiusMd, padding: "1.25rem 0.75rem", textAlign: "center" }}>
      <div style={{ fontFamily: T.display, fontSize: "1.85rem", color, fontWeight: 700, marginBottom: "0.25rem" }}>
        {value}
      </div>
      <div style={{ fontSize: "0.75rem", color: T.textMuted, fontFamily: T.body }}>{label}</div>
    </div>
  );
}

export function GradientButton({ children, onClick, disabled = false, fullWidth = false, size = "md" }) {
  const sizeMap = {
    sm: { padding: "0.5rem 1.2rem", fontSize: "0.82rem" },
    md: { padding: "0.85rem 2rem",  fontSize: "0.95rem" },
    lg: { padding: "1.1rem 2.8rem", fontSize: "1.05rem" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...sizeMap[size],
        width: fullWidth ? "100%" : "auto",
        background: disabled
          ? "rgba(79,142,247,0.35)"
          : `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
        color: "#fff",
        border: "none",
        borderRadius: "12px",
        fontWeight: 700,
        fontFamily: T.body,
        letterSpacing: "0.03em",
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: disabled ? "none" : `0 8px 24px ${T.accentGlow}`,
        transition: "opacity 0.2s, transform 0.15s",
      }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.opacity = "0.9")}
      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}
export function OutlineButton({ children, onClick, fullWidth = false }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: fullWidth ? "100%" : "auto",
        background: "rgba(255,255,255,0.04)",
        color: T.textMuted,
        border: `1px solid ${T.border}`,
        borderRadius: "12px",
        padding: "0.85rem 2rem",
        fontSize: "0.95rem",
        fontWeight: 600,
        fontFamily: T.body,
        cursor: "pointer",
        transition: "border-color 0.2s, color 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.color = T.text; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;      e.currentTarget.style.color = T.textMuted; }}
    >
      {children}
    </button>
  );
}