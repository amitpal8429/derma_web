import theme from "../styles/theme.js";
import { GradientButton } from "../components/UI.jsx";
import { COURSES } from "../data/courses.jsx";
const T = theme;
const ENROLLED_IDS  = [1, 3];
const MOCK_PROGRESS = { 1: 35, 3: 72 };

export default function Dashboard({ user, navigate }) {
  const enrolled = COURSES.filter((c) => ENROLLED_IDS.includes(c.id));

  const dashStats = [
    { value: enrolled.length, label: "Courses Enrolled", color: T.accent, soft: T.accentSoft },
    { value: 1,               label: "Completed",        color: T.green,  soft: T.greenSoft  },
    { value: "4.2h",          label: "Time Learned",     color: T.gold,   soft: T.goldSoft   },
  ];

  return (
    <div style={{ paddingTop: "64px", maxWidth: "960px", margin: "0 auto", padding: "80px 2rem 5rem" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ color: T.accent, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: T.body, marginBottom: "0.5rem" }}>
          👋 Welcome back
        </div>
        <h1 style={{ fontFamily: T.display, fontSize: "2.8rem", color: T.text }}>
          Hello, {user?.name}!
        </h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", marginBottom: "3rem" }}>
        {dashStats.map(({ value, label, color, soft }) => (
          <div
            key={label}
            style={{ background: soft, border: `1px solid ${color}33`, borderRadius: "16px", padding: "1.5rem", textAlign: "center" }}
          >
            <div style={{ fontFamily: T.display, fontSize: "2.2rem", color, marginBottom: "0.25rem" }}>
              {value}
            </div>
            <div style={{ fontSize: "0.78rem", color: T.textMuted, fontFamily: T.body }}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <h2 style={{ fontFamily: T.display, fontSize: "1.6rem", color: T.text }}>My Courses</h2>
        <button
          onClick={() => navigate("courses")}
          style={{ background: "none", color: T.accent, border: `1px solid ${T.borderHover}`, borderRadius: "8px", padding: "0.45rem 1rem", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: T.body }}
        >
          Browse more →
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "3rem" }}>
        {enrolled.map((c) => {
          const pct = MOCK_PROGRESS[c.id] || 0;
          const firstLesson = c.modules[0]?.lessons[0];
          return (
            <div
              key={c.id}
              style={{
                background: T.bgCard,
                border: `1px solid ${T.border}`,
                borderRadius: "18px",
                padding: "1.5rem",
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                gap: "1.25rem",
                alignItems: "center",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
              onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
            >
              <div style={{ fontSize: "2.8rem", lineHeight: 1 }}>{c.icon}</div>

              <div>
                <div style={{ fontFamily: T.display, fontSize: "1.1rem", color: T.text, marginBottom: "0.5rem" }}>
                  {c.title}
                </div>
                <div style={{ background: T.border, borderRadius: "100px", height: "5px", overflow: "hidden", maxWidth: "300px", marginBottom: "0.3rem" }}>
                  <div
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${T.green}, ${T.accent})`,
                      width: `${pct}%`,
                      borderRadius: "100px",
                    }}
                  />
                </div>
                <div style={{ fontSize: "0.75rem", color: T.textMuted, fontFamily: T.body }}>
                  {pct}% complete · {c.lessons} lessons
                </div>
              </div>

              <GradientButton
                size="sm"
                onClick={() => navigate(`lesson:${c.id}:${firstLesson?.id}`)}
              >
                {pct > 0 ? "Continue →" : "Start →"}
              </GradientButton>
            </div>
          );
        })}
      </div>
      <h2 style={{ fontFamily: T.display, fontSize: "1.6rem", color: T.text, marginBottom: "1.25rem" }}>
        Recommended for You
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
        {COURSES.filter((c) => !ENROLLED_IDS.includes(c.id)).map((c) => (
          <div
            key={c.id}
            onClick={() => navigate("course:" + c.id)}
            style={{
              background: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: "16px",
              padding: "1.25rem",
              cursor: "pointer",
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              transition: "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.background = T.bgCardHover; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.bgCard; }}
          >
            <div style={{ fontSize: "2.2rem", lineHeight: 1, flexShrink: 0 }}>{c.icon}</div>
            <div>
              <div style={{ fontFamily: T.display, fontSize: "1rem", color: T.text, marginBottom: "0.2rem" }}>{c.title}</div>
              <div style={{ fontSize: "0.75rem", color: T.textMuted, fontFamily: T.body }}>{c.level} · {c.duration}</div>
            </div>
            <span style={{ marginLeft: "auto", color: T.accent, fontSize: "0.8rem", flexShrink: 0 }}>→</span>
          </div>
        ))}
      </div>
    </div>
  );
}