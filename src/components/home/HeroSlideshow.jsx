import SafeImage from "../common/SafeImage.jsx";
import Button from "../common/Button.jsx";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { slides } from "../../data/home.js";

export default function HeroSlideshow() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(
      () => setSlide((n) => (n + 1) % slides.length),
      5000,
    );
    return () => window.clearTimeout(timer);
  }, [paused, slide]);
  const go = (n) => setSlide((n + slides.length) % slides.length);
  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="A2000 news and highlights"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(slide - 1);
        if (e.key === "ArrowRight") go(slide + 1);
      }}
    >
      <h1 className="visually-hidden">
        Empowering Businesses Through Innovation
      </h1>
      {slides.map((s, i) => (
        <div
          className={`hero-slide ${slide === i ? "active" : ""}`}
          key={s.title}
          aria-hidden={slide !== i}
          inert={slide !== i}
        >
          <div className="hero-copy">
            <p className="hero-main-title" aria-hidden="true">
              Empowering Businesses Through Innovation
            </p>
            <h2 className="hero-news-title">{s.title}</h2>
            <p className="hero-tagline">
              Your Trusted Partner in Enterprise Software Solutions for
              Sustainable Growth
            </p>
            {s.action && (
              <Button
                variant="light"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.action}
                <span aria-hidden="true">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Button>
            )}
          </div>
          <SafeImage
            fallback={false}
            className="hero-visual"
            src={`/images/hero-${i + 1}.webp`}
            alt=""
            aria-hidden="true"
          />
        </div>
      ))}
      <div className="slider-controls">
        <button
          className="slider-arrow"
          aria-label="Previous slide"
          onClick={() => go(slide - 1)}
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <div className="slider-dots" aria-label="Choose slide">
          {slides.map((s, i) => (
            <button
              key={s.title}
              className={slide === i ? "selected" : ""}
              aria-label={`Show slide ${i + 1}: ${s.title}`}
              aria-current={slide === i ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          className="slider-arrow"
          aria-label="Next slide"
          onClick={() => go(slide + 1)}
        >
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        <button
          className="slider-pause"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}
