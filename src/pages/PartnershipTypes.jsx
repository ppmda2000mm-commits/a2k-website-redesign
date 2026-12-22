import SafeImage from "../components/common/SafeImage.jsx";
import PageHero from "../components/common/PageHero.jsx";
import Section from "../components/common/Section.jsx";
import ApplicationForm from "../components/partnership/ApplicationForm.jsx";
import content from "../partnershipContent.json";

export default function PartnershipTypes() {
  return (
    <div className="partnership-page">
      <PageHero title="Partnership Types" brand />
      <Section
        className="partnership-types grid gap-8 pb-10"
        aria-label="Partnership types"
      >
        {content.types.map(({ title, paragraphs, image }) => (
          <article
            key={title}
            className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(24px,5vw,72px)] overflow-hidden rounded-[14px] border border-line p-[clamp(20px,3vw,40px)] phone:grid-cols-1 phone:gap-[18px]"
          >
            <div className="flex items-center justify-center">
              <SafeImage
                className="h-auto w-[min(100%,340px)] object-contain phone:w-[min(100%,240px)]"
                src={`/images/${image}`}
                alt={title}
              />
            </div>
            <div>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => (
                <p className="m-0 [&+p]:mt-4" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </Section>
      <ApplicationForm />
    </div>
  );
}
