import { useState } from "react";
import theme from "../styles/theme.js";
import { SectionHeader } from "../components/UI.jsx";
import CourseCard from "../components/CourseCard.jsx";
import { COURSES } from "../data/courses.jsx";
const T = theme;

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage({ navigate }) {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? COURSES
    : COURSES.filter((c) => c.level === filter);

  return (
    <div style={{ paddingTop: "64px" }}>
      <div
        style={{
          background: `linear-gradient(180deg, rgba(79,142,247,0.07) 0%, transparent 100%)`,
          padding: "5rem 2rem 3.5rem",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontFamily: T.display, fontSize: "clamp(2.5rem, 5vw, 4rem)", color: T.text, marginBottom: "1rem" }}>
          All Courses
        </h1>
        <p style={{ color: T.textMuted, fontSize: "0.95rem", lineHeight: 1.75, fontFamily: T.body, maxWidth: "520px", margin: "0 auto" }}>
          Explore our full dermatology curriculum — from cell biology fundamentals to advanced clinical science.
        </p>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 2rem 5rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => setFilter(l)}
              style={{
                background: filter === l ? T.accent : "rgba(255,255,255,0.04)",
                color: filter === l ? "#fff" : T.textMuted,
                border: `1px solid ${filter === l ? T.accent : T.border}`,
                borderRadius: "100px",
                padding: "0.5rem 1.2rem",
                fontSize: "0.82rem",
                fontWeight: filter === l ? 700 : 400,
                cursor: "pointer",
                fontFamily: T.body,
                transition: "all 0.2s",
              }}
            >
              {l}
            </button>
          ))}
          <span style={{ marginLeft: "auto", color: T.textMuted, fontSize: "0.82rem", fontFamily: T.body, alignSelf: "center" }}>
            {filtered.length} course{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.25rem" }}>
          {filtered.map((c) => <CourseCard key={c.id} course={c} navigate={navigate} />)}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem 0", color: T.textMuted, fontFamily: T.body }}>
            No courses found for this filter.
          </div>
        )}
      </div>
    </div>
  );
}