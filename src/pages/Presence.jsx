import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function Presence() {
  return (
    <>
      <PageHero
        title="International Presence"
        subtitle="We are Growing..."
        plain
      />
      <Section className="presence-content grid grid-cols-[1fr_1fr] gap-[8%] items-center small-screen:grid-cols-[1fr] small-screen:gap-[25px]">
        <div>
          <h2 className="eyebrow">
            The World is Our Market… Starting Right Here in Asia
          </h2>
          <p>
            A2000 Solutions Pte Ltd aims to move our product globally, starting
            off with the ASEAN market:
          </p>
          <ul className="presence-list pl-[22px] text-muted">
            {[
              "Singapore (HQ)",
              "Philippines",
              "Myanmar",
              "India",
              "Indonesia",
              "Cambodia",
              "Malaysia",
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>By end of 2025, we will be in:</p>
          <ul className="presence-list pl-[22px] text-muted">
            {["Thailand", "Vietnam", "Laos"].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <SafeImage
          loading="lazy"
          decoding="async"
          src="/images/presence.png"
          alt="Map illustrating A2000’s presence across Asia"
        />
      </Section>
    </>
  );
}
