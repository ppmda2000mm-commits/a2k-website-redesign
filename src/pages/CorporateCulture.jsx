import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function CorporateCulture() {
  const values = [
    "We focus on making satisfied customers. Our success depends on it.",
    "We work with our team to be customer-centric, highly responsible, and driven to reach every possible positive way to satisfy our customers.",
    "We grow by listening to our customers’ needs and wants and providing perfect service accordingly.",
    "We respect and value clients from every background.",
    "Associates are highly expected to work with integrity, honesty and passion.",
  ];
  return (
    <>
      <PageHero
        title="A2000 Coporate Culture"
        subtitle="A Culture That Makes Us What We Are Today…. Since 1996"
        plain
      />
      <Section className="culture-content grid grid-cols-[1.05fr_.95fr] gap-[clamp(28px,6vw,76px)] items-center small-screen:grid-cols-[1fr]">
        <ul>
          {values.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
        <SafeImage
          loading="lazy"
          decoding="async"
          src="/images/culture.webp"
          alt="A2000 colleagues working together around a laptop"
        />
      </Section>
    </>
  );
}
