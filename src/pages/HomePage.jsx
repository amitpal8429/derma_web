import { useState, useEffect } from "react";
import theme from "../styles/theme.js";
import { StatCard, SectionHeader, Stars, GradientButton, OutlineButton } from "../components/UI.jsx";
import CourseCard from "../components/CourseCard.jsx";
import { COURSES, INSTRUCTORS, TESTIMONIALS } from "../data/courses.jsx";
const T = theme;
const STATS = [
  { value: "42,000+", label: "Students enrolled" },
  { value: "97%",     label: "Completion rate"   },
  { value: "4.9★",    label: "Average rating"    },
  { value: "12",      label: "Expert courses"    },
];

export default function HomePage({ navigate, onAuthOpen, user }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ paddingTop: "64px" }}>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 55% at 50% -10%, rgba(79,142,247,0.18) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: "500px", height: "500px", top: "5%", left: "-15%", borderRadius: "50%", background: "radial-gradient(circle, rgba(79,142,247,0.06) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: "400px", height: "400px", bottom: "5%", right: "-10%", borderRadius: "50%", background: "radial-gradient(circle, rgba(247,107,138,0.06) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(100,160,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(100,160,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }} />

        <div
          style={{
            position: "relative", zIndex: 1,
            textAlign: "center",
            maxWidth: "800px",
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(30px)",
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: T.accentSoft,
              border: `1px solid ${T.borderHover}`,
              borderRadius: "100px",
              padding: "0.4rem 1.1rem 0.4rem 0.6rem",
              marginBottom: "2rem",
            }}
          >
            <span style={{ background: T.accent, borderRadius: "100px", padding: "0.15rem 0.6rem", fontSize: "0.65rem", fontWeight: 800, color: "#fff", letterSpacing: "0.1em" }}>NEW</span>
            <span style={{ color: T.accent, fontSize: "0.8rem", fontWeight: 600, fontFamily: T.body }}>Anti-Aging Science course now live</span>
          </div>
          <h1
            style={{
              fontFamily: T.display,
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              color: T.text,
              lineHeight: 1.08,
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            Learn Dermatology<br />
            <span
              style={{
                background: `linear-gradient(135deg, ${T.accent} 0%, ${T.purple} 50%, ${T.pink} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Like a Scientist
            </span>
          </h1>

          <p style={{ fontFamily: T.body, fontSize: "1.1rem", color: T.textMuted, lineHeight: 1.8, maxWidth: "560px", margin: "0 auto 2.5rem" }}>
            Science-backed courses taught by board-certified dermatologists. Understand your skin at a cellular level and make better decisions every day.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "4rem" }}>
            <GradientButton size="lg" onClick={() => user ? navigate("courses") : onAuthOpen("signup")}>
              {user ? "Browse Courses →" : "Start Learning Free →"}
            </GradientButton>
            <OutlineButton onClick={() => navigate("courses")}>View Curriculum</OutlineButton>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }}>
            {STATS.map((s) => <StatCard key={s.label} value={s.value} label={s.label} />)}
          </div>
        </div>
      </section>
      <section style={{ padding: "5rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem" }}>
          <SectionHeader eyebrow="Featured Courses" title="Start Your Journey" />
          <button
            onClick={() => navigate("courses")}
            style={{ background: "none", color: T.accent, border: `1px solid ${T.borderHover}`, borderRadius: "10px", padding: "0.6rem 1.4rem", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", fontFamily: T.body, marginBottom: "2.5rem" }}
          >
            View All →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.25rem" }}>
          {COURSES.map((c) => <CourseCard key={c.id} course={c} navigate={navigate} />)}
        </div>
      </section>
      <section style={{ background: T.bgCard, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, padding: "4rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <SectionHeader eyebrow="Our Faculty" title="Learn From The Best" subtitle="Board-certified dermatologists and research scientists" centered />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {INSTRUCTORS.map((ins, i) => (
              <div key={i}
                style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "2rem", textAlign: "center", transition: "border-color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
              >
                <div style={{ fontSize: "3.5rem", marginBottom: "0.75rem" }}>{ins.img}</div>
                <div style={{ fontFamily: T.display, fontSize: "1.2rem", color: T.text, marginBottom: "0.2rem" }}>{ins.name}</div>
                <div style={{ color: T.accent, fontSize: "0.8rem", fontWeight: 600, fontFamily: T.body, marginBottom: "0.15rem" }}>{ins.specialty}</div>
                <div style={{ color: T.textMuted, fontSize: "0.78rem", fontFamily: T.body, marginBottom: "1.25rem" }}>{ins.role}</div>
                <div style={{ display: "flex", justifyContent: "center", gap: "2rem" }}>
                  <div>
                    <div style={{ fontFamily: T.display, fontSize: "1.1rem", color: T.text }}>{ins.students}</div>
                    <div style={{ fontSize: "0.7rem", color: T.textMuted, fontFamily: T.body }}>students</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: T.display, fontSize: "1.1rem", color: T.text }}>{ins.courses}</div>
                    <div style={{ fontSize: "0.7rem", color: T.textMuted, fontFamily: T.body }}>courses</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "5rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <SectionHeader eyebrow="Student Reviews" title="What Students Say" centered />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "1.75rem" }}>
              <Stars count={t.stars} />
              <p style={{ color: T.text, fontSize: "0.9rem", lineHeight: 1.7, margin: "0.85rem 0 1.25rem", fontFamily: T.body, fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: T.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>{t.avatar}</div>
                <div>
                  <div style={{ fontFamily: T.body, fontWeight: 700, fontSize: "0.88rem", color: T.text }}>{t.name}</div>
                  <div style={{ fontSize: "0.72rem", color: T.accent, fontFamily: T.body }}>{t.course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ padding: "5rem 2rem 6rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(79,142,247,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: T.display, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: T.text, marginBottom: "1rem" }}>
            Ready to understand your skin?
          </h2>
          <p style={{ color: T.textMuted, fontSize: "1rem", lineHeight: 1.75, maxWidth: "460px", margin: "0 auto 2.5rem", fontFamily: T.body }}>
            Join 42,000+ students learning evidence-based skincare science from expert dermatologists.
          </p>
          <GradientButton size="lg" onClick={() => user ? navigate("courses") : onAuthOpen("signup")}>
            {user ? "Continue Learning →" : "Enroll for Free →"}
          </GradientButton>
        </div>
      </section>
    </div>
  );
}