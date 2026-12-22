import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function Leadership() {
  return (
    <>
      <PageHero
        title="Leadership Team"
        subtitle="Functional, Agile & Designed For Continuity"
        plain
      />
      <Section className="leadership-visuals grid grid-cols-[1fr_1fr] gap-[25px] items-start small-screen:grid-cols-[1fr] small-screen:gap-[17px]">
        <a href="/images/leadership-1.webp" target="_blank" rel="noopener noreferrer">
          <SafeImage
            loading="lazy"
            decoding="async"
            src="/images/leadership-1.webp"
            alt="Directors James Lee and Margaret Lim"
          />
        </a>
        <a href="/images/leadership-2.webp" target="_blank" rel="noopener noreferrer">
          <SafeImage
            loading="lazy"
            decoding="async"
            src="/images/leadership-2.webp"
            alt="A2000 team members and leadership roles"
          />
        </a>
      </Section>
    </>
  );
}
