import theme from "../styles/theme.js";
import { Badge, LevelBadge, Stars } from "./UI.jsx";
const T = theme;

export default function CourseCard({ course: c, navigate }) {
  return (
    <div
      onClick={() => navigate("course:" + c.id)}
      style={{
        background: T.bgCard,
        border: `1px solid ${T.border}`,
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, background 0.3s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.borderColor = T.borderHover;
        e.currentTarget.style.background = T.bgCardHover;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "none";
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.background = T.bgCard;
      }}
    >
              <div
        style={{
          background: `linear-gradient(135deg, ${c.colorSoft} 0%, rgba(255,255,255,0.02) 100%)`,
          padding: "1.75rem 1.5rem 1.25rem",
          borderBottom: `1px solid ${T.border}`,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: "1rem", right: "1rem" }}>
          <Badge text={c.badge} color={c.color} soft={c.colorSoft} />
        </div>
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem", lineHeight: 1 }}>{c.icon}</div>
        <h3 style={{ fontFamily: T.display, fontSize: "1.2rem", color: T.text, marginBottom: "0.25rem" }}>
          {c.title}
        </h3>
        <p style={{ color: T.textMuted, fontSize: "0.78rem", fontFamily: T.body, margin: 0 }}>
          {c.subtitle}
        </p>
      </div>
      <div style={{ padding: "1.25rem 1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <LevelBadge level={c.level} />
          <Badge
            text={`${c.lessons} lessons`}
            color={T.textMuted}
            soft="rgba(120,130,160,0.1)"
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
          <Stars count={Math.round(c.rating)} />
          <span style={{ color: T.text, fontSize: "0.82rem", fontWeight: 700 }}>{c.rating}</span>
          <span style={{ color: T.textMuted, fontSize: "0.75rem" }}>
            ({c.students.toLocaleString()} students)
          </span>
        </div>

       
        <div
          style={{
            marginTop: "auto",
            paddingTop: "1rem",
            borderTop: `1px solid ${T.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: T.textMuted, fontSize: "0.78rem", fontFamily: T.body }}>
            ⏱ {c.duration}
          </span>
          <span style={{ color: c.color, fontSize: "0.82rem", fontWeight: 700, fontFamily: T.body }}>
            View Course →
          </span>
        </div>
      </div>
    </div>
  );
}