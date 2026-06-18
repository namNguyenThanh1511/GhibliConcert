const S = {
  label: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    color: "#d4af50",
  },
  body: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.95rem",
    fontWeight: 300,
    color: "#c5bfee",
    lineHeight: 1.85,
    fontStyle: "italic" as const,
  } as React.CSSProperties,
};

export function AboutPage() {
  return (
    <div className="animate-fade-in-up" style={{ minHeight: "100vh", padding: "8rem 2rem 5rem" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={S.label}>Our Story</p>
          <h2
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              color: "#d4af50",
              fontWeight: 700,
              marginTop: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            About the Concert
          </h2>
        </div>

        {/* Split layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            marginBottom: "6rem",
            alignItems: "start",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem",
                fontStyle: "italic",
                color: "#f5f0e8",
                marginBottom: "1.5rem",
                lineHeight: 1.35,
              }}
            >
              Where Music Becomes
              <br />a Living World
            </h3>
            <p style={{ ...S.body, marginBottom: "1.2rem" }}>
              <em style={{ color: "#d4af50", fontStyle: "italic" }}>Ghibli Concert</em> was born
              from a simple conviction: that Joe Hisaishi's scores deserve to be heard not merely as
              accompaniment to animation, but as complete orchestral works in their own right —
              surrounded by darkness, silence, and the collective breath of an audience.
            </p>
            <p style={S.body}>
              Since our inaugural 2021 performance at the Théâtre du Châtelet, the series has
              travelled to Brussels, Amsterdam, and Vienna, reaching over 140,000 listeners across
              twelve sold-out evenings. Every performance is unique; every arrangement is prepared
              freshly with each venue's acoustic character in mind.
            </p>
          </div>

          <div>
            {/* Decorative Ghibli image */}
            <div
              style={{
                background: "linear-gradient(135deg, #14113a 0%, #1e1a4a 50%, #0b0920 100%)",
                border: "1px solid rgba(212,175,80,0.3)",
                borderRadius: 4,
                aspectRatio: "4/5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4), 0 0 15px rgba(212, 175, 80, 0.15)",
              }}
            >
              <img
                src="https://api.theinfluencer.vn/files/2023/12/imgs/1703690480843.webp???????"
                alt="Studio Ghibli Masterpiece Frame"
                className="transition-all duration-700 hover:scale-[1.05]"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: "brightness(0.92) contrast(1.05)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Orchestra section */}
        <div
          style={{
            background: "rgba(20,17,58,0.6)",
            border: "1px solid rgba(212,175,80,0.12)",
            borderRadius: 4,
            padding: "3.5rem",
            marginBottom: "4rem",
            textAlign: "center",
          }}
        >
          <p style={{ ...S.label, marginBottom: "1rem" }}>The Orchestra</p>
          <h3
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "2.5rem",
              color: "#d4af50",
              marginBottom: "1.5rem",
            }}
          >
            Enchanted Philharmonic
          </h3>
          <p
            style={{
              ...S.body,
              maxWidth: 640,
              margin: "0 auto 2.5rem",
              textAlign: "center",
            }}
          >
            Founded in Paris in 2019, the Enchanted Philharmonic brings together eighty of Europe's
            finest orchestral musicians united by a shared passion for the art of film scores. Under
            the baton of chief conductor XXXX, the ensemble has developed a distinctive warm,
            breathing quality that critics have called "the sound of pure imagination."
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "2rem",
            }}
          >
            {[
              { num: "80", desc: "Musicians" },
              { num: "12", desc: "Sold-out Shows" },
              { num: "140k+", desc: "Audience Members" },
              { num: "8", desc: "Countries" },
            ].map((stat) => (
              <div
                key={stat.num}
                className="hover-card-lift"
                style={{
                  textAlign: "center",
                  padding: "1.5rem 1rem",
                  border: "1px solid rgba(212,175,80,0.12)",
                  borderRadius: 4,
                  background: "rgba(11, 9, 32, 0.25)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "2.4rem",
                    color: "#d4af50",
                    lineHeight: 1.1,
                  }}
                >
                  {stat.num}
                </div>
                <div
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "0.78rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#a49fd4",
                    marginTop: 4,
                  }}
                >
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission */}
        <blockquote
          style={{
            borderLeft: "2px solid #d4af50",
            paddingLeft: "2.5rem",
            margin: "0",
          }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.3rem",
              fontStyle: "italic",
              color: "#f5f0e8",
              lineHeight: 1.65,
              marginBottom: "1rem",
            }}
          >
            "Our mission is not to recreate the films — it is to reveal what lives inside the music
            when it is finally allowed to stand alone, in the dark, with nothing but the sound and
            you."
          </p>
          <footer
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#d4af50",
            }}
          >
            — XXXX Fontaine, Chief Conductor
          </footer>
        </blockquote>
      </div>
    </div>
  );
}

