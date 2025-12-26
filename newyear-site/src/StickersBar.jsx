import React from "react";
import "./StickersBar.css";

export default function StickersBar({ stickers = [], max = 6 }) {
  const slots = Array.from({ length: max }, (_, i) => stickers[i] || "·");
  return (
    <div className="stickers-bar" aria-label="Наклейки">
      {slots.map((s, i) => (
        <div key={i} className={`sticker ${s === "·" ? "empty" : ""}`}>
          {s}
        </div>
      ))}
    </div>
  );
}
