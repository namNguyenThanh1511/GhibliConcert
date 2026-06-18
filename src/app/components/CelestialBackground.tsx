import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.1 (far) to 1.0 (near) for parallax and speed
  baseOpacity: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  dx: number;
  dy: number;
  length: number;
  thickness: number;
  alpha: number;
  decay: number;
}

export function CelestialBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Keep track of interaction states using refs to avoid triggering React re-renders on animation frame
  const scrollYRef = useRef(0);
  const targetScrollYRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];

    // Helper to generate stars
    const initStars = (width: number, height: number) => {
      stars = [];
      const density = 0.00018; // stars per pixel
      const count = Math.min(Math.floor(width * height * density), 300);

      const colors = [
        "#f5f0e8", // Soft ivory/white
        "#d4af50", // Warm Studio Ghibli Gold
        "#a49fd4", // Lavender Blue
        "#c5bfee", // Light Periwinkle
      ];

      for (let i = 0; i < count; i++) {
        const depth = Math.random() * 0.9 + 0.1; // 0.1 to 1.0
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: (Math.random() * 1.5 + 0.4) * (depth * 0.8 + 0.2), // scale size with depth
          depth,
          baseOpacity: Math.random() * 0.5 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    // Resize handler with High DPI support
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initStars(width, height);
    };

    // Initial setup
    handleResize();
    window.addEventListener("resize", handleResize);

    // Track scroll
    const handleScroll = () => {
      targetScrollYRef.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Track mouse move
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coords around center screen (-1 to 1)
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetMouseRef.current = {
        x: (e.clientX - cx) / cx,
        y: (e.clientY - cy) / cy,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Generate a new shooting star
    const spawnShootingStar = (width: number, height: number) => {
      const angle = Math.PI / 6 + Math.random() * (Math.PI / 12); // ~30 to 45 degrees downward
      const speed = Math.random() * 8 + 6;
      
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.4,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        length: Math.random() * 80 + 40,
        thickness: Math.random() * 1.2 + 0.6,
        alpha: 1.0,
        decay: Math.random() * 0.025 + 0.015,
      });
    };

    // Main render loop
    let lastTime = 0;
    const animate = (time: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Smooth scroll interpolation
      scrollYRef.current += (targetScrollYRef.current - scrollYRef.current) * 0.08;

      // Smooth mouse offset interpolation
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

      // Clear with very slight transparency to leave minimal trails (nice for shooting stars)
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Subtle Nebula/Glow blobs on Canvas
      // Blob 1 (teal-ish top center)
      const blob1Grad = ctx.createRadialGradient(
        width * 0.5 + mouseRef.current.x * 20,
        height * 0.15 - scrollYRef.current * 0.05,
        0,
        width * 0.5 + mouseRef.current.x * 20,
        height * 0.15 - scrollYRef.current * 0.05,
        Math.min(width * 0.4, 500)
      );
      blob1Grad.addColorStop(0, "rgba(61, 125, 112, 0.07)");
      blob1Grad.addColorStop(1, "rgba(11, 9, 32, 0)");
      ctx.fillStyle = blob1Grad;
      ctx.fillRect(0, 0, width, height);

      // Blob 2 (gold-ish bottom-left)
      const blob2Grad = ctx.createRadialGradient(
        width * 0.2 + mouseRef.current.x * 15,
        height * 0.5 - scrollYRef.current * 0.1,
        0,
        width * 0.2 + mouseRef.current.x * 15,
        height * 0.5 - scrollYRef.current * 0.1,
        Math.min(width * 0.35, 400)
      );
      blob2Grad.addColorStop(0, "rgba(212, 175, 80, 0.04)");
      blob2Grad.addColorStop(1, "rgba(11, 9, 32, 0)");
      ctx.fillStyle = blob2Grad;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw & Update Stars
      stars.forEach((star) => {
        // Slow celestial drift (move top-right to bottom-left)
        const driftSpeed = 0.06;
        star.x -= driftSpeed * star.depth;
        star.y += driftSpeed * 0.4 * star.depth;

        // Apply scroll and mouse parallax translations
        // Scroll: stars move upward as we scroll down
        const scrollOffset = scrollYRef.current * 0.12 * star.depth;
        // Mouse: stars shift opposite of cursor movement
        const mouseOffsetX = mouseRef.current.x * -25 * star.depth;
        const mouseOffsetY = mouseRef.current.y * -25 * star.depth;

        let drawX = star.x + mouseOffsetX;
        let drawY = star.y - scrollOffset + mouseOffsetY;

        // Wrap around boundaries (considering viewport edges)
        if (drawX < -20) star.x += width + 40;
        if (drawX > width + 20) star.x -= width + 40;
        if (drawY < -20) star.y += height + 40 + scrollOffset;
        if (drawY > height + 20 + scrollOffset) star.y -= height + 40 + scrollOffset;

        // Re-evaluate draw positions after wrapping checks
        drawX = ((star.x + mouseOffsetX + 20) % (width + 40)) - 20;
        drawY = ((star.y - scrollOffset + mouseOffsetY + 20) % (height + 40)) - 20;
        if (drawX < -20) drawX += width + 40;
        if (drawY < -20) drawY += height + 40;

        // Twinkle calculation (sine wave modulation of opacity)
        star.phase += star.twinkleSpeed;
        const twinkle = Math.sin(star.phase);
        // Map sine output [-1, 1] to [0.3, 1]
        const opacityMult = twinkle * 0.35 + 0.65;
        const finalOpacity = Math.max(0, Math.min(star.baseOpacity * opacityMult, 1));

        // Draw star
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = finalOpacity;
        ctx.fill();
      });

      ctx.globalAlpha = 1.0; // Reset alpha

      // 3. Draw & Update Shooting Stars
      if (shootingStars.length < 4 && Math.random() < 0.012) {
        spawnShootingStar(width, height);
      }

      shootingStars = shootingStars.filter((ss) => {
        ss.x += ss.dx;
        ss.y += ss.dy;
        ss.alpha -= ss.decay;

        if (ss.alpha <= 0) return false;

        // Draw the shooting star with a gradient tail
        const grad = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - ss.dx * 3,
          ss.y - ss.dy * 3
        );
        grad.addColorStop(0, `rgba(255, 250, 240, ${ss.alpha})`);
        grad.addColorStop(0.3, `rgba(212, 175, 80, ${ss.alpha * 0.6})`);
        grad.addColorStop(1, `rgba(164, 159, 212, 0)`);

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.dx * 3, ss.y - ss.dy * 3);
        ctx.strokeStyle = grad;
        ctx.lineWidth = ss.thickness;
        ctx.lineCap = "round";
        ctx.stroke();

        return true;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup listeners and animation on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
