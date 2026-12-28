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
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

    const t = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ];

    const vertices = rawVertices.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i][0] - vertices[j][0],
          vertices[i][1] - vertices[j][1],
          vertices[i][2] - vertices[j][2]
        );
        if (d < 1.1) edges.push([i, j]);
      }
    }

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 16 : 28;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radius: 1.25 + (i % 5) * 0.14,
      speed: 0.002 + (i % 4) * 0.0008,
      yOffset: ((i % 7) - 3) * 0.18,
    }));

    let rotationX = 0.35;
    let rotationY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 0.45;
      targetTiltX = -ny * 0.35;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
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

      const scale = (Math.min(width, height) * 0.27) / (2.5 - z2);
      return [width / 2 + x1 * scale, height / 2 + y2 * scale, z2];
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        rotationY += 0.0035;
      }

      const activeRx = rotationX + targetTiltX;
      const activeRy = rotationY + targetTiltY;

      // Subtle outer orbital ring
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const theta = (a / 64) * Math.PI * 2;
        const [px, py] = project(
          [Math.cos(theta) * 1.48, Math.sin(theta) * 0.25, Math.sin(theta) * 1.48],
          activeRx,
          activeRy
        );
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(21, 155, 255, 0.24)";
      ctx.lineWidth = 1.2 * window.devicePixelRatio;
      ctx.stroke();

      // Wireframe edges
      const projected = vertices.map((v) => project(v, activeRx, activeRy));
      ctx.lineWidth = 1.1 * window.devicePixelRatio;
      edges.forEach(([i, j]) => {
        const [x1, y1, z1] = projected[i];
        const [x2, y2, z2] = projected[j];
        const alpha = 0.14 + ((z1 + z2) / 2 + 1) * 0.18;
        ctx.strokeStyle = `rgba(21, 155, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // Vertices
      projected.forEach(([x, y, z]) => {
        const radius = (2.1 + (z + 1) * 1.1) * window.devicePixelRatio;
        ctx.fillStyle = z > 0 ? "#159BFF" : "rgba(21, 155, 255, 0.35)";
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Orbiting particles
      particles.forEach((p) => {
        if (!reducedMotion) p.angle += p.speed;
        const px3d = Math.cos(p.angle) * p.radius;
        const pz3d = Math.sin(p.angle) * p.radius;
        const [sx, sy, sz] = project([px3d, p.yOffset, pz3d], activeRx, activeRy);
        ctx.fillStyle =
          sz > 0 ? "rgba(244, 246, 250, 0.72)" : "rgba(146, 155, 170, 0.25)";
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 * window.devicePixelRatio, 0, Math.PI * 2);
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
