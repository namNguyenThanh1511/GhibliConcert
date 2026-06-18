import { useState } from "react";

const tiers = [
  {
    id: "gold",
    name: "Golden Circle",
    price: "€189",
    seats: "Rows 1–5, central",
    perks: ["Premium seat", "Programme booklet", "Pre-show champagne reception", "Backstage visit ballot"],
  },
  {
    id: "silver",
    name: "Forest Spirit",
    price: "€99",
    seats: "Rows 6–15, full view",
    perks: ["Reserved seat", "Programme booklet", "Complimentary welcome drink"],
  },
  {
    id: "spirit",
    name: "Soot Sprite",
    price: "€49",
    seats: "Rows 16–25 / balcony",
    perks: ["Reserved seat", "Digital programme"],
  },
];

const S = {
  label: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    color: "#d4af50",
  },
  input: {
    width: "100%",
    background: "#1e1a4a",
    border: "1px solid rgba(212,175,80,0.2)",
    borderRadius: 3,
    padding: "12px 16px",
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.9rem",
    color: "#f5f0e8",
    outline: "none",
    boxSizing: "border-box" as const,
  } as React.CSSProperties,
};

export function OrderPage() {
  const [selected, setSelected] = useState("silver");
  const [qty, setQty] = useState(2);
  const [submitted, setSubmitted] = useState(false);

  const tier = tiers.find((t) => t.id === selected)!;
  const priceNum = parseInt(tier.price.replace("€", ""), 10);
  const total = priceNum * qty;

  if (submitted) {
    return (
      <div
        className="animate-fade-in-up"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: "8rem 2rem",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>✦</div>
        <h2
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "3rem",
            color: "#d4af50",
            marginBottom: "1rem",
          }}
        >
          Order Confirmed!
        </h2>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "1rem",
            color: "#c5bfee",
            maxWidth: 420,
            lineHeight: 1.75,
          }}
        >
          Your tickets for <em style={{ color: "#f5f0e8" }}>A Night of Ghibli Magic</em> are
          reserved. A confirmation will arrive at your email shortly. We look forward to seeing you
          on 14 September!
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-outline-glow"
          style={{
            marginTop: "2.5rem",
            fontFamily: "'Raleway', sans-serif",
            fontSize: "0.82rem",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            background: "transparent",
            color: "#d4af50",
            border: "1px solid rgba(212,175,80,0.4)",
            padding: "12px 32px",
            cursor: "pointer",
            borderRadius: 2,
          }}
        >
          Order More Tickets
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up" style={{ minHeight: "100vh", padding: "8rem 2rem 5rem" }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p style={S.label}>Reserve Your Place</p>
          <h2
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              color: "#d4af50",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            Order Tickets
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          {/* Left: tier selection + form */}
          <div>
            {/* Tier cards */}
            <p style={{ ...S.label, marginBottom: "1.2rem" }}>Select Tier</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
              {tiers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  className="hover-card-lift"
                  style={{
                    textAlign: "left",
                    background:
                      selected === t.id
                        ? "rgba(212,175,80,0.08)"
                        : "rgba(20,17,58,0.6)",
                    border:
                      selected === t.id
                        ? "1px solid rgba(212,175,80,0.5)"
                        : "1px solid rgba(212,175,80,0.12)",
                    borderRadius: 4,
                    padding: "1.5rem",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "0.6rem",
                    }}
                  >
                    <div>
                      <h4
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1.1rem",
                          color: selected === t.id ? "#d4af50" : "#f5f0e8",
                          marginBottom: 4,
                        }}
                      >
                        {t.name}
                      </h4>
                      <p
                        style={{
                          fontFamily: "'Raleway', sans-serif",
                          fontSize: "0.8rem",
                          color: "#a49fd4",
                        }}
                      >
                        {t.seats}
                      </p>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Dancing Script', cursive",
                        fontSize: "1.8rem",
                        fontWeight: 700,
                        color: "#d4af50",
                      }}
                    >
                      {t.price}
                    </span>
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem 1.2rem",
                    }}
                  >
                    {t.perks.map((p) => (
                      <li
                        key={p}
                        style={{
                          fontFamily: "'Raleway', sans-serif",
                          fontSize: "0.78rem",
                          color: "#a49fd4",
                        }}
                      >
                        ✦ {p}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            {/* Personal info */}
            <p style={{ ...S.label, marginBottom: "1.2rem" }}>Your Details</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "0.78rem",
                    color: "#a49fd4",
                    marginBottom: 6,
                  }}
                >
                  First Name
              </label>
              <input type="text" placeholder="Claire" className="input-transition" style={S.input} />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.78rem",
                  color: "#a49fd4",
                  marginBottom: 6,
                }}
              >
                Last Name
              </label>
              <input type="text" placeholder="Dupont" className="input-transition" style={S.input} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.78rem",
                  color: "#a49fd4",
                  marginBottom: 6,
                }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="claire@example.com"
                className="input-transition"
                style={S.input}
              />
            </div>
            </div>
          </div>

          {/* Right: summary */}
          <div>
            <p style={{ ...S.label, marginBottom: "1.2rem", visibility: "hidden" }}>Spacer</p>
            <div
              style={{
                background: "rgba(20,17,58,0.8)",
                border: "1px solid rgba(212,175,80,0.15)",
                borderRadius: 4,
                padding: "2rem",
                position: "sticky",
                top: 90,
                boxShadow: "0 0 15px rgba(212,175,80,0.3)",
              }}
            >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.6rem",
                color: "#d4af50",
                marginBottom: "1.5rem",
                borderBottom: "1px solid rgba(212,175,80,0.12)",
                paddingBottom: "1rem",

              }}
            >
              Your Order
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.6rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.85rem",
                  color: "#c5bfee",
                }}
              >
                {tier.name}
              </span>
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.85rem",
                  color: "#f5f0e8",
                }}
              >
                {tier.price}
              </span>
            </div>

            {/* Qty */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.85rem",
                  color: "#c5bfee",
                }}
              >
                Quantity
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  style={{
                    width: 28,
                    height: 28,
                    background: "rgba(212,175,80,0.1)",
                    border: "1px solid rgba(212,175,80,0.25)",
                    borderRadius: 2,
                    color: "#d4af50",
                    cursor: "pointer",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "1rem",
                    lineHeight: 1,
                  }}
                >
                  −
                </button>
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.1rem",
                    color: "#f5f0e8",
                    minWidth: 20,
                    textAlign: "center",
                  }}
                >
                  {qty}
                </span>
                <button
                  onClick={() => setQty(Math.min(10, qty + 1))}
                  style={{
                    width: 28,
                    height: 28,
                    background: "rgba(212,175,80,0.1)",
                    border: "1px solid rgba(212,175,80,0.25)",
                    borderRadius: 2,
                    color: "#d4af50",
                    cursor: "pointer",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "1rem",
                    lineHeight: 1,
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid rgba(212,175,80,0.12)",
                paddingTop: "1.2rem",
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "2rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "#f5f0e8",
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "1.8rem",
                  color: "#d4af50",
                  fontWeight: 700,
                }}
              >
                €{total}
              </span>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="btn-gold-glow"
              style={{
                width: "100%",
                fontFamily: "'Raleway', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                background: "#d4af50",
                color: "#0b0920",
                border: "none",
                padding: "15px",
                cursor: "pointer",
                borderRadius: 2,
              }}
            >
              Confirm Order
            </button>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "0.72rem",
                color: "#635e8a",
                textAlign: "center",
                marginTop: "1rem",
                lineHeight: 1.6,
              }}
            >
              Tickets are non-refundable. By ordering you agree to our terms of service.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
