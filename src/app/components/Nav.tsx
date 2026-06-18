type Page = "home" | "details" | "order" | "about" | "contact";

interface NavProps {
  current: Page;
  onChange: (page: Page) => void;
}

const links: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "details", label: "Details" },
  { id: "order", label: "Order Tickets" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export function Nav({ current, onChange }: NavProps) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "linear-gradient(to bottom, rgba(11,9,32,0.98) 0%, rgba(11,9,32,0.6) 100%)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(212,175,80,0.12)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2rem",
          height: 64,
        }}
      >
        <button
          onClick={() => onChange("home")}
          className="nav-logo-btn"
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1.6rem",
            fontWeight: 700,
            color: "#d4af50",
            background: "none",
            border: "none",
            cursor: "pointer",
            letterSpacing: "0.01em",
          }}
        >
          Ghibli Concert
        </button>
        <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => onChange(l.id)}
                className={current === l.id ? "nav-link nav-link-active" : "nav-link"}
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: current === l.id ? "#d4af50" : "#c5bfee",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px 0",
                }}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
