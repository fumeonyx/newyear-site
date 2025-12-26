import React, { useEffect, useRef, useState } from "react";
import "./CatchSnowGame.css";

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export default function CatchSnowGame({ open, onClose, onWin, theme = "night" }) {
  const DURATION = 15;
  const NEED = 10;

  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [score, setScore] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 40 });
  const [active, setActive] = useState(false);

  const tickRef = useRef(null);
  const timerRef = useRef(null);

  const start = () => {
    setTimeLeft(DURATION);
    setScore(0);
    setPos({ x: rand(15, 85), y: rand(15, 75) });
    setActive(true);

    clearInterval(tickRef.current);
    clearInterval(timerRef.current);

    tickRef.current = setInterval(() => {
      setPos(() => ({ x: rand(10, 90), y: rand(12, 80) }));
    }, 850);

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
  };

  useEffect(() => {
    if (!open) return;
    start();

    return () => {
      clearInterval(tickRef.current);
      clearInterval(timerRef.current);
      setActive(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (score >= NEED) {
      setActive(false);
      clearInterval(tickRef.current);
      clearInterval(timerRef.current);
      onWin?.();
    }
  }, [score, open, onWin]);

  useEffect(() => {
    if (!open) return;
    if (timeLeft <= 0) {
      setActive(false);
      clearInterval(tickRef.current);
      clearInterval(timerRef.current);
    }
  }, [timeLeft, open]);

  if (!open) return null;

  const ended = timeLeft <= 0 && score < NEED;

  return (
    <div className="game-backdrop" onClick={onClose}>
      <div className={`game-card ${theme}`} onClick={(e) => e.stopPropagation()}>
        <h3>❄️ Поймай снежинку</h3>
        <div className="game-stats">
          <div>Время: <b>{Math.max(0, timeLeft)}</b> сек</div>
          <div>Поймано: <b>{score}</b> / {NEED}</div>
        </div>

        <div className="game-field">
          <button
            className={`snow-target ${active ? "" : "disabled"}`}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onClick={() => {
              if (!active) return;
              setScore(s => s + 1);
              setPos({ x: rand(10, 90), y: rand(12, 80) });
            }}
            aria-label="Снежинка"
          >
            ❄️
          </button>
        </div>

        {ended && <div className="game-result">Не успел 😄 Жми Restart!</div>}

        <div className="game-actions">
          <button className="btn" onClick={onClose}>Закрыть</button>
          <button className="btn primary" onClick={start}>Restart</button>
        </div>
      </div>
    </div>
  );
}
