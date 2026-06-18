import { useState } from "react";

const S = {
  label: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    color: "#d4af50",
  },
  fieldLabel: {
    display: "block" as const,
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.78rem",
    color: "#a49fd4",
    marginBottom: 6,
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

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="animate-fade-in-up" style={{ minHeight: "100vh", padding: "8rem 2rem 5rem" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <p style={S.label}>Get in Touch</p>
          <h2
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              color: "#d4af50",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            Contact Us
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          {/* Left: info */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.35rem",
                fontStyle: "italic",
                color: "#f5f0e8",
                marginBottom: "1.5rem",
                lineHeight: 1.4,
              }}
            >
              We'd love to hear
              <br />
              from you
            </h3>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 300,
                color: "#c5bfee",
                lineHeight: 1.85,
                marginBottom: "2.5rem",
              }}
            >
              For ticket enquiries, press requests, group bookings, or general questions about the
              evening — our team is here to help. We typically respond within one business day.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                {
                  heading: "General Enquiries",
                  value: "bonjour@ghibliinconcert.fr",
                  icon: "✉",
                },
                {
                  heading: "Press & Media",
                  value: "presse@ghibliinconcert.fr",
                  icon: "◈",
                },
                {
                  heading: "Group Bookings (10+)",
                  value: "groupes@ghibliinconcert.fr",
                  icon: "♪",
                },
                {
                  heading: "Venue",
                  value: "Grand Palais Éphémère\nXXXX, 75007 XXXX",
                  icon: "⌖",
                },
              ].map((c) => (
                <div
                  key={c.heading}
                  style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}
                >
                  <span
                    style={{
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: "1.4rem",
                      color: "#d4af50",
                      lineHeight: 1.2,
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    {c.icon}
                  </span>
                  <div>
                    <p style={{ ...S.label, marginBottom: 4 }}>{c.heading}</p>
                    <p
                      style={{
                        fontFamily: "'Raleway', sans-serif",
                        fontSize: "0.88rem",
                        color: "#c5bfee",
                        whiteSpace: "pre-line",
                        lineHeight: 1.6,
                      }}
                    >
                      {c.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <p style={{ ...S.label, marginBottom: "1rem" }}>Follow the Magic</p>
              <div style={{ display: "flex", gap: "1rem" }}>
                {["Instagram", "Facebook", "YouTube"].map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "#a49fd4",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      padding: "6px 14px",
                      border: "1px solid rgba(212,175,80,0.15)",
                      borderRadius: 2,
                      cursor: "pointer",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          {sent ? (
            <div
              className="animate-fade-in-up"
              style={{
                background: "rgba(20,17,58,0.7)",
                border: "1px solid rgba(212,175,80,0.15)",
                borderRadius: 4,
                padding: "3rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "2.5rem",
                  color: "#d4af50",
                  marginBottom: "1rem",
                }}
              >
                ✦
              </div>
              <h4
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.4rem",
                  fontStyle: "italic",
                  color: "#f5f0e8",
                  marginBottom: "0.75rem",
                }}
              >
                Message Sent!
              </h4>
              <p
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.88rem",
                  color: "#c5bfee",
                  lineHeight: 1.75,
                }}
              >
                Thank you for reaching out. We'll get back to you within one business day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              style={{
                background: "rgba(20,17,58,0.7)",
                border: "1px solid rgba(212,175,80,0.15)",
                borderRadius: 4,
                padding: "2.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
                boxShadow: "0 0 15px rgba(212,175,80,0.3)",
              }}
            >
              <div>
                <label style={S.fieldLabel}>Your Name</label>
                <input type="text" placeholder="Emma Roux" className="input-transition" style={S.input} required />
              </div>
              <div>
                <label style={S.fieldLabel}>Email Address</label>
                <input type="email" placeholder="emma@example.com" className="input-transition" style={S.input} required />
              </div>
              <div>
                <label style={S.fieldLabel}>Subject</label>
                <select style={{ ...S.input, appearance: "none" as const }} className="input-transition" defaultValue="">
                  <option value="" disabled>
                    Choose a topic…
                  </option>
                  <option value="general">General Enquiry</option>
                  <option value="ticket">Ticket Question</option>
                  <option value="press">Press & Media</option>
                  <option value="group">Group Booking</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label style={S.fieldLabel}>Message</label>
                <textarea
                  placeholder="How can we help you?"
                  rows={5}
                  className="input-transition"
                  style={{ ...S.input, resize: "vertical" }}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn-gold-glow"
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  background: "#d4af50",
                  color: "#0b0920",
                  border: "none",
                  padding: "14px",
                  cursor: "pointer",
                  borderRadius: 2,
                  marginTop: "0.5rem",
                }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid rgba(212,175,80,0.1)",
          marginTop: "6rem",
          paddingTop: "3rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1.5rem",
            color: "#d4af50",
            marginBottom: "0.5rem",
          }}
        >
          Ghibli Concert
        </p>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "0.75rem",
            color: "#635e8a",
            letterSpacing: "0.1em",
          }}
        >
          © 2025 Enchanted Philharmonic · All rights reserved · Paris, France
        </p>
      </div>
    </div>
  );
}
