import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";
import { doItems } from "../data/company.js";

export default function WhatWeDo() {
  const imageDescriptions = [
    "Illustration for helping customers grow their business",
    "Illustration for productivity and collaboration",
    "Illustration for technology services for SMEs",
    "Illustration for flexible work",
    "Illustration for secure business systems",
  ];
  return (
    <>
      <PageHero
        title="What Does A2000 Do?"
        subtitle="With Our Products and Services, We Help SMEs Digitalize… Globally"
        plain
      />
      <Section className="do-list">
        {doItems.map(([t, b], i) => (
          <article
            className={`do-row grid grid-cols-[1fr_1fr] gap-[8%] items-center border-b border-b-line small-screen:grid-cols-[1fr] small-screen:gap-3 p-[clamp(32px,5vw,60px)_0] border-[#e3ebf0] ${i % 2 ? "reverse" : ""}`}
            key={t}
          >
            <SafeImage
              loading="lazy"
              decoding="async"
              src={`/images/do-${i + 1}.webp`}
              alt={imageDescriptions[i]}
            />
            <div>
              <h2>{t}</h2>
              <p>{b}</p>
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}
