import {
  Percent,
  Laptop,
  Globe,
  Headset,
  Gem,
  Newspaper,
  User,
  Star,
  Megaphone,
} from "lucide-react";
import PageHero from "../components/common/PageHero.jsx";
import Section from "../components/common/Section.jsx";
import content from "../partnershipContent.json";

const benefitIcons = [
  Percent,
  Laptop,
  Globe,
  Headset,
  Gem,
  Newspaper,
  User,
  Star,
  Megaphone,
];

export default function PartnershipBenefits() {
  return (
    <div className="partnership-page">
      <PageHero title="Partnership Benefits" brand />
      <Section
        className="partnership-benefits grid grid-cols-[repeat(3,minmax(0,1fr))] gap-5 compact:grid-cols-2 phone:grid-cols-1 phone:gap-3.5"
        aria-label="Partnership benefits"
      >
        {content.benefits.map(({ title, description }, index) => {
          const Icon = benefitIcons[index];
          return (
            <article
              key={title}
              className="rounded-xl border border-line bg-white p-[clamp(22px,3vw,36px)] shadow-[0_8px_24px_#142d4b0a]"
            >
              <span className="mb-5 inline-flex h-13 w-13 items-center justify-center rounded-xl bg-pale text-teal">
                <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="mb-3! text-[1.3rem]">{title}</h2>
              <p className="m-0">{description}</p>
            </article>
          );
        })}
      </Section>
    </div>
  );
}
