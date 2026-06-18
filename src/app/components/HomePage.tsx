type Page = "home" | "details" | "order" | "about" | "contact";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="animate-fade-in-up" style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>

      {/* Hero */}
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem 2rem 4rem",
          position: "relative",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        {/* Subtitle tag */}
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "0.72rem",
            fontWeight: 600,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#d4af50",
            marginBottom: "1.5rem",
            border: "1px solid rgba(212,175,80,0.3)",
            padding: "6px 20px",
            borderRadius: 2,
          }}
        >
          A Grand Orchestral Evening
        </p>

        <h1
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
            fontWeight: 700,
            color: "#f5f0e8",
            lineHeight: 1.1,
            marginBottom: "0.4rem",
            textShadow: "0 0 60px rgba(212,175,80,0.25)",
          }}
        >
          A Night of
        </h1>
        <h1
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
            fontWeight: 700,
            color: "#d4af50",
            lineHeight: 1.1,
            marginBottom: "2rem",
            textShadow: "0 0 80px rgba(212,175,80,0.4)",
          }}
        >
          Ghibli Magic
        </h1>

        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "1.05rem",
            fontWeight: 300,
            color: "#c5bfee",
            maxWidth: 520,
            lineHeight: 1.8,
            marginBottom: "1rem",
          }}
        >
          The world of Studio Ghibli comes alive through the full orchestral power of the{" "}
          <em style={{ fontStyle: "italic", color: "#f5f0e8" }}>Enchanted Philharmonic</em>.
          Music by Joe Hisaishi performed live.
        </p>

        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.15rem",
            fontStyle: "italic",
            color: "#d4af50",
            marginBottom: "3rem",
            letterSpacing: "0.04em",
          }}
        >Saturday, XX September 20XX · Grand Palais XXXXX, XXXX</p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <button
            onClick={() => onNavigate("order")}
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
              padding: "14px 36px",
              cursor: "pointer",
              borderRadius: 2,
            }}
          >
            Get Tickets
          </button>
          <button
            onClick={() => onNavigate("details")}
            className="btn-outline-glow"
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#d4af50",
              border: "1px solid rgba(212,175,80,0.5)",
              padding: "14px 36px",
              cursor: "pointer",
              borderRadius: 2,
            }}
          >
            View Program
          </button>
        </div>

        {/* Ghibli Logo */}
        <div
          style={{
            marginTop: "4.5rem",
            width: "100%",
            maxWidth: 450,
            position: "relative",
            padding: "24px",
            borderRadius: "4px",
            border: "1px solid rgba(212, 175, 80, 0.35)",
          }}
        >
          <style dangerouslySetInnerHTML={{
            __html: `
            @keyframes ghibliLogoPulse {
              0%, 100% {
                transform: scale(1);
                opacity: 0.7;
                filter: brightness(0) saturate(100%) invert(82%) sepia(57%) saturate(489%) hue-rotate(345deg) brightness(92%) contrast(89%) drop-shadow(0 0 15px rgba(212,175,80,0.3));
              }
              50% {
                transform: scale(1.02);
                opacity: 0.9;
                filter: brightness(0) saturate(100%) invert(82%) sepia(57%) saturate(489%) hue-rotate(345deg) brightness(98%) contrast(92%) drop-shadow(0 0 30px rgba(212,175,80,0.55));
              }
            }
          `}} />
          <img
            src="https://depauliaonline.com/wp-content/uploads/2018/11/unnamed.png"
            alt="Studio Ghibli Logo"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              margin: "0 auto",
              animation: "ghibliLogoPulse 8s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Feature strip */}
      <div
        style={{
          background: "rgba(20,17,58,0.8)",
          borderTop: "1px solid rgba(212,175,80,0.12)",
          borderBottom: "1px solid rgba(212,175,80,0.12)",
          padding: "3rem 2rem",
          position: "relative",
          zIndex: 2,
          boxShadow: "0 0 15px rgba(212,175,80,0.3)",
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "3rem",

          }}
        >
          {[
            { icon: "♪", title: "Full Orchestra", body: "80 musicians performing Hisaishi's iconic scores with sweeping precision" },
            { icon: "✦", title: "Visual Journey", body: "Stunning visuals from beloved Ghibli films projected live on stage" },
            { icon: "◈", title: "One Night Only", body: "An exclusive, unrepeated evening — one performance, one memory" },
          ].map((f) => (
            <div
              key={f.title}
              className="hover-card-lift"
              style={{
                textAlign: "center",
                padding: "2rem 1.5rem",
                border: "1px solid rgba(212,175,80,0.1)",
                borderRadius: 4,
                background: "rgba(11, 9, 32, 0.25)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "2rem",
                  color: "#d4af50",
                  marginBottom: "0.75rem",
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#f5f0e8",
                  marginBottom: "0.5rem",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.88rem",
                  fontWeight: 400,
                  color: "#a49fd4",
                  lineHeight: 1.7,
                }}
              >
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quote section */}
      <div
        style={{
          padding: "6rem 2rem",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#f5f0e8",
            maxWidth: 680,
            margin: "0 auto 1.5rem",
            lineHeight: 1.6,
          }}
        >"I always think that the stories I create are not fantastical —<br />they are about things that are very real."</p>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#d4af50",
          }}
        >
          — Hayao Miyazaki
        </p>
      </div>
    </div>
  );
}

