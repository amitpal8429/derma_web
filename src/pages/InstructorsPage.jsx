import theme from "../styles/theme.js";
import { SectionHeader, Stars } from "../components/UI.jsx";
import { INSTRUCTORS, COURSES } from "../data/courses.jsx";
const T = theme;

export default function InstructorsPage({ navigate }) {
  return (
    <div style={{ paddingTop: "64px" }}>
      <div
        style={{
          padding: "5rem 2rem 3.5rem",
          textAlign: "center",
          background: "linear-gradient(180deg, rgba(79,142,247,0.07) 0%, transparent 100%)",
        }}
      >
        <h1 style={{ fontFamily: T.display, fontSize: "clamp(2.5rem, 5vw, 4rem)", color: T.text, marginBottom: "1rem" }}>
          Our Instructors
        </h1>
        <p style={{ color: T.textMuted, fontSize: "0.95rem", lineHeight: 1.75, fontFamily: T.body, maxWidth: "500px", margin: "0 auto" }}>
          World-class experts bringing clinical and research expertise directly to your screen.
        </p>
      </div>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 2rem 5rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {INSTRUCTORS.map((ins, i) => {
          const theirCourses = COURSES.filter((c) => ins.courseIds.includes(c.id));
          return (
            <div
              key={i}
              style={{
                background: T.bgCard,
                border: `1px solid ${T.border}`,
                borderRadius: "22px",
                overflow: "hidden",
                transition: "border-color 0.2s, transform 0.3s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.transform = "translateY(-6px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;      e.currentTarget.style.transform = "none"; }}
            >
              <div
                style={{
                  background: "linear-gradient(135deg, rgba(79,142,247,0.08) 0%, rgba(247,107,138,0.05) 100%)",
                  padding: "2.5rem 2rem 1.75rem",
                  textAlign: "center",
                  borderBottom: `1px solid ${T.border}`,
                }}
              >
                <div style={{ fontSize: "5rem", marginBottom: "1rem", lineHeight: 1 }}>{ins.img}</div>
                <div style={{ fontFamily: T.display, fontSize: "1.5rem", color: T.text, marginBottom: "0.3rem" }}>{ins.name}</div>
                <div style={{ color: T.accent, fontSize: "0.82rem", fontWeight: 700, fontFamily: T.body, marginBottom: "0.2rem" }}>{ins.specialty}</div>
                <div style={{ color: T.textMuted, fontSize: "0.78rem", fontFamily: T.body, marginBottom: "1rem" }}>{ins.role}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem" }}>
                  <Stars count={ins.rating} size="0.75rem" />
                  <span style={{ color: T.textMuted, fontSize: "0.75rem", fontFamily: T.body }}>{ins.rating} rating</span>
                </div>
              </div>
              <div
                style={{
                  padding: "1.25rem 2rem",
                  display: "flex",
                  justifyContent: "space-around",
                  borderBottom: `1px solid ${T.border}`,
                }}
              >
                {[["Courses", ins.courses], ["Students", ins.students], ["Rating", ins.rating + "★"]].map(([label, val]) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: T.display, fontSize: "1.4rem", color: T.text }}>{val}</div>
                    <div style={{ fontSize: "0.72rem", color: T.textMuted, fontFamily: T.body }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "1.25rem 2rem" }}>
                <p style={{ color: T.textMuted, fontSize: "0.83rem", lineHeight: 1.7, fontFamily: T.body, marginBottom: "1.25rem" }}>
                  {ins.bio}
                </p>
                <div style={{ fontSize: "0.72rem", color: T.accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: T.body, marginBottom: "0.5rem" }}>
                  Teaches
                </div>
                {theirCourses.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => navigate("course:" + c.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      padding: "0.5rem 0",
                      borderBottom: `1px solid ${T.border}`,
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ fontSize: "1.1rem" }}>{c.icon}</span>
                    <span style={{ fontFamily: T.body, fontSize: "0.83rem", color: T.text }}>{c.title}</span>
                    <span style={{ marginLeft: "auto", color: T.accent, fontSize: "0.75rem" }}>→</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}