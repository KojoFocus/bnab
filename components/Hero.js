"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LINES, photo } from "@/components/content";
import { IconPause, IconPlay } from "@/components/icons";

/* mi.com runs its indicator fill for 5s, so the slide holds for 5s. */
const AUTO_MS = 5000;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef(null);

  /* Honour the OS setting: no auto-advance when reduced motion is requested. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    clearInterval(timerRef.current);
    if (!playing) return undefined;
    timerRef.current = setInterval(
      () => setCurrent((prev) => (prev + 1) % LINES.length),
      AUTO_MS
    );
    return () => clearInterval(timerRef.current);
  }, [playing, current]);

  const goTo = useCallback((index) => {
    setCurrent((index + LINES.length) % LINES.length);
  }, []);

  const slide = LINES[current];

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Service lines">
      {/* Photographs sit in their own column to the right of the copy, stay
          mounted, and cross-fade. Both load up front — a lazy slide would
          flash empty on the first rotation. */}
      <div className="hero__media">
        {LINES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.label}
            className={`hero__bg${i === current ? " hero__bg--active" : ""}`}
            {...photo(s.photo)}
            alt=""
          />
        ))}
        <div className="hero__feather" />
      </div>

      {/* Copy is rendered for the current slide only — cross-fading two
          headlines in the same position ghosted. Keyed so it re-enters. */}
      <div className="hero__content">
        <div className="hero__info" key={current}>
          <div className="hero__info-upper">
            <h1 className="hero__name">{slide.label}</h1>
            <p className="hero__tagline">{slide.tagline}</p>
            <p className="hero__detail">{slide.detail}</p>
          </div>
          <div>
            <Link href={`/${slide.slug}`} className="btn">
              More on {slide.label.toLowerCase()}
            </Link>
          </div>
        </div>
      </div>

      <div className="hero__controller">
        {LINES.map((s, i) => (
          <button
            type="button"
            key={s.label}
            className={`hero__indicator${
              i === current ? " hero__indicator--active" : ""
            }${i === current && playing ? " hero__indicator--running" : ""}`}
            aria-label={`Go to slide ${i + 1}: ${s.label}`}
            aria-current={i === current}
            onClick={() => goTo(i)}
          >
            {/* keyed so the fill animation restarts on every slide change */}
            <span key={`${i}-${current}-${playing}`} />
          </button>
        ))}
        <button
          type="button"
          className="hero__playpause"
          aria-label={playing ? "Pause carousel" : "Play carousel"}
          onClick={() => setPlaying((v) => !v)}
        >
          {playing ? <IconPause /> : <IconPlay />}
        </button>
      </div>
    </section>
  );
}
