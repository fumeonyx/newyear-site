import React, { useEffect, useMemo, useState } from "react";
import "./StarsQuest.css";

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export default function StarsQuest({ onComplete }) {
  const initial = useMemo(() => {
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      x: rand(8, 92),
      y: rand(12, 78),
      found: false,
      delay: rand(0, 2.2),
      size: rand(18, 28)
    }));
  }, []);

  const [stars, setStars] = useState(initial);

  useEffect(() => {
    const foundCount = stars.filter(s => s.found).length;
    if (foundCount === 3) onComplete?.();
  }, [stars, onComplete]);

  return (
    <div className="stars-layer" aria-hidden>
      {stars.map((s) => (
        <button
          key={s.id}
          className={`star ${s.found ? "found" : ""}`}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDelay: `${s.delay}s`,
            width: s.size,
            height: s.size
          }}
          onClick={() => {
            setStars(prev => prev.map(x => x.id === s.id ? { ...x, found: true } : x));
          }}
          title={s.found ? "Найдено!" : "Найди меня"}
        >
          ✦
        </button>
      ))}
    </div>
  );
}
