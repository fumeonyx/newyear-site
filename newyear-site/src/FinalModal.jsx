import React, { useEffect, useRef } from "react";
import "./FinalModal.css";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function FinalModal({ open, onClose, onReset, superWish }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    // 🎵 jingle в финале
    const a = new Audio("/jingle.mp3");
    a.volume = 0.07;
    a.play().catch(() => {});
    audioRef.current = a;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();

    const colors = ["#ff4b4b", "#ffd24d", "#5ee4a6", "#6fc3ff", "#c77bff"];

    const burst = (x, y) => {
      const count = 160;
      for (let i = 0; i < count; i++) {
        const a = rand(0, Math.PI * 2);
        const sp = rand(1.2, 6.8);
        particlesRef.current.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          g: rand(0.03, 0.08),
          life: rand(80, 140),
          color: colors[(Math.random() * colors.length) | 0],
          size: rand(1.6, 3.6),
        });
      }
    };

    let t = 0;
    const tick = () => {
      t++;

      ctx.fillStyle = "rgba(0,0,0,0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (t % 34 === 0) {
        burst(rand(120, window.innerWidth - 120), rand(120, window.innerHeight * 0.55));
      }

      const ps = particlesRef.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) ps.splice(i, 1);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      particlesRef.current = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="final-backdrop" onClick={onClose}>
      <canvas ref={canvasRef} className="final-fireworks" />
      <div className="final-card" onClick={(e) => e.stopPropagation()}>
        <h2>🏆 Финал открыт!</h2>
        <p className="final-wish">{superWish}</p>

        <div className="final-actions">
          <button className="final-btn" onClick={onClose}>Закрыть</button>
          <button className="final-btn alt" onClick={onReset}>Сбросить прогресс</button>
        </div>
      </div>
    </div>
  );
}
