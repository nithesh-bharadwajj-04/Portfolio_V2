import { useEffect, useRef } from "react";

export default function HeroOrb() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = canvas.offsetWidth * dpr);
    let height = (canvas.height = canvas.offsetHeight * dpr);

    // Fibonacci sphere points for a clean planetary geodesic lattice
    const pointCount = 90;
    const spherePoints = Array.from({ length: pointCount }, (_, i) => {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(theta) * radiusAtY, y, Math.sin(theta) * radiusAtY];
    });

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 18 : 36;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radius: 1.35 + (i % 6) * 0.16,
      speed: 0.0015 + (i % 5) * 0.0006,
      yOffset: ((i % 9) - 4) * 0.16,
      size: 1 + (i % 3) * 0.6,
    }));

    let rotY = 0;
    let currentTiltX = 0.28;
    let currentTiltY = 0;
    let targetTiltX = 0.28;
    let targetTiltY = 0;

    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 0.55;
      targetTiltX = 0.28 - ny * 0.4;
    };

    const handleResize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const project = ([x, y, z], rx, ry) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 2.8;
      const scale = (Math.min(width, height) * 0.31) / (fov - z2);
      return [width / 2 + x1 * scale, height / 2 + y2 * scale, z2];
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        rotY += 0.003;
      }

      // Smooth spring-like damping toward cursor target
      currentTiltX += (targetTiltX - currentTiltX) * 0.06;
      currentTiltY += (targetTiltY - currentTiltY) * 0.06;
      const activeRy = rotY + currentTiltY;

      const cx = width / 2;
      const cy = height / 2;
      const coreRadius = Math.min(width, height) * 0.145;

      // Ambient electric-blue planet glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        coreRadius * 0.15,
        cx,
        cy,
        coreRadius * 2.2
      );
      glow.addColorStop(0, "rgba(21, 155, 255, 0.34)");
      glow.addColorStop(0.5, "rgba(21, 155, 255, 0.09)");
      glow.addColorStop(1, "rgba(5, 8, 13, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Inner dark-navy planet core with subtle rim light
      const coreGrad = ctx.createRadialGradient(
        cx - coreRadius * 0.3,
        cy - coreRadius * 0.3,
        coreRadius * 0.1,
        cx,
        cy,
        coreRadius
      );
      coreGrad.addColorStop(0, "#159BFF");
      coreGrad.addColorStop(0.35, "#0D3B6E");
      coreGrad.addColorStop(1, "#05080D");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // Primary & secondary inclined orbital rings
      const drawOrbit = (rxScale, rzScale, tiltZ, alpha) => {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const a = (i / 80) * Math.PI * 2;
          const ox = Math.cos(a) * rxScale;
          const oz = Math.sin(a) * rzScale;
          const oy = Math.sin(a) * tiltZ;
          const [px, py] = project([ox, oy, oz], currentTiltX, activeRy);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(21, 155, 255, ${alpha})`;
        ctx.lineWidth = 1.25 * dpr;
        ctx.stroke();
      };

      drawOrbit(1.62, 1.62, 0.32, 0.32);
      drawOrbit(1.32, 1.32, -0.45, 0.16);

      // Geodesic lattice nodes around the planet shell
      spherePoints.forEach((pt) => {
        const [sx, sy, sz] = project(pt, currentTiltX, activeRy);
        const depth = (sz + 1) / 2;
        ctx.fillStyle =
          sz > 0
            ? `rgba(244, 246, 250, ${(0.25 + depth * 0.55).toFixed(2)})`
            : `rgba(21, 155, 255, 0.18)`;
        ctx.beginPath();
        ctx.arc(sx, sy, (1.1 + depth * 1.1) * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      // Ambient drifting particles
      particles.forEach((p) => {
        if (!reducedMotion) p.angle += p.speed;
        const px3d = Math.cos(p.angle) * p.radius;
        const pz3d = Math.sin(p.angle) * p.radius;
        const [sx, sy, sz] = project(
          [px3d, p.yOffset, pz3d],
          currentTiltX,
          activeRy
        );
        ctx.fillStyle =
          sz > 0 ? "rgba(21, 155, 255, 0.78)" : "rgba(146, 155, 170, 0.22)";
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-orb-canvas" aria-hidden="true" />;
}
