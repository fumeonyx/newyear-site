import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import Lights from "./Lights";
import Gift from "./Gift";
import GiftModal from "./GiftModal";
import FinalModal from "./FinalModal";
import StickersBar from "./StickersBar";
import CatchSnowGame from "./CatchSnowGame";
import StarsQuest from "./StarsQuest";
import MouseSnowTrail from "./MouseSnowTrail";
import { toPng } from "html-to-image";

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

function GiftsContainer({ stage }) {
  const [gifts, setGifts] = useState(
    Array.from({ length: 6 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -200,
      size: 52 + Math.random() * 18,
      color: ["#ff4b4b", "#6fc3ff", "#5ee4a6", "#c77bff"][(Math.random() * 4) | 0],
      spin: (Math.random() - 0.5) * 0.8,
    }))
  );

  useEffect(() => {
    const giftInterval = setInterval(() => {
      setGifts((prev) =>
        prev.map((g) => ({
          ...g,
          y: g.y + 1.6 + Math.random() * 2.2,
          x: g.x + Math.sin(g.y / 55) * 0.9,
          rot: (g.rot || 0) + g.spin,
        }))
      );
    }, 30);
    return () => clearInterval(giftInterval);
  }, []);

  return (
    <>
      {gifts.map((g, i) => (
        <Gift
          key={i}
          color={g.color}
          x={g.x}
          y={g.y}
          size={g.size}
          stage={stage}
          rotation={g.rot || 0}
        />
      ))}
    </>
  );
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function App() {
  const TOTAL_GIFTS = 5;

  const [showContent, setShowContent] = useState(false);
  const [theme, setTheme] = useState("night");

  const [autoTheme, setAutoTheme] = useState(() => {
    const raw = localStorage.getItem("ny_auto_theme");
    return raw ? raw === "true" : true;
  });

  const [openedGifts, setOpenedGifts] = useState(() => {
    const raw = localStorage.getItem("ny_opened_gifts");
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? Math.max(0, Math.min(TOTAL_GIFTS, n)) : 0;
  });

  const [stickers, setStickers] = useState(() => {
    const raw = localStorage.getItem("ny_stickers");
    try {
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Если прогресс 0 — очищаем стикеры, чтобы не "всплывали сами" из localStorage
  useEffect(() => {
    if (openedGifts === 0) {
      setStickers([]);
      localStorage.setItem("ny_stickers", JSON.stringify([]));
    }
  }, [openedGifts]);

  useEffect(() => {
    localStorage.setItem("ny_stickers", JSON.stringify(stickers));
  }, [stickers]);

  const wishes = useMemo(
    () => [
      "Пусть в новом году у тебя будет мощный заряд сил и уверенности!",
      "Пусть всё задуманное у тебя получится — спокойно, красиво и вовремя.",
      "Пусть удача будет на твоей стороне, а решения — точными.",
      "Пусть новый год принесёт тебе больше денег, свободы и приятных сюрпризов.",
      "Пусть рядом будут свои люди — те, с кем тебе легко и тепло.",
      "Пусть в твоём доме будет уют, а в голове — ясность и спокойствие.",
      "Пусть тебя ждут крутые возможности — и ты их не упустишь.",
      "Пусть этот год станет для тебя годом побед и приятных событий!",
      "Пусть каждый день приносит тебе маленький повод улыбнуться 🙂",
      "Пусть у тебя будет больше вдохновения и меньше лишнего стресса.",
      "Пусть здоровье будет крепким, сон — сладким, а настроение — стабильным.",
      "Пусть новые знакомства будут полезными, а старые — ещё ближе.",
      "Пусть ты будешь гордиться собой и тем, как ты двигаешься вперёд.",
      "Пусть в новом году у тебя появится дело, которое будет реально радовать.",
      "Пусть твои желания сбываются быстрее, чем ты успеешь их загадать ✨",
      "Пусть всё плохое останется позади, а впереди будет только рост.",
      "Пусть у тебя будет много впечатлений, живых эмоций и кайфовых моментов.",
      "Пусть тебе легко даются перемены — и они ведут к лучшему.",
      "Пусть в новом году ты станешь ещё сильнее и счастливее!",
      "Пусть у тебя будет много тепла, поддержки и приятных новостей.",
    ],
    []
  );

  const legendaryWishes = useMemo(
    () => [
      "ЛЕГЕНДАРНО: в новом году ты получишь шанс, который изменит всё к лучшему — и ты его используешь.",
      "ЛЕГЕНДАРНО: пусть твой талант начнёт приносить тебе кайф и результат.",
      "ЛЕГЕНДАРНО: пусть деньги приходят легче, чем ты ожидаешь — и остаются у тебя надолго.",
      "ЛЕГЕНДАРНО: пусть нужные люди появляются рядом в самый правильный момент.",
      "ЛЕГЕНДАРНО: пусть у тебя получится то, о чём ты давно мечтал — и ты будешь гордиться собой.",
      "ЛЕГЕНДАРНО: пусть один смелый шаг в этом году даст эффект, как будто ты сделал десять.",
      "ЛЕГЕНДАРНО: пусть в новом году ты заберёшь своё: уважение, деньги, любовь и спокойствие.",
      "ЛЕГЕНДАРНО: пусть год подарит тебе победу, о которой ты будешь вспоминать с улыбкой.",
    ],
    []
  );

  const [unusedNormal, setUnusedNormal] = useState(() => shuffle(wishes));
  const [unusedLegendary, setUnusedLegendary] = useState(() => shuffle(legendaryWishes));

  const [giftOpen, setGiftOpen] = useState(false);
  const [finalOpen, setFinalOpen] = useState(false);
  const [pendingFinal, setPendingFinal] = useState(false);

  const [gameOpen, setGameOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [currentWish, setCurrentWish] = useState("");
  const [rarity, setRarity] = useState("normal");
  const [superWish, setSuperWish] = useState("");

  const [musicVolume, setMusicVolume] = useState(() => {
    const raw = localStorage.getItem("ny_music_volume");
    const n = raw ? Number(raw) : 0.10;
    return Number.isFinite(n) ? Math.max(0, Math.min(0.5, n)) : 0.10;
  });

  const [musicEnabled, setMusicEnabled] = useState(() => {
    const raw = localStorage.getItem("ny_music_enabled");
    return raw ? raw === "true" : true;
  });

  const [snowAmount, setSnowAmount] = useState(() => {
    const raw = localStorage.getItem("ny_snow_amount");
    const n = raw ? Number(raw) : 220;
    return Number.isFinite(n) ? Math.max(0, Math.min(900, n)) : 220;
  });

  const [snowSpeed, setSnowSpeed] = useState(() => {
    const raw = localStorage.getItem("ny_snow_speed");
    const n = raw ? Number(raw) : 1.2;
    return Number.isFinite(n) ? Math.max(0.3, Math.min(4.0, n)) : 1.2;
  });

  const [fogStrength, setFogStrength] = useState(() => {
    const raw = localStorage.getItem("ny_fog_strength");
    const n = raw ? Number(raw) : 0.28;
    return Number.isFinite(n) ? Math.max(0, Math.min(0.85, n)) : 0.28;
  });

  const audioMain = useRef(null);
  const startedRef = useRef(false);
  const baseVolRef = useRef(musicVolume);

  // refs чтобы ползунки реально влияли на снег
  const snowAmountRef = useRef(snowAmount);
  const snowSpeedRef = useRef(snowSpeed);
  const flakesRef = useRef([]);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);

  // анти-даблклик для открытия подарка
  const openingRef = useRef(false);
  const lastOpenAtRef = useRef(0);

  const snowIntervalRef = useRef(null);
  const openGiftTimeoutRef = useRef(null);
  const snowBoostTimeoutRef = useRef(null);

  const legendaryStreakRef = useRef(0);
  const cardRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("ny_auto_theme", String(autoTheme));
  }, [autoTheme]);

  useEffect(() => {
    localStorage.setItem("ny_opened_gifts", String(openedGifts));
  }, [openedGifts]);

  useEffect(() => {
    localStorage.setItem("ny_music_volume", String(musicVolume));
    localStorage.setItem("ny_music_enabled", String(musicEnabled));
    localStorage.setItem("ny_snow_amount", String(snowAmount));
    localStorage.setItem("ny_snow_speed", String(snowSpeed));
    localStorage.setItem("ny_fog_strength", String(fogStrength));
  }, [musicVolume, musicEnabled, snowAmount, snowSpeed, fogStrength]);

  // авто-тема по времени
  useEffect(() => {
    const apply = () => {
      if (!autoTheme) return;
      const h = new Date().getHours();
      const isDay = h >= 7 && h < 19;
      setTheme(isDay ? "day" : "night");
    };
    apply();
    const t = setInterval(apply, 60_000);
    return () => clearInterval(t);
  }, [autoTheme]);

  // обновляем refs ползунков (чтобы draw видел актуальные значения)
  useEffect(() => {
    snowAmountRef.current = snowAmount;
    // пересоздаём снежинки при изменении количества
    const canvas = canvasRef.current;
    if (!canvas) return;
    flakesRef.current = makeFlakes(snowAmountRef.current, canvas.width, canvas.height);
  }, [snowAmount]);

  useEffect(() => {
    snowSpeedRef.current = snowSpeed;
  }, [snowSpeed]);

  // init snow + music (ОДИН раз)
  useEffect(() => {
    const canvas = document.getElementById("snow");
    const ctx = canvas.getContext("2d");
    canvasRef.current = canvas;
    ctxRef.current = ctx;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    flakesRef.current = makeFlakes(snowAmountRef.current, canvas.width, canvas.height);

    let angle = 0;

    const draw = () => {
      const c = canvasRef.current;
      const cctx = ctxRef.current;
      if (!c || !cctx) return;

      const sp = snowSpeedRef.current;

      angle += 0.01 * sp;
      cctx.clearRect(0, 0, c.width, c.height);
      cctx.beginPath();

      const flakes = flakesRef.current;
      for (const f of flakes) {
        f.y += (1.2 + Math.cos(angle + f.d)) * f.speed * sp;
        f.x += Math.sin(angle) * 0.55 * f.speed * sp;

        if (f.y > c.height) {
          f.y = 0;
          f.x = Math.random() * c.width;
        }

        cctx.moveTo(f.x, f.y);
        cctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }

      cctx.fillStyle = "rgba(255,255,255,0.92)";
      cctx.fill();
    };

    if (snowIntervalRef.current) clearInterval(snowIntervalRef.current);
    snowIntervalRef.current = setInterval(draw, 25);

    const onResize = () => {
      resize();
      flakesRef.current = makeFlakes(snowAmountRef.current, canvas.width, canvas.height);
    };
    window.addEventListener("resize", onResize);

    setTimeout(() => setShowContent(true), 700);

    audioMain.current = new Audio("/holiday-music.mp3");
    audioMain.current.loop = true;
    audioMain.current.volume = musicEnabled ? musicVolume : 0;

    const startOnClick = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      if (musicEnabled) audioMain.current?.play().catch(() => {});
      window.removeEventListener("click", startOnClick);
    };
    window.addEventListener("click", startOnClick);

    return () => {
      if (snowIntervalRef.current) clearInterval(snowIntervalRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", startOnClick);
      if (audioMain.current) audioMain.current.pause();
      if (openGiftTimeoutRef.current) clearTimeout(openGiftTimeoutRef.current);
      if (snowBoostTimeoutRef.current) clearTimeout(snowBoostTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    baseVolRef.current = musicVolume;
    if (!audioMain.current) return;

    if (!musicEnabled) {
      audioMain.current.pause();
      audioMain.current.volume = 0;
    } else {
      audioMain.current.volume = musicVolume;
      if (startedRef.current) audioMain.current.play().catch(() => {});
    }
  }, [musicEnabled, musicVolume]);

  function duckMusic() {
    if (!audioMain.current || !musicEnabled) return;
    audioMain.current.volume = Math.max(0.01, baseVolRef.current * 0.15);
  }

  function restoreMusic() {
    if (!audioMain.current || !musicEnabled) return;
    audioMain.current.volume = baseVolRef.current;
  }

  function playSfx(path, volume = 0.07) {
    const a = new Audio(path);
    a.volume = volume;
    a.play().catch(() => {});
    return a;
  }

  function awardSticker(kind) {
    const map = {
      superLegendary: "💫",
      legendary: "🌟",
      secret: "🗝️",
      bonus: "🎯",
      super: "🏆",
      normal: "🎁",
    };
    const sticker = map[kind] || "🎁";
    setStickers((prev) => {
      if (prev.length >= 6) return prev;
      return [...prev, sticker];
    });
  }

  function pickUniqueWish(isLegendary) {
    if (isLegendary && unusedLegendary.length > 0) {
      const [w, ...rest] = unusedLegendary;
      setUnusedLegendary(rest);
      return { wish: w, rarity: "legendary" };
    }
    if (unusedNormal.length > 0) {
      const [w, ...rest] = unusedNormal;
      setUnusedNormal(rest);
      return { wish: w, rarity: "normal" };
    }
    const newNormal = shuffle(wishes);
    setUnusedNormal(newNormal.slice(1));
    return { wish: newNormal[0], rarity: "normal" };
  }

  function startSnowBoost(mult = 2.2, extraSpeed = 0.9, ms = 10_000) {
    if (snowBoostTimeoutRef.current) clearTimeout(snowBoostTimeoutRef.current);

    const baseAmount = 220;
    const baseSpeed = 1.2;

    setSnowAmount(Math.min(900, Math.floor(baseAmount * mult)));
    setSnowSpeed(Math.min(4, baseSpeed + extraSpeed));

    snowBoostTimeoutRef.current = setTimeout(() => {
      setSnowAmount(baseAmount);
      setSnowSpeed(baseSpeed);
      snowBoostTimeoutRef.current = null;
    }, ms);
  }

  function openGift() {
    const now = Date.now();

    // анти-даблклик/тап
    if (openingRef.current) return;
    if (now - lastOpenAtRef.current < 350) return;

    // пока модалка/финал/игра открыты — не открываем новый подарок
    if (giftOpen || finalOpen || gameOpen) return;

    openingRef.current = true;
    lastOpenAtRef.current = now;
    setTimeout(() => {
      openingRef.current = false;
    }, 450);

    // если всё открыто — сразу финал
    if (openedGifts >= TOTAL_GIFTS) {
      setGiftOpen(false);
      setFinalOpen(true);
      return;
    }

    if (openGiftTimeoutRef.current) {
      clearTimeout(openGiftTimeoutRef.current);
      openGiftTimeoutRef.current = null;
    }

    const isLegendaryRoll = Math.random() < 0.15;
    const picked = pickUniqueWish(isLegendaryRoll);

    if (picked.rarity === "legendary") legendaryStreakRef.current += 1;
    else legendaryStreakRef.current = 0;

    let finalRarity = picked.rarity;
    let finalWish = picked.wish;

    if (legendaryStreakRef.current >= 2) {
      finalRarity = "superLegendary";
      finalWish =
        "💫 СУПЕР-ЛЕГЕНДА: Ты собрал комбо! Пусть в этом году у тебя будет прорыв, деньги и спокойствие одновременно.";
      startSnowBoost(3.1, 1.4, 10_000);
      awardSticker("superLegendary");
    } else if (picked.rarity === "legendary") {
      startSnowBoost(2.2, 0.9, 10_000);
      awardSticker("legendary");
    } else {
      awardSticker("normal");
    }

    setCurrentWish(finalWish);
    setRarity(finalRarity);

    setOpenedGifts((prev) => {
      const next = Math.min(TOTAL_GIFTS, prev + 1);
      if (next === TOTAL_GIFTS) setPendingFinal(true);
      return next;
    });

    duckMusic();

    // open.mp3 → потом модалка (ОТКРЫВАЕМ ТОЛЬКО ОДИН РАЗ)
    let opened = false;
    const openOnce = () => {
      if (opened) return;
      opened = true;
      setGiftOpen(true);
    };

    const openSfx = playSfx("/open.mp3", 0.06);
    openSfx.onended = openOnce;

    // fallback если звук не проигрался
    openGiftTimeoutRef.current = setTimeout(openOnce, 900);
  }

  function closeGift() {
    setGiftOpen(false);
    restoreMusic();

    // чтобы клик по закрытию не открывал сразу новый подарок
    openingRef.current = true;
    setTimeout(() => {
      openingRef.current = false;
    }, 280);

    if (pendingFinal) {
      setPendingFinal(false);
      setSuperWish(
        "🏆 СУПЕР-РЕДКОЕ: Ты собрал все пожелания! Пусть этот год даст тебе прорыв, спокойствие и большое счастье ✨"
      );
      awardSticker("super");

      setTimeout(() => {
        setGiftOpen(false);
        setFinalOpen(true);
      }, 250);
    }
  }

  function closeFinal() {
    setFinalOpen(false);
    setGiftOpen(false);
    restoreMusic();
  }

  function resetProgress() {
    if (openGiftTimeoutRef.current) {
      clearTimeout(openGiftTimeoutRef.current);
      openGiftTimeoutRef.current = null;
    }
    if (snowBoostTimeoutRef.current) {
      clearTimeout(snowBoostTimeoutRef.current);
      snowBoostTimeoutRef.current = null;
    }
    legendaryStreakRef.current = 0;

    setGiftOpen(false);
    setFinalOpen(false);
    setPendingFinal(false);
    setGameOpen(false);
    setSettingsOpen(false);

    setCurrentWish("");
    setRarity("normal");
    setSuperWish("");

    setOpenedGifts(0);
    localStorage.setItem("ny_opened_gifts", "0");

    setUnusedNormal(shuffle(wishes));
    setUnusedLegendary(shuffle(legendaryWishes));

    setStickers([]);
    localStorage.setItem("ny_stickers", JSON.stringify([]));

    restoreMusic();
  }

  async function makeCard() {
    try {
      playSfx("/camera.mp3", 0.10);
      const node = cardRef.current;
      if (!node) return;

      const wasOpen = settingsOpen;
      if (wasOpen) setSettingsOpen(false);
      await new Promise((r) => setTimeout(r, 80));

      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: theme === "night" ? "#05163b" : "#e0f7ff",
      });

      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "newyear-card.png";
      a.click();

      if (wasOpen) setSettingsOpen(true);
    } catch (e) {
      console.log(e);
      alert("Не получилось сделать скрин. Проверь, что установлен пакет html-to-image.");
    }
  }

  // если перезагрузилась на 5/5 — финальное пожелание подготовим
  useEffect(() => {
    if (openedGifts === TOTAL_GIFTS && !superWish) {
      setSuperWish(
        "🏆 СУПЕР-РЕДКОЕ: Ты собрал все пожелания! Пусть этот год даст тебе прорыв, спокойствие и большое счастье ✨"
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedGifts]);

  const fogOpacity = theme === "day" ? Math.max(0, fogStrength * 0.45) : fogStrength;
  const giftStage = openedGifts >= 5 ? 4 : openedGifts >= 3 ? 3 : openedGifts >= 1 ? 1 : 0;

  return (
    <div className={`App theme-${theme}`} ref={cardRef}>
      <canvas id="snow" />
      <div id="fog" style={{ opacity: fogOpacity }} />

      {/* снежный след */}
      <MouseSnowTrail theme={theme} />

      {/* звёзды-квест */}
      <StarsQuest
        theme={theme}
        onComplete={() => {
          setGameOpen(false);
          setFinalOpen(false);

          setRarity("secret");
          setCurrentWish("🗝️ Секрет найден! Ты очень внимательный — пусть удача будет с тобой весь год!");
          duckMusic();
          awardSticker("secret");

          let opened = false;
          const openOnce = () => {
            if (opened) return;
            opened = true;
            setGiftOpen(true);
          };

          const openSfx = playSfx("/open.mp3", 0.06);
          openSfx.onended = openOnce;
          if (openGiftTimeoutRef.current) clearTimeout(openGiftTimeoutRef.current);
          openGiftTimeoutRef.current = setTimeout(openOnce, 900);
        }}
      />

      <Lights />
      <GiftsContainer stage={giftStage} />

      {/* Верх справа */}
      <div className="top-right">
        <button className="photo-btn" onClick={makeCard}>
          📸 Открытка
        </button>
        <button className="settings-btn" onClick={() => setSettingsOpen((v) => !v)}>
          ⚙️
        </button>
      </div>

      {/* Низ справа */}
      <div className="right-stack">
        <button
          className="game-btn"
          onClick={() => {
            setGiftOpen(false);
            setFinalOpen(false);
            setSettingsOpen(false);
            setGameOpen(true);
          }}
        >
          ❄️ Поймай снежинку
        </button>
      </div>

      {/* Настройки */}
      {settingsOpen && (
        <div className="settings-panel">
          <h3>Настройки</h3>

          <div className="settings-row">
            <label>Авто-тема по времени</label>
            <div className="toggle-row">
              <button className={`pill ${autoTheme ? "on" : ""}`} onClick={() => setAutoTheme(true)}>
                ON
              </button>
              <button className={`pill ${!autoTheme ? "on" : ""}`} onClick={() => setAutoTheme(false)}>
                OFF
              </button>
            </div>
          </div>

          <div className="settings-row">
            <label>Тема</label>
            <div className="toggle-row">
              <button
                className={`pill ${theme === "day" ? "on" : ""}`}
                onClick={() => {
                  setAutoTheme(false);
                  setTheme("day");
                }}
              >
                ☀️ День
              </button>
              <button
                className={`pill ${theme === "night" ? "on" : ""}`}
                onClick={() => {
                  setAutoTheme(false);
                  setTheme("night");
                }}
              >
                🌙 Ночь
              </button>
            </div>
          </div>

          <div className="settings-row">
            <label>Музыка</label>
            <div className="toggle-row">
              <button className={`pill ${musicEnabled ? "on" : ""}`} onClick={() => setMusicEnabled(true)}>
                ▶️ Play
              </button>
              <button className={`pill ${!musicEnabled ? "on" : ""}`} onClick={() => setMusicEnabled(false)}>
                ⏸ Pause
              </button>
            </div>
          </div>

          <div className="settings-row">
            <label>Громкость: {musicVolume.toFixed(2)}</label>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={musicVolume}
              onChange={(e) => setMusicVolume(Number(e.target.value))}
            />
          </div>

          <hr className="hr" />

          <div className="settings-row">
            <label>Снег: {snowAmount}</label>
            <input
              type="range"
              min="0"
              max="900"
              value={snowAmount}
              onChange={(e) => setSnowAmount(Number(e.target.value))}
            />
          </div>

          <div className="settings-row">
            <label>Скорость: {snowSpeed.toFixed(1)}×</label>
            <input
              type="range"
              min="0.3"
              max="4"
              step="0.1"
              value={snowSpeed}
              onChange={(e) => setSnowSpeed(Number(e.target.value))}
            />
          </div>

          <div className="settings-row">
            <label>Туман: {fogStrength.toFixed(2)}</label>
            <input
              type="range"
              min="0"
              max="0.85"
              step="0.01"
              value={fogStrength}
              onChange={(e) => setFogStrength(Number(e.target.value))}
            />
          </div>

          <div className="settings-footer">
            <button onClick={resetProgress}>Сбросить прогресс</button>
          </div>
        </div>
      )}

      <Countdown />

      {showContent && (
        <div className="content">
          <h1>✨ С Новым Годом! ✨</h1>
          <p>Добро пожаловать на праздничный сайт</p>

          <div className="content-actions">
            <button
              className="open-gift-btn"
              onClick={openGift}
              disabled={giftOpen || finalOpen || gameOpen}
              style={{
                opacity: giftOpen || finalOpen || gameOpen ? 0.6 : 1,
                pointerEvents: giftOpen || finalOpen || gameOpen ? "none" : "auto",
              }}
            >
              {openedGifts >= TOTAL_GIFTS ? "🏆 Открыть финал" : "🎁 Открыть подарок"}
            </button>
          </div>

          <div className="gift-progress">
            Открыто подарков: <b>{openedGifts}</b> / {TOTAL_GIFTS}
          </div>

          {openedGifts > 0 && (
            <div className="stickers-wrap">
              <StickersBar stickers={stickers} max={6} />
            </div>
          )}
        </div>
      )}

      <GiftModal open={giftOpen} onClose={closeGift} wish={currentWish} rarity={rarity} />

      <FinalModal open={finalOpen} onClose={closeFinal} onReset={resetProgress} superWish={superWish} />

      <CatchSnowGame
        open={gameOpen}
        theme={theme}
        onClose={() => setGameOpen(false)}
        onWin={() => {
          setGameOpen(false);

          setRarity("bonus");
          setCurrentWish("🎯 Бонус! Ты поймал снежинку — пусть в новом году у тебя будет больше удачи и лёгкости!");
          duckMusic();
          awardSticker("bonus");

          let opened = false;
          const openOnce = () => {
            if (opened) return;
            opened = true;
            setGiftOpen(true);
          };

          const openSfx = playSfx("/open.mp3", 0.06);
          openSfx.onended = openOnce;
          if (openGiftTimeoutRef.current) clearTimeout(openGiftTimeoutRef.current);
          openGiftTimeoutRef.current = setTimeout(openOnce, 900);
        }}
      />

      {/* Комета */}
      <Comet />
    </div>
  );
}

function makeFlakes(amount, w, h) {
  return Array.from({ length: amount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 3.2,
    d: Math.random() + 1,
    speed: 0.7 + Math.random() * 1.6,
  }));
}

function Comet() {
  const [key, setKey] = useState(0);

  useEffect(() => {
    let timeoutId;
    const schedule = () => {
      const ms = 20000 + Math.random() * 20000; // 20–40 сек
      timeoutId = setTimeout(() => {
        setKey((k) => k + 1);
        schedule();
      }, ms);
    };
    schedule();
    return () => clearTimeout(timeoutId);
  }, []);

  if (key === 0) return null;
  return <div key={key} className="comet" aria-hidden />;
}
