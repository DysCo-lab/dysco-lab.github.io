import { useEffect, useState } from "react";
import { sliderSlides } from "../data/labData";

const SECONDS = 5; // time each photo stays on screen

// Lab photos that slide on their own, with Previous / Next buttons. The timer
// starts afresh after a click, and waits while the mouse rests on the photo.
export default function ImageSlider() {
  const [{ idx, prev }, setView] = useState({ idx: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const n = sliderSlides.length;

  const move = (step: number) => setView((v) => ({ idx: (v.idx + step + n) % n, prev: v.idx }));

  useEffect(() => {
    if (paused || n < 2) return;
    const timer = window.setTimeout(() => move(1), SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [idx, paused, n]);

  // Position relative to the current photo, going the short way round, so that
  // the last photo is followed by the first without rewinding.
  const offset = (i: number) => {
    const d = (i - idx + n) % n;
    return d > n / 2 ? d - n : d;
  };

  return (
    <figure className="slider">
      <div
        className="slider-frame"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {sliderSlides.map((s, i) => (
          <img
            key={s.src}
            src={encodeURI(s.src)}
            alt={s.caption}
            aria-hidden={i !== idx}
            className={i === idx || i === prev ? "moving" : undefined}
            style={{ transform: `translateX(${offset(i) * 100}%)` }}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <figcaption>
        <span className="slider-caption">{sliderSlides[idx].caption}</span>
        <span>
          <button type="button" className="text-button" onClick={() => move(-1)}>
            Previous
          </button>
          {" | "}
          <button type="button" className="text-button" onClick={() => move(1)}>
            Next
          </button>
          {` (${idx + 1} of ${n})`}
        </span>
      </figcaption>
    </figure>
  );
}
