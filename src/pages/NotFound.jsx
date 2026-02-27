export default function NotFound({ navigate }) {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "64px", marginBottom: "16px" }}>404</h1>
      <h2 style={{ marginBottom: "12px" }}>Page Not Found</h2>
      <p style={{ marginBottom: "24px", color: "#64748B" }}>
        The page you're looking for doesn’t exist.
      </p>

      <button
        onClick={() => navigate("home")}
        style={{
          padding: "10px 20px",
          background: "#2563EB",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Go Back Home
      </button>
    </div>
  );
}