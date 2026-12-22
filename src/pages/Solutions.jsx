import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";
import { ArrowUpRight } from "lucide-react";
import { solutionCards } from "../data/solutions.js";

export default function Solutions() {
  return (
    <>
      <PageHero title="Solutions" brand />
      <Section className="solutions-grid grid grid-cols-[repeat(2,1fr)] gap-5 small-screen:grid-cols-[1fr_1fr] small-screen:gap-3 small-phone:grid-cols-[1fr]">
        {solutionCards.map(([title, body, img, link]) => (
          <article
            className="solution-card border border-line overflow-hidden grid grid-cols-[.75fr_1.25fr] items-center p-5 gap-[18px] small-screen:grid-cols-[1fr] small-screen:p-[15px] small-screen:gap-1 small-phone:grid-cols-[.7fr_1.3fr] rounded-xl border-[#e1eaf0]"
            key={title}
          >
            <SafeImage
              loading="lazy"
              decoding="async"
              src={`/images/${img}`}
              alt=""
            />
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
              <a
                className="text-link inline-flex items-center text-blue font-bold no-underline min-h-11 gap-2.5 mt-2"
                href={link}
              >
                Learn More{" "}
                <span aria-hidden="true">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}
