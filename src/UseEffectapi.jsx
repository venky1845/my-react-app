import { useEffect, useState } from "react";

// ── Design Tokens ────────────────────────────────────────────
const token = {
  bg: "#0a0a0f",
  surface: "#0e0e16",
  surfaceAlt: "#13131c",
  border: "#1e1e28",
  borderAlt: "#2a2a38",
  textPrimary: "#f0ece4",
  textSecondary: "#c8c4bc",
  textMuted: "#6e6a64",
  textDim: "#3e3e4a",
  gold: "#c8a96e",
  blue: "#a0a8c0",
  fontSerif: "'Playfair Display', serif",
  fontSans: "'DM Sans', sans-serif",
};

// ── Keyframes (font import + animations) ────────────────────
const keyframes = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

// ── Sub-components ───────────────────────────────────────────

const Spinner = () => (
  <div style={{
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    padding: "100px 0", gap: 16,
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      border: `2px solid ${token.border}`,
      borderTopColor: token.gold,
      animation: "spin 0.8s linear infinite",
    }} />
    <span style={{
      fontSize: 11, letterSpacing: "0.2em",
      textTransform: "uppercase", color: token.textMuted,
    }}>
      Loading users…
    </span>
  </div>
);

const PageHeader = () => (
  <header style={{ marginBottom: 48 }}>
    <p style={{
      fontSize: 11, fontWeight: 500,
      letterSpacing: "0.25em", textTransform: "uppercase",
      color: token.gold, marginBottom: 10,
    }}>
      Directory
    </p>
    <h1 style={{
      fontFamily: token.fontSerif,
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 600, color: token.textPrimary,
      lineHeight: 1.1, margin: "0 0 8px",
    }}>
      Users Data List
    </h1>
    <p style={{ fontSize: 13, color: token.textMuted, fontWeight: 300 }}>
      Fetched via JSONPlaceholder API
    </p>
    <div style={{
      marginTop: 18, width: 48, height: 2,
      background: `linear-gradient(90deg, ${token.gold}, transparent)`,
    }} />
  </header>
);

const ColumnHeader = ({ children }) => (
  <th style={{
    padding: "14px 24px", textAlign: "left",
    fontSize: 10, fontWeight: 500,
    letterSpacing: "0.2em", textTransform: "uppercase",
    color: token.textMuted,
    borderBottom: `1px solid ${token.border}`,
    background: token.surfaceAlt,
  }}>
    {children}
  </th>
);

const CompanyBadge = ({ name }) => (
  <span style={{
    display: "inline-flex", alignItems: "center",
    padding: "4px 12px", borderRadius: 20,
    fontSize: 12, color: token.blue,
    background: "#1a1a24",
    border: `1px solid ${token.borderAlt}`,
    whiteSpace: "nowrap",
  }}>
    {name}
  </span>
);

const UserRow = ({ user, index, hovered, onHover }) => (
  <tr
    onMouseEnter={() => onHover(user.id)}
    onMouseLeave={() => onHover(null)}
    style={{
      borderBottom: `1px solid ${token.surfaceAlt}`,
      background: hovered === user.id ? token.surfaceAlt : "transparent",
      transition: "background 0.2s ease",
      animation: "fadeUp 0.4s ease both",
      animationDelay: `${index * 0.05}s`,
    }}
  >
    <td style={{ padding: "18px 24px", fontSize: 14, fontWeight: 500, color: token.textPrimary }}>
      {user.name}
    </td>
    <td style={{ padding: "18px 24px", fontSize: 13, color: token.gold, fontWeight: 300 }}>
      {user.email}
    </td>
    <td style={{ padding: "18px 24px", fontSize: 12.5, color: "#8a8680", fontWeight: 300, letterSpacing: "0.02em" }}>
      {user.phone}
    </td>
    <td style={{ padding: "18px 24px" }}>
      <CompanyBadge name={user.company.name} />
    </td>
  </tr>
);

const UsersTable = ({ users }) => {
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{
      border: `1px solid ${token.border}`,
      borderRadius: 12, overflow: "hidden",
      background: token.surface,
    }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["Name", "Email", "Phone", "Company"].map((col) => (
              <ColumnHeader key={col}>{col}</ColumnHeader>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <UserRow
              key={user.id}
              user={user}
              index={i}
              hovered={hovered}
              onHover={setHovered}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const RecordCount = ({ count }) => (
  <p style={{
    marginTop: 16, fontSize: 12,
    color: token.textDim, textAlign: "right",
    letterSpacing: "0.05em",
  }}>
    {count} records loaded
  </p>
);

const GlowOrb = ({ top, bottom, left, right, color }) => (
  <div style={{
    position: "fixed",
    top, bottom, left, right,
    width: 600, height: 600,
    borderRadius: "50%",
    background: color,
    pointerEvents: "none",
  }} />
);

// ── Root Component ───────────────────────────────────────────

function UseEffectApi() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => { setUsers(data); setIsLoading(false); })
      .catch(() => setIsLoading(false));
  }, []);

  return (
    <>
      <style>{keyframes}</style>
      <main style={{
        minHeight: "100vh",
        width: "100%",
        background: token.bg,
        fontFamily: token.fontSans,
        color: token.textSecondary,
        padding: "60px 64px",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
      }}>
        <GlowOrb
          top="-20%" left="-5%"
          color="radial-gradient(circle, rgba(255,180,80,0.07) 0%, transparent 70%)"
        />
        <GlowOrb
          bottom="-20%" right="-5%"
          color="radial-gradient(circle, rgba(100,180,255,0.06) 0%, transparent 70%)"
        />

        <PageHeader />

        {isLoading ? (
          <Spinner />
        ) : (
          <>
            <UsersTable users={users} />
            <RecordCount count={users.length} />
          </>
        )}
      </main>
    </>
  );
}

export default UseEffectApi;