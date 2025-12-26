import { useEffect, useMemo, useState } from "react";
import "./Lights.css";

const COLORS = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"];

function createIds(count) {
  return Array.from({ length: Math.max(0, count) }, () =>
    (Math.random() + 1).toString(36).substring(7)
  );
}

export default function Lights() {
  const [spacing, setSpacing] = useState(() => (window.innerWidth < 480 ? 48 : 64));
  const [cols, setCols] = useState([]);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const onResize = () => {
      const sp = window.innerWidth < 480 ? 48 : 64;
      setSpacing(sp);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    // обновляем css-var, чтобы Lights.css работал как в CodePen
    document.body.style.setProperty("--spacing", `${spacing}px`);
    document.body.style.setProperty("--socket-spacing", spacing < 64 ? "7px" : "9px");
    document.body.style.setProperty("--bulb-size", spacing < 64 ? "16px" : "18px");

    const update = () => {
      setCols(createIds(Math.floor(window.innerWidth / spacing)));
      setRows(createIds(Math.floor(window.innerHeight / spacing) - 1));
    };
    window.addEventListener("resize", update);
    update();
    return () => window.removeEventListener("resize", update);
  }, [spacing]);

  const colors = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => COLORS[i % COLORS.length]);
  }, []);

  useEffect(() => {
    // раздадим цвета как в codepen (css vars)
    colors.forEach((col, i) => {
      document.body.style.setProperty(`--color-${i + 1}`, col);
    });
  }, [colors]);

  return (
    <>
      {/* TOP */}
      <LightGroup items={cols} orientation="row" position="start" />
      {/* RIGHT */}
      <LightGroup items={rows} orientation="col" position="end" />
      {/* BOTTOM */}
      <LightGroup items={cols} orientation="row" position="end" />
      {/* LEFT */}
      <LightGroup items={rows} orientation="col" position="start" />
    </>
  );
}

function LightGroup({ items = [], orientation = "row", position = "start" }) {
  return (
    <div className={`light-group ${orientation} ${position}`} aria-hidden>
      {items.map((id, idx) => (
        <div key={id} className="container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="wire">
            <path fill="none" stroke="#294b29" strokeWidth="2" d="M0,32 Q32,64 64,32" />
          </svg>
          <div className="socket" />
          <div
            className={`bulb b${(idx % 5) + 1}`}
            style={{ animationDelay: `${(idx % 5) * -0.6}s` }}
          />
        </div>
      ))}
    </div>
  );
}
