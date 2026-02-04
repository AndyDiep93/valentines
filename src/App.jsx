import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [answer, setAnswer] = useState(null);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const areaRef = useRef(null);
  const noBtnRef = useRef(null);

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const placeNo = (mode = "random") => {
    const area = areaRef.current;
    const noBtn = noBtnRef.current;
    if (!area || !noBtn) return;

    const rect = area.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const pad = 14;

    const maxX = rect.width - btnRect.width - pad;
    const maxY = rect.height - btnRect.height - pad;

    // default: start near center-ish so it doesn't look "lost"
    let x = rect.width * 0.55 - btnRect.width / 2;
    let y = rect.height * 0.45 - btnRect.height / 2;

    if (mode === "random") {
      x = Math.random() * (maxX - pad) + pad;
      // bias Y toward the middle/lower half so it looks better
      const yMin = rect.height * 0.22;
      const yMax = rect.height * 0.72;
      y = Math.random() * (yMax - yMin) + yMin;
    }

    x = clamp(x, pad, maxX);
    y = clamp(y, pad, maxY);

    setNoPos({ x, y });
  };

  useLayoutEffect(() => {
    requestAnimationFrame(() => placeNo("center"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleResize = () => placeNo("center");
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    setAnswer(null);
    requestAnimationFrame(() => placeNo("center"));
  };

  return (
    <div className="page">
      <main className="card" aria-live="polite">
        <h1 className="title">Will you be my Valentine? 💘</h1>

        <img
          className="gif"
          src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
          alt="Cute hearts animation"
          loading="lazy"
        />

        {answer === null ? (
          <>
            <p className="subtitle">Be honest… but choose wisely 😇</p>

            <section ref={areaRef} className="playArea" aria-label="Buttons area">
              <button className="btn yes" onClick={() => setAnswer("yes")} type="button">
                Yes 💕
              </button>

              <button
                ref={noBtnRef}
                className="btn no"
                type="button"
                style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
                onMouseEnter={() => placeNo("random")}
                onFocus={() => placeNo("random")}
                onClick={() => placeNo("random")}
              >
                No 🙈
              </button>

              <p className="hint">Tip: Try hovering “No” 😈</p>
            </section>
          </>
        ) : (
          <>
            <h2 className="big">{answer === "yes" ? "YAY!!! 🥰💖" : "Aww… 😢"}</h2>
            <p className="subtitle">
              {answer === "yes" ? "Best decision ever 😌" : "Okay okay… I’ll ask again 😅"}
            </p>

            <div className="actions">
              <button className="btn again" onClick={reset} type="button">
                Ask again 🔁
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="footer">Made with love 💌</footer>
    </div>
  );
}
