import React, { useEffect, useRef } from "react";

export default function MouseSnowTrail() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      // добавляем несколько снежинок
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.6 + Math.random() * 0.8,
          r: 1 + Math.random() * 2,
          life: 40 + Math.random() * 25
        });
      }
      if (particlesRef.current.length > 240) particlesRef.current.splice(0, 60);
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const p = particlesRef.current;
      for (let i = p.length - 1; i >= 0; i--) {
        p[i].x += p[i].vx;
        p[i].y += p[i].vy;
        p[i].life -= 1;

        ctx.globalAlpha = Math.max(0, p[i].life / 60);
        ctx.beginPath();
        ctx.arc(p[i].x, p[i].y, p[i].r, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();

        if (p[i].life <= 0) p.splice(i, 1);
      }

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      particlesRef.current = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9
      }}
      aria-hidden
    />
  );
}
