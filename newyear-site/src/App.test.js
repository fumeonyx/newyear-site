import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import Lights from "./Lights";
import Gift from "./Gift";
import GiftModal from "./GiftModal";

const colors = ['#c501e2', '#2ef8a0', '#ff0534', '#f82d97', '#01c4e7'];
const spacing = 64;

function Countdown() {
  const [timeLeft, setTimeLeft] = useState("");
  useEffect(() => {
    const target = new Date(new Date().getFullYear() + 1, 0, 1);
    const interval = setInterval(() => {
      const now = new Date();
      const diff = target - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft(`${days}д ${hours}ч ${minutes}м ${seconds}с`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return <div className="countdown">{timeLeft}</div>;
}

function GiftsContainer() {
  const [gifts, setGifts] = useState(
    Array.from({ length: 6 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -200,
      size: 40 + Math.random() * 20,
      color: ["#ff4500", "#00bfff", "#32cd32", "#ff69b4"][Math.floor(Math.random() * 4)]
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setGifts(prev =>
        prev.map(g => ({
          ...g,
          y: g.y + 2 + Math.random() * 3,
          x: g.x + Math.sin(g.y / 50)
        }))
      );
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {gifts.map((g, i) => (
        <Gift key={i} color={g.color} x={g.x} y={g.y} size={g.size} />
      ))}
    </>
  );
}

export default function App() {
  const [showContent, setShowContent] = useState(false);
  const [theme, setTheme] = useState("night");
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  // Set CSS variables for Lights
  useEffect(() => {
    colors.forEach((col, index) => {
      document.body.style.setProperty(`--color-${index + 1}`, col);
      document.body.style.setProperty(`--color-${index + 1}-fade`, shadeHexColor(col, -0.4));
    });
    document.body.style.setProperty("--spacing", `${spacing}px`);
  }, []);

  useEffect(() => {
    // --- Snow ---
    const canvas = document.getElementById("snow");
    const ctx = canvas.getContext("2d");
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const flakes = [];
    for (let i = 0; i < 150; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        d: Math.random() + 1
      });
    }

    let angle = 0;
    function updateSnow() {
      angle += 0.01;
      flakes.forEach(f => {
        f.y += Math.cos(angle + f.d) + 1 + f.r / 2;
        f.x += Math.sin(angle) * 0.5;
        if (f.y > canvas.height) {
          f.y = 0;
          f.x = Math.random() * canvas.width;
        }
      });
    }

    function drawSnow() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "white";
      ctx.beginPath();
      flakes.forEach(f => {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      });
      ctx.fill();
      updateSnow();
    }

    const snowInterval = setInterval(drawSnow, 25);
    window.addEventListener("resize", resizeCanvas);

    const timeout = setTimeout(() => setShowContent(true), 800);

    // --- Audio ---
    audioRef.current = new Audio("/holiday-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;

    function startAudioOnFirstClick() {
      if (startedRef.current) return;
      startedRef.current = true;
      audioRef.current.play().catch(() => console.log("Автопроигрывание заблокировано"));
      window.removeEventListener("click", startAudioOnFirstClick);
    }
    window.addEventListener("click", startAudioOnFirstClick);

    return () => {
      clearInterval(snowInterval);
      clearTimeout(timeout);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("click", startAudioOnFirstClick);
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  function toggleTheme() {
    setTheme(prev => (prev === "night" ? "day" : "night"));
  }

  return (
    <div className={`App theme-${theme}`}>
      <canvas id="snow" />
      <div id="fog" className={theme === "day" ? "fog-day" : ""} />

      <Lights />
      <GiftsContainer />

      <button className="open-gift-btn" onClick={() => setIsGiftOpen(true)}>
        🎁 Открыть подарок
      </button>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "night" ? "☀️ День" : "🌙 Ночь"}
      </button>

      <Countdown />

      {showContent && (
        <div className="content">
          <h1>✨ С Новым Годом! ✨</h1>
          <p>Добро пожаловать на праздничный сайт</p>
        </div>
      )}

      <GiftModal
        open={isGiftOpen}
        onClose={() => setIsGiftOpen(false)}
        holidayAudio={audioRef.current}
      />
    </div>
  );
}

/* --- helper --- */
function shadeHexColor(color, percent) {
  const f = parseInt(color.slice(1), 16),
    t = percent < 0 ? 0 : 255,
    p = percent < 0 ? percent * -1 : percent,
    R = f >> 16,
    G = (f >> 8) & 0x00ff,
    B = f & 0x0000ff;
  return (
    '#' +
    (
      0x1000000 +
      (Math.round((t - R) * p) + R) * 0x10000 +
      (Math.round((t - G) * p) + G) * 0x100 +
      (Math.round((t - B) * p) + B)
    )
      .toString(16)
      .slice(1)
  );
}
