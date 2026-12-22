import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" />
      <Section>
        <p>
          The page you requested could not be found. Return to the{" "}
          <a
            className="text-link inline-flex items-center text-blue font-bold no-underline min-h-11 gap-2.5 mt-2"
            href="/"
          >
            A2000 homepage
          </a>
          .
        </p>
      </Section>
    </>
  );
}
