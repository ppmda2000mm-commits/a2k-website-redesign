import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function ProductEvolution() {
  return (
    <>
      <PageHero title="Product Evolution" plain />
      <Section className="product-evolution pt-[58px] small-screen:pt-[38px]">
        <a
          href="/images/evolution.webp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View product evolution timeline at full size"
        >
          <SafeImage
            loading="lazy"
            decoding="async"
            src="/images/evolution.webp"
            alt="Timeline of A2000 product evolution from 1996 to 2024"
          />
        </a>
      </Section>
    </>
  );
}
