"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icon";

const slides = [
  {
    photo: "nine",
    tag: "Basel, Schweiz  •  Seit 2025",
    first: "SC Bebbi",
    second: "United",
    cta: "Unsere Teams",
    href: "/teams",
  },
  {
    photo: "team",
    tag: "Unser Verein",
    first: "Das sind",
    second: "wir",
    cta: "Zum Verein",
    href: "#verein",
  },
  {
    photo: "field",
    tag: "Bebbi Academy",
    first: "Trainiere",
    second: "mit uns",
    cta: "Zur Academy",
    href: "/academy",
  },
];
export function Hero() {
  const [index, select] = useState(0);
  const touch = useRef<number | null>(null);
  const slide = slides[index];
  function next(delta: number) {
    select((i) => (i + slides.length + delta) % slides.length);
  }
  return (
    <section
      className="hero"
      id="startseite"
      aria-label="Vereinsbilder"
      aria-roledescription="Karussell"
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 65) next(dx > 0 ? -1 : 1);
        touch.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") next(-1);
        if (e.key === "ArrowRight") next(1);
      }}
    >
      {slides.map((s, i) => (
        <Image
          className={"scene " + s.photo + (index === i ? " selected" : "")}
          key={s.photo}
          fill
          unoptimized
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          src={"/club/" + s.photo + ".webp"}
          alt=""
        />
      ))}
      <div className="wrap heroInner">
        <div className="heroCopy" aria-live="polite" aria-atomic="true">
          <div className="eyebrow">
            <i />
            {slide.tag}
          </div>
          <h1 key={index}>
            <span>{slide.first}</span> <span>{slide.second}</span>
          </h1>
          <div className="actions">
            <Link className="action" href={slide.href}>
              {slide.cta}
              <Icon name="arrowRight" />
            </Link>
            <Link href="#matchcenter" className="action ghost">
              <Icon name="calendar" />
              Matchcenter
            </Link>
          </div>
        </div>
        <div className="slideBar">
          <div className="steps">
            <b>0{index + 1}</b>
            {slides.map((s, i) => (
              <button
                key={s.photo}
                aria-pressed={index === i}
                aria-label={s.first + " " + s.second}
                onClick={() => select(i)}
              />
            ))}
            <span>03</span>
          </div>
          <div className="arrows">
            <button aria-label="Vorheriges Bild" onClick={() => next(-1)}>
              <Icon name="arrowRight" />
            </button>
            <button aria-label="Nächstes Bild" onClick={() => next(1)}>
              <Icon name="arrowRight" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
