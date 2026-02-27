import { useState } from "react";
import theme from "../styles/theme.js";
import { Badge, LevelBadge, Stars, GradientButton } from "../components/UI.jsx";
import { COURSES } from "../data/courses.jsx";
const T = theme;

export default function CourseDetail({ courseId, navigate, onAuthOpen, user }) {
  const course = COURSES.find((c) => c.id === Number(courseId));
  const [openModule, setOpenModule] = useState(0);

  if (!course) {
    return (
      <div style={{ paddingTop: "100px", textAlign: "center", color: T.textMuted }}>
        Course not found.{" "}
        <button onClick={() => navigate("courses")} style={{ color: T.accent, background: "none", border: "none", cursor: "pointer" }}>
          Browse courses
        </button>
      </div>
    );
  }

  const c = course;
  const firstLesson = c.modules[0]?.lessons[0];

  const handleEnroll = () => {
    if (user) {
      navigate(`lesson:${c.id}:${firstLesson?.id}`);
    } else {
      onAuthOpen("signup");
    }
  };

  const handleLessonClick = (lesson) => {
    if (user) {
      navigate(`lesson:${c.id}:${lesson.id}`);
    } else {
      onAuthOpen(lesson.free ? "login" : "signup");
    }
  };

  return (
    <div style={{ paddingTop: "64px" }}>

  
      <div
        style={{
          background: `linear-gradient(135deg, ${c.colorSoft} 0%, rgba(10,15,30,0) 60%)`,
          borderBottom: `1px solid ${T.border}`,
          padding: "3.5rem 2rem 2.5rem",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "center" }}>
          <div>
         
            <button
              onClick={() => navigate("courses")}
              style={{ background: "none", border: "none", color: T.textMuted, cursor: "pointer", fontSize: "0.82rem", fontFamily: T.body, marginBottom: "1.5rem", paddingLeft: 0, display: "block" }}
            >
              ← Back to Courses
            </button>

            <div style={{ display: "flex", gap: "0.6rem", marginBottom: "1rem" }}>
              <LevelBadge level={c.level} />
              <Badge text={c.badge} color={c.color} soft={c.colorSoft} />
            </div>

            <h1 style={{ fontFamily: T.display, fontSize: "clamp(2rem, 4vw, 3rem)", color: T.text, marginBottom: "0.75rem" }}>
              {c.title}
            </h1>
            <p style={{ color: T.textMuted, fontSize: "1rem", lineHeight: 1.75, fontFamily: T.body, maxWidth: "560px", marginBottom: "1.5rem" }}>
              {c.description}
            </p>

           
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Stars count={5} />
                <span style={{ color: T.text, fontWeight: 700, fontSize: "0.9rem" }}>{c.rating}</span>
                <span style={{ color: T.textMuted, fontSize: "0.8rem" }}>({c.students.toLocaleString()} students)</span>
              </div>
              <span style={{ color: T.textMuted, fontSize: "0.82rem", fontFamily: T.body }}>⏱ {c.duration}</span>
              <span style={{ color: T.textMuted, fontSize: "0.82rem", fontFamily: T.body }}>📚 {c.lessons} lessons</span>
            </div>
          </div>

          <div style={{ fontSize: "5rem", filter: "drop-shadow(0 8px 30px rgba(79,142,247,0.3))", lineHeight: 1 }}>
            {c.icon}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2.5rem 2rem", display: "grid", gridTemplateColumns: "1fr 300px", gap: "2.5rem", alignItems: "start" }}>

        <div>
         
          <h2 style={{ fontFamily: T.display, fontSize: "1.6rem", color: T.text, marginBottom: "1rem" }}>What You'll Learn</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "2.5rem" }}>
            {c.topics.map((topic, i) => (
              <div key={i} style={{ display: "flex", gap: "0.6rem", fontSize: "0.85rem", color: T.textMuted, fontFamily: T.body, alignItems: "flex-start" }}>
                <span style={{ color: T.green, flexShrink: 0 }}>✓</span>
                {topic}
              </div>
            ))}
          </div>
          <h2 style={{ fontFamily: T.display, fontSize: "1.6rem", color: T.text, marginBottom: "1rem" }}>Course Curriculum</h2>
          {c.modules.map((mod, mi) => (
            <div
              key={mod.id}
              style={{ border: `1px solid ${T.border}`, borderRadius: "14px", marginBottom: "0.85rem", overflow: "hidden" }}
            >
              <button
                onClick={() => setOpenModule(openModule === mi ? -1 : mi)}
                style={{
                  width: "100%",
                  background: openModule === mi ? T.accentSoft : "rgba(255,255,255,0.03)",
                  border: "none",
                  padding: "1rem 1.25rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  color: T.text,
                  fontFamily: T.body,
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  textAlign: "left",
                }}
              >
                <span>Module {mi + 1}: {mod.title}</span>
                <span
                  style={{
                    color: T.textMuted,
                    transition: "transform 0.25s",
                    display: "inline-block",
                    transform: openModule === mi ? "rotate(180deg)" : "none",
                  }}
                >
                  ▾
                </span>
              </button>
              {openModule === mi && (
                <div style={{ borderTop: `1px solid ${T.border}` }}>
                  {mod.lessons.map((lesson, li) => (
                    <div
                      key={lesson.id}
                      onClick={() => handleLessonClick(lesson)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.85rem 1.25rem",
                        borderBottom: li < mod.lessons.length - 1 ? `1px solid ${T.border}` : "none",
                        cursor: "pointer",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                      onMouseLeave={e => e.currentTarget.style.background = "none"}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                        <span style={{ fontSize: "1.1rem" }}>
                          {lesson.type === "quiz" ? "📝" : "▶"}
                        </span>
                        <div>
                          <div style={{ fontFamily: T.body, fontSize: "0.88rem", color: lesson.free ? T.text : T.textMuted }}>
                            {lesson.title}
                          </div>
                          <div style={{ fontSize: "0.72rem", color: T.textFaint, fontFamily: T.body }}>
                            {lesson.type} · {lesson.duration}
                          </div>
                        </div>
                      </div>
                      {lesson.free ? (
                        <span style={{ background: T.greenSoft, color: T.green, fontSize: "0.65rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "100px" }}>
                          FREE
                        </span>
                      ) : (
                        <span style={{ color: T.textFaint, fontSize: "0.8rem" }}>🔒</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ position: "sticky", top: "80px" }}>
          <div
            style={{
              background: T.bgCard,
              border: `1px solid ${T.borderHover}`,
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: `0 20px 60px rgba(0,0,0,0.4)`,
            }}
          >
            <div
              style={{
                background: `linear-gradient(135deg, ${c.colorSoft}, rgba(255,255,255,0.02))`,
                padding: "1.5rem",
                textAlign: "center",
                borderBottom: `1px solid ${T.border}`,
              }}
            >
              <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem", lineHeight: 1 }}>{c.icon}</div>
              <div style={{ fontFamily: T.display, fontSize: "2rem", color: T.text }}>Free</div>
              <div style={{ color: T.textMuted, fontSize: "0.78rem", fontFamily: T.body }}>Full course access</div>
            </div>
            <div style={{ padding: "1.5rem" }}>
              <GradientButton fullWidth onClick={handleEnroll}>
                {user ? "Continue Learning →" : "Enroll Now — Free →"}
              </GradientButton>

              {!user && (
                <button
                  onClick={() => onAuthOpen("login")}
                  style={{ width: "100%", background: "rgba(255,255,255,0.04)", color: T.textMuted, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "0.75rem", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", fontFamily: T.body, marginTop: "0.75rem" }}
                >
                  Already enrolled? Sign in
                </button>
              )}
              <div style={{ marginTop: "1.25rem" }}>
                {[
                  `📚 ${c.lessons} lessons`,
                  `⏱ ${c.duration} total`,
                  "♾️ Lifetime access",
                  "📱 Mobile friendly",
                  "🏆 Certificate included",
                ].map((item, i, arr) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.82rem",
                      color: T.textMuted,
                      fontFamily: T.body,
                      padding: "0.4rem 0",
                      borderBottom: i < arr.length - 1 ? `1px solid ${T.border}` : "none",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}