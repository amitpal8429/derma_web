import { useState } from "react";
import theme from "../styles/theme.js";
import { COURSES } from "../data/courses.jsx";
const T = theme;
const TABS = ["overview", "notes", "resources"];

const RESOURCE_LIST = [
  { name: "Lecture Slides PDF",  icon: "📄", meta: "2.4 MB" },
  { name: "Reading List",        icon: "📚", meta: "12 items" },
  { name: "Research Papers",     icon: "🔬", meta: "4 papers" },
  { name: "Practice Quiz",       icon: "✍️", meta: "20 questions" },
];
export default function LessonViewer({ courseId, lessonId, navigate }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [notes, setNotes] = useState("");
  const [progress] = useState(35); 

  const course = COURSES.find((c) => c.id === Number(courseId));
  if (!course) return null;
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const currentIndex = allLessons.findIndex((l) => l.id === lessonId);
  const lesson = currentIndex !== -1 ? allLessons[currentIndex] : allLessons[0];
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return (
    <div
      style={{
        paddingTop: "64px",
        display: "grid",
        gridTemplateColumns: "1fr 300px",
        minHeight: "calc(100vh - 64px)",
        background: T.bg,
      }}
    >
      <div style={{ padding: "2rem", borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column" }}>
        <button
          onClick={() => navigate("course:" + courseId)}
          style={{ background: "none", border: "none", color: T.textMuted, cursor: "pointer", fontFamily: T.body, fontSize: "0.82rem", marginBottom: "1.5rem", paddingLeft: 0, textAlign: "left", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
        >
          ← {course.title}
        </button>
        <div
          style={{
            background: `linear-gradient(135deg, rgba(79,142,247,0.08) 0%, rgba(123,108,247,0.08) 100%)`,
            borderRadius: "20px",
            border: `1px solid ${T.border}`,
            aspectRatio: "16 / 9",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1.5rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(79,142,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

          <div style={{ fontSize: "5rem", marginBottom: "1rem", filter: "drop-shadow(0 4px 20px rgba(79,142,247,0.4))", animation: "floatY 3s ease-in-out infinite", position: "relative" }}>
            {lesson?.type === "quiz" ? "📝" : "▶"}
          </div>
          <div style={{ fontFamily: T.display, fontSize: "1.4rem", color: T.text, marginBottom: "0.35rem", position: "relative" }}>
            {lesson?.title}
          </div>
          <div style={{ color: T.textMuted, fontSize: "0.85rem", fontFamily: T.body, position: "relative" }}>
            {lesson?.duration} · {course.title}
          </div>
          <div style={{ position: "absolute", bottom: "1rem", left: "1rem", right: "1rem", background: "rgba(0,0,0,0.5)", borderRadius: "100px", height: "4px" }}>
            <div style={{ height: "100%", background: T.accent, borderRadius: "100px", width: "42%" }} />
          </div>
        </div>
        <div style={{ display: "flex", borderBottom: `1px solid ${T.border}`, marginBottom: "1.5rem" }}>
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === tab ? `2px solid ${T.accent}` : "2px solid transparent",
                color: activeTab === tab ? T.accent : T.textMuted,
                padding: "0.75rem 1.25rem",
                fontSize: "0.85rem",
                fontWeight: activeTab === tab ? 700 : 400,
                cursor: "pointer",
                fontFamily: T.body,
                textTransform: "capitalize",
                marginBottom: "-1px",
                transition: "color 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <div style={{ flex: 1, animation: "fadeIn 0.3s ease" }}>

          {activeTab === "overview" && (
            <div>
              <h2 style={{ fontFamily: T.display, fontSize: "1.5rem", color: T.text, marginBottom: "1rem" }}>
                {lesson?.title}
              </h2>
              <p style={{ color: T.textMuted, fontSize: "0.9rem", lineHeight: 1.8, fontFamily: T.body, marginBottom: "1.5rem" }}>
                In this lesson you'll explore the fundamental concepts behind {lesson?.title?.toLowerCase()}.
                We cover the biology, clinical significance, and practical applications that every dermatology
                student needs to understand. By the end, you'll have a solid grasp of how this knowledge
                applies to real patient care and product formulation.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
                {["Core concepts explained", "Real-world applications", "Clinical case studies", "Evidence-based guidelines"].map((item, i) => (
                  <div key={i} style={{ background: T.accentSoft, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "0.9rem", fontSize: "0.83rem", color: T.textMuted, fontFamily: T.body, display: "flex", gap: "0.5rem" }}>
                    <span style={{ color: T.green }}>✓</span>{item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notes" && (
            <div>
              <p style={{ color: T.textMuted, fontSize: "0.82rem", fontFamily: T.body, marginBottom: "0.75rem" }}>
                Your notes are saved locally in this session.
              </p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes as you watch the lesson…"
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${T.border}`,
                  borderRadius: "12px",
                  padding: "1rem",
                  color: T.text,
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  minHeight: "220px",
                  fontFamily: T.body,
                  resize: "vertical",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = T.accent}
                onBlur={e => e.target.style.borderColor = T.border}
              />
            </div>
          )}

          {activeTab === "resources" && (
            <div>
              <p style={{ color: T.textMuted, fontSize: "0.82rem", fontFamily: T.body, marginBottom: "1rem" }}>
                Download supplementary materials for this lesson.
              </p>
              {RESOURCE_LIST.map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "0.9rem 1rem",
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${T.border}`,
                    borderRadius: "12px",
                    marginBottom: "0.6rem",
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
                  onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
                >
                  <span style={{ fontSize: "1.4rem" }}>{r.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: T.body, fontWeight: 600, fontSize: "0.88rem", color: T.text }}>{r.name}</div>
                    <div style={{ fontSize: "0.72rem", color: T.textMuted, fontFamily: T.body }}>{r.meta}</div>
                  </div>
                  <span style={{ color: T.accent, fontSize: "0.8rem" }}>↓</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: "1rem", marginTop: "2.5rem", paddingTop: "1.5rem", borderTop: `1px solid ${T.border}` }}>
          {prevLesson && (
            <button
              onClick={() => navigate(`lesson:${courseId}:${prevLesson.id}`)}
              style={{ flex: 1, background: "rgba(255,255,255,0.04)", color: T.textMuted, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "0.85rem", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: T.body, textAlign: "left" }}
            >
              ← {prevLesson.title}
            </button>
          )}
          {nextLesson && (
            <button
              onClick={() => navigate(`lesson:${courseId}:${nextLesson.id}`)}
              style={{ flex: 1, background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`, color: "#fff", border: "none", borderRadius: "12px", padding: "0.85rem", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: T.body, textAlign: "right" }}
            >
              {nextLesson.title} →
            </button>
          )}
        </div>
      </div>
      <div
        style={{
          padding: "1.5rem",
          overflowY: "auto",
          maxHeight: "calc(100vh - 64px)",
          position: "sticky",
          top: "64px",
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "0.72rem", color: T.textMuted, fontFamily: T.body, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
            Course Progress
          </div>
          <div style={{ background: T.border, borderRadius: "100px", height: "6px", overflow: "hidden", marginBottom: "0.35rem" }}>
            <div style={{ height: "100%", background: `linear-gradient(90deg, ${T.green}, ${T.accent})`, width: `${progress}%`, borderRadius: "100px" }} />
          </div>
          <div style={{ fontSize: "0.75rem", color: T.textMuted, fontFamily: T.body }}>{progress}% complete</div>
        </div>
        {course.modules.map((mod, mi) => (
          <div key={mod.id} style={{ marginBottom: "1.25rem" }}>
            <div style={{ fontSize: "0.7rem", color: T.accent, fontFamily: T.body, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", padding: "0.4rem 0", marginBottom: "0.25rem" }}>
              M{mi + 1}: {mod.title}
            </div>
            {mod.lessons.map((l) => {
              const isActive = l.id === lesson?.id;
              return (
                <div
                  key={l.id}
                  onClick={() => navigate(`lesson:${courseId}:${l.id}`)}
                  style={{
                    display: "flex",
                    gap: "0.65rem",
                    padding: "0.6rem 0.75rem",
                    borderRadius: "10px",
                    cursor: "pointer",
                    background: isActive ? T.accentSoft : "transparent",
                    border: isActive ? `1px solid ${T.borderHover}` : "1px solid transparent",
                    marginBottom: "0.25rem",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: "0.9rem", flexShrink: 0 }}>
                    {l.type === "quiz" ? "📝" : "▶"}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: T.body,
                        fontSize: "0.8rem",
                        color: isActive ? T.accent : T.textMuted,
                        fontWeight: isActive ? 700 : 400,
                        lineHeight: 1.4,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {l.title}
                    </div>
                    <div style={{ fontSize: "0.67rem", color: T.textFaint, fontFamily: T.body }}>{l.duration}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}