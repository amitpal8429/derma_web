import { useState, useRef } from "react";
import theme from "../styles/theme.js";
import { Divider } from "./UI.jsx";
const T = theme;
function FormField({ label, id, type = "text", placeholder, value, onChange, error }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "1.1rem" }}>
      <label
        style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: T.textMuted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.4rem", fontFamily: T.body }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.04)",
          border: `1.5px solid ${error ? T.pink : focused ? T.accent : "rgba(100,160,255,0.18)"}`,
          borderRadius: "10px",
          padding: "0.75rem 1rem",
          fontSize: "0.92rem",
          color: T.text,
          outline: "none",
          boxSizing: "border-box",
          transition: "border-color 0.2s",
          fontFamily: T.body,
        }}
      />
      {error && (
        <div style={{ color: T.pink, fontSize: "0.73rem", marginTop: "0.3rem" }}>⚠ {error}</div>
      )}
    </div>
  );
}
export default function AuthModal({ mode: initMode, onClose, onAuth }) {
  const [mode, setMode] = useState(initMode); 
  const [form, setForm]   = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone]     = useState(false);
  const overlayRef = useRef();
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleFieldChange = (id, value) => {
    setForm((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const validate = () => {
    const e = {};
    if (mode === "signup" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@"))              e.email = "Please enter a valid email";
    if (form.password.length < 6)               e.password = "Password must be at least 6 characters";
    if (mode === "signup" && form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setDone(true);
    await new Promise((r) => setTimeout(r, 850));
    onAuth({
      name:  form.name || form.email.split("@")[0],
      email: form.email,
    });
    onClose();
  };

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setDone(false);
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5,8,20,0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: T.bgCard,
          borderRadius: "24px",
          border: `1px solid ${T.border}`,
          width: "100%",
          maxWidth: "440px",
          overflow: "hidden",
          animation: "scaleIn 0.3s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: `0 40px 100px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(79,142,247,0.15) 0%, rgba(247,107,138,0.08) 100%)",
            borderBottom: `1px solid ${T.border}`,
            padding: "1.75rem 2rem 1.5rem",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: "absolute", top: "1rem", right: "1rem",
              background: "rgba(255,255,255,0.06)",
              border: "none",
              color: T.textMuted,
              width: "32px", height: "32px",
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
          >
            ✕
          </button>

          <div style={{ fontSize: "2rem", marginBottom: "0.5rem", lineHeight: 1 }}>◎</div>
          <h2 style={{ fontFamily: T.display, fontSize: "1.6rem", color: T.text, margin: "0 0 0.25rem" }}>
            {done ? "🎉 Welcome!" : mode === "login" ? "Welcome back" : "Join DermaCare"}
          </h2>
          <p style={{ color: T.textMuted, fontSize: "0.85rem", margin: 0, fontFamily: T.body }}>
            {done
              ? "Setting up your dashboard…"
              : mode === "login"
              ? "Sign in to continue learning"
              : "Start your skin science journey"}
          </p>
        </div>
        <div style={{ padding: "1.75rem 2rem 2rem" }}>
          {done ? (
            <div style={{ textAlign: "center", padding: "1rem 0" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1rem", animation: "floatY 1.5s ease-in-out infinite" }}>✅</div>
              <div style={{ color: T.green, fontWeight: 700, fontFamily: T.body }}>Authenticated successfully!</div>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "4px", marginBottom: "1.5rem" }}>
                {["login", "signup"].map((m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    style={{
                      flex: 1,
                      background: mode === m ? T.accent : "transparent",
                      color: mode === m ? "#fff" : T.textMuted,
                      border: "none",
                      borderRadius: "8px",
                      padding: "0.55rem",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontFamily: T.body,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {m === "login" ? "Sign In" : "Sign Up"}
                  </button>
                ))}
              </div>
              {mode === "signup" && (
                <FormField label="Full Name" id="name" placeholder="Jane Smith"
                  value={form.name} onChange={handleFieldChange} error={errors.name} />
              )}
              <FormField label="Email Address" id="email" type="email" placeholder="jane@example.com"
                value={form.email} onChange={handleFieldChange} error={errors.email} />
              <FormField label="Password" id="password" type="password" placeholder="••••••••"
                value={form.password} onChange={handleFieldChange} error={errors.password} />
              {mode === "signup" && (
                <FormField label="Confirm Password" id="confirm" type="password" placeholder="••••••••"
                  value={form.confirm} onChange={handleFieldChange} error={errors.confirm} />
              )}

              {mode === "login" && (
                <div style={{ textAlign: "right", marginTop: "-0.5rem", marginBottom: "1.25rem" }}>
                  <button style={{ background: "none", border: "none", color: T.accent, fontSize: "0.8rem", cursor: "pointer", fontFamily: T.body }}>
                    Forgot password?
                  </button>
                </div>
              )}
              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  width: "100%",
                  background: loading
                    ? "rgba(79,142,247,0.4)"
                    : `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "0.9rem",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  transition: "all 0.2s",
                  fontFamily: T.body,
                  letterSpacing: "0.04em",
                  boxShadow: loading ? "none" : `0 8px 24px ${T.accentGlow}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                }}
              >
                {loading ? (
                  <>
                    <span style={{ animation: "rotateSlow 1s linear infinite", display: "inline-block" }}>⟳</span>
                    {mode === "login" ? "Signing in…" : "Creating account…"}
                  </>
                ) : (
                  mode === "login" ? "Sign In →" : "Create Account →"
                )}
              </button>

              <Divider label="OR" />
              <button
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  color: T.text,
                  border: `1px solid ${T.border}`,
                  borderRadius: "12px",
                  padding: "0.85rem",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: T.body,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.65rem",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
              >
                <span style={{ fontSize: "1.1rem" }}>🔵</span>
                Continue with Google
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}