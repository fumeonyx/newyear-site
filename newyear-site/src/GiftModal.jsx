import React, { useEffect, useMemo, useRef, useState } from "react";
import "./GiftModal.css";

export default function GiftModal({ open, onClose, wish, rarity = "normal" }) {
  const audioRef = useRef(null);

  const bonusImagesAll = useMemo(
    () => Array.from({ length: 6 }, (_, i) => `/bonus/${i + 1}.png`),
    []
  );

  const [bonusImages, setBonusImages] = useState([]);
  const [zoomSrc, setZoomSrc] = useState("");

  // чтобы обработчик клавиш видел актуальный zoomSrc, но не перезапускал эффект
  const zoomRef = useRef("");
  useEffect(() => {
    zoomRef.current = zoomSrc;
  }, [zoomSrc]);

  // 1) Эффект ТОЛЬКО на open/rarity — без zoomSrc
  useEffect(() => {
    if (!open) return;

    // 3 рандомных картинки
    const shuffled = [...bonusImagesAll].sort(() => Math.random() - 0.5);
    setBonusImages(shuffled.slice(0, 3));

    // сброс зума при открытии
    setZoomSrc("");

    // ✅ обычный подарок без jingle
    let src = null;
    let vol = 0.06;

    if (rarity === "legendary") { src = "/legendary.mp3"; vol = 0.05; }
    if (rarity === "superLegendary") { src = "/legendary.mp3"; vol = 0.05; }
    if (rarity === "secret") { src = "/secret.mp3"; vol = 0.05; }
    if (rarity === "bonus") { src = "/bonus.mp3"; vol = 0.05; }
    if (rarity === "super") { src = "/bonus.mp3"; vol = 0.05; }

    if (src) {
      const a = new Audio(src);
      a.volume = vol;
      a.play().catch(() => {});
      audioRef.current = a;
    }

    const onKey = (e) => {
      if (e.key !== "Escape") return;

      // сначала закрываем zoom, если открыт
      if (zoomRef.current) {
        setZoomSrc("");
        return;
      }
      onClose();
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [open, rarity, onClose, bonusImagesAll]);

  if (!open) return null;

  const title =
    rarity === "superLegendary" ? "💫 СУПЕР-ЛЕГЕНДА! 💫"
    : rarity === "legendary" ? "🌟 ЛЕГЕНДАРНЫЙ ПОДАРОК! 🌟"
    : rarity === "secret" ? "✨ СЕКРЕТНЫЙ ПОДАРОК! ✨"
    : rarity === "bonus" ? "🎯 БОНУС! 🎯"
    : rarity === "super" ? "🏆 СУПЕР-БОНУС! 🏆"
    : "🎉 Поздравляю! 🎉";

  const showBonusBlock = rarity === "bonus" || rarity === "super";

  return (
    <div
      className="gift-modal-backdrop"
      onClick={() => {
        // клик по фону: если открыт zoom — закрываем только zoom,
        // иначе закрываем модалку
        if (zoomRef.current) setZoomSrc("");
        else onClose();
      }}
    >
      <div
        className={`gift-modal-content ${rarity}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{title}</h2>
        <p>{wish}</p>

        {showBonusBlock && (
          <div className="bonus-pics">
            {bonusImages.map((src) => (
              <button
                key={src}
                className="bonus-pic-btn"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomSrc(src);
                }}
              >
                <img src={src} alt="" draggable={false} />
              </button>
            ))}
          </div>
        )}

        {(rarity === "legendary" || rarity === "superLegendary") && (
          <div className="legendary-glow" aria-hidden>✨✨✨</div>
        )}

        <button onClick={onClose}>Закрыть</button>

        {zoomSrc && (
          <div
            className="zoom-backdrop"
            onClick={(e) => {
              e.stopPropagation();
              setZoomSrc("");
            }}
          >
            <img
              className="zoom-img"
              src={zoomSrc}
              alt=""
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}
