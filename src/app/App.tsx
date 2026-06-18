import "../styles/fonts.css";
import { useState } from "react";
import { Nav } from "./components/Nav";
import { HomePage } from "./components/HomePage";
import { DetailsPage } from "./components/DetailsPage";
import { OrderPage } from "./components/OrderPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { CelestialBackground } from "./components/CelestialBackground";
import { NowPlayingWidget } from "./components/NowPlayingWidget";

type Page = "home" | "details" | "order" | "about" | "contact";

export default function App() {
  {/* MARKER-MAKE-KIT-INVOKED */}
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 50% 0%, #1a1248 0%, #0b0920 55%, #07061a 100%)",
        backgroundAttachment: "fixed",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <CelestialBackground />
      <NowPlayingWidget />
      
      {/* Purple Backdrop Glow Tint */}
      <div
        className="bg-[#792d9729]"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav current={page} onChange={navigate} />

        {page === "home" && <HomePage onNavigate={navigate} />}
        {page === "details" && <DetailsPage />}
        {page === "order" && <OrderPage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
      </div>
    </div>
  );
}
