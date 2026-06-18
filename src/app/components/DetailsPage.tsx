const program = [
  {
    time: "19:00",
    title: "My Neighbor Totoro",
    composer: "Joe Hisaishi",
    duration: "18 min",
    film: "1988",
  },
  {
    time: "19:22",
    title: "Nausicaä of the Valley of the Wind",
    composer: "Joe Hisaishi",
    duration: "14 min",
    film: "1984",
  },
  {
    time: "19:40",
    title: "Castle in the Sky",
    composer: "Joe Hisaishi",
    duration: "16 min",
    film: "1986",
  },
  {
    time: "20:00",
    title: "Princess Mononoke",
    composer: "Joe Hisaishi",
    duration: "22 min",
    film: "1997",
  },
  {
    time: "20:30",
    title: "— Intermission —",
    composer: "",
    duration: "20 min",
    film: "",
  },
  {
    time: "20:50",
    title: "Spirited Away",
    composer: "Joe Hisaishi",
    duration: "24 min",
    film: "2001",
  },
  {
    time: "21:18",
    title: "Howl's Moving Castle",
    composer: "Joe Hisaishi",
    duration: "18 min",
    film: "2004",
  },
  {
    time: "21:40",
    title: "The Wind Rises",
    composer: "Joe Hisaishi",
    duration: "16 min",
    film: "2013",
  },
  {
    time: "22:00",
    title: "Encore · Always With Me",
    composer: "Joe Hisaishi",
    duration: "6 min",
    film: "2001",
  },
];

const artists = [
  {
    name: "XXXX",
    role: "Chief Conductor",
    note: "Principal conductor of the Orchestre de Paris, laureate of the Mahler Competition.",
  },
  {
    name: "XXXX",
    role: "Full Orchestra · 80 Musicians",
    note: "Founded in 2019, devoted exclusively to film and animation scores.",
  },
  {
    name: "XXXX",
    role: "Soprano Soloist",
    note: "Performed at the Vienna State Opera and Tokyo Suntory Hall.",
  },
  {
    name: "XXXX",
    role: "Visual Direction",
    note: "Award-winning studio specialising in live concert projection mapping.",
  },
];

const S = {
  heading: {
    fontFamily: "'Dancing Script', cursive",
    color: "#d4af50",
    fontWeight: 700,
  } as React.CSSProperties,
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
    color: "#c5bfee",
    lineHeight: 1.75,
  } as React.CSSProperties,
};

export function DetailsPage() {
  return (
    <div className="animate-fade-in-up" style={{ minHeight: "100vh", padding: "8rem 2rem 5rem", position: "relative" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={S.label}>Concert Details</p>
          <h2
            className=""
            style={{
              ...S.heading,
              fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              marginTop: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            The Full Evening
          </h2>
          <p
            className="italic"
            style={{
              ...S.body,
              fontSize: "1rem",
              fontWeight: 300,
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            An uninterrupted orchestral journey through the most beloved scores of Studio Ghibli's
            forty-year legacy.
          </p>
        </div>

        {/* Info row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            marginBottom: "5rem",

          }}
        >
          {[
            { label: "Date", value: "Saturday, XX September 20XX", delay: "0.1s" },
            { label: "Doors Open", value: "18:30 · Concert at 19:00", delay: "0.2s" },
            { label: "Venue", value: "Grand Palais XXXX, XXXX", delay: "0.3s" },
          ].map((info) => (
            <div
              key={info.label}
              className="hover-card-lift"
              style={{
                background: "rgba(20,17,58,0.7)",
                border: "1px solid rgba(212,175,80,0.15)",
                borderRadius: 4,
                padding: "2rem",
                textAlign: "center",
                boxShadow: "0 0 15px rgba(212,175,80,0.15)",
                animation: "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
                animationDelay: info.delay,
              }}
            >
              <p style={{ ...S.label, marginBottom: "0.75rem" }}>{info.label}</p>
              <p
                className="italic"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.05rem",
                  color: "#f5f0e8",
                  lineHeight: 1.5,
                }}
              >
                {info.value}
              </p>
            </div>
          ))}
        </div>

        {/* Program */}
        <div style={{ marginBottom: "5rem" }}>
          <div
            style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}
          >
            <h3 style={{ ...S.heading, fontSize: "2rem" }}>Program</h3>
            <div
              style={{
                flex: 1,
                height: 1,
                background: "linear-gradient(to right, rgba(212,175,80,0.3), transparent)",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {program.map((item, i) => (
              <div
                key={i}
                className="transition-all duration-300 hover:bg-[rgba(212,175,80,0.06)] hover:translate-x-1"
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr 80px",
                  gap: "1.5rem",
                  alignItems: "center",
                  padding: "1.2rem 1.5rem",
                  borderBottom: "1px solid rgba(212,175,80,0.08)",
                  background: i % 2 === 0 ? "rgba(30,26,74,0.25)" : "transparent",
                  opacity: item.time === "20:30" ? 0.5 : 1,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#d4af50",
                    letterSpacing: "0.06em",
                  }}
                >
                  {item.time}
                </span>
                <div>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1rem",
                      color: "#f5f0e8",
                      fontStyle: item.time === "20:30" ? "italic" : "normal",
                    }}
                  >
                    {item.title}
                  </p>
                  {item.film && (
                    <p
                      style={{
                        fontFamily: "'Raleway', sans-serif",
                        fontSize: "0.78rem",
                        color: "#a49fd4",
                        marginTop: 2,
                      }}
                    >
                      Film · {item.film}
                    </p>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: "0.78rem",
                    color: "#a49fd4",
                    textAlign: "right",
                  }}
                >
                  {item.duration}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Artists */}
        <div>
          <div
            style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}
          >
            <h3 style={{ ...S.heading, fontSize: "2rem" }}>Artists</h3>
            <div
              style={{
                flex: 1,
                height: 1,
                background: "linear-gradient(to right, rgba(212,175,80,0.3), transparent)",
              }}
            />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1.5rem",
            }}
          >
            {artists.map((a) => (
              <div
                key={a.name}
                className="hover-card-lift"
                style={{
                  border: "1px solid rgba(212, 175, 80, 0.35)",
                  borderRadius: 4,
                  padding: "2rem",
                  background: "rgba(11, 9, 32, 0.25)",
                }}
              >
                <p style={{ ...S.label, marginBottom: "0.5rem" }}>{a.role}</p>
                <h4
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.2rem",
                    color: "#f5f0e8",
                    marginBottom: "0.6rem",
                  }}
                >
                  {a.name}
                </h4>
                <p style={{ ...S.body, fontSize: "0.88rem" }}>{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
