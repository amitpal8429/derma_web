import theme from "../styles/theme.js";
const T = theme;

const FOOTER_LINKS = [
  {
    title: "Courses",
    links: [["All Courses", "courses"], ["Beginner", "courses"], ["Intermediate", "courses"], ["Advanced", "courses"]],
  },
  {
    title: "Company",
    links: [["Instructors", "instructors"], ["About", "home"], ["Blog", "home"], ["Careers", "home"]],
  },
  {
    title: "Legal",
    links: [["Privacy Policy", "home"], ["Terms of Use", "home"], ["Cookie Policy", "home"]],
  },
];

export default function Footer({ navigate }) {
  return (
    <footer
      style={{
        background: T.bgCard,
        borderTop: `1px solid ${T.border}`,
        padding: "3.5rem 2rem 2rem",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "3rem",
            paddingBottom: "2.5rem",
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
              <div
                style={{
                  width: "30px", height: "30px",
                  borderRadius: "8px",
                  background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.85rem",
                }}
              >
                ◎
              </div>
              <span style={{ fontFamily: T.display, fontSize: "1.15rem", color: T.text, fontWeight: 700 }}>
                DermaCare Courses
              </span>
            </div>
            <p style={{ fontSize: "0.82rem", color: T.textMuted, lineHeight: 1.7, maxWidth: "230px", fontFamily: T.body }}>
              Science-backed dermatology education for the modern learner.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
              {["𝕏", "in", "▶"].map((icon, i) => (
                <button
                  key={i}
                  style={{
                    width: "32px", height: "32px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${T.border}`,
                    color: T.textMuted,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.color = T.text; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;      e.currentTarget.style.color = T.textMuted; }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontSize: "0.7rem", fontWeight: 800,
                  textTransform: "uppercase", letterSpacing: "0.12em",
                  color: T.accent, marginBottom: "1rem", fontFamily: T.body,
                }}
              >
                {col.title}
              </div>
              {col.links.map(([label, page]) => (
                <button
                  key={label}
                  onClick={() => navigate(page)}
                  style={{
                    display: "block",
                    background: "none", border: "none",
                    color: T.textMuted,
                    fontSize: "0.85rem",
                    fontFamily: T.body,
                    padding: "0 0 0.5rem",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = T.text}
                  onMouseLeave={e => e.currentTarget.style.color = T.textMuted}
                >
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.75rem",
            color: T.textFaint,
            fontFamily: T.body,
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <span>© 2026 DermaCare. All rights reserved.</span>
          <span>Educational content only — not a substitute for medical advice.</span>
        </div>
      </div>
    </footer>
  );
}