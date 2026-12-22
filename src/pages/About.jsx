import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";
import AboutIcon from "../components/about/AboutIcon.jsx";
import { aboutWhyIconByTitle, cornerstoneIconByTitle } from "../data/about.js";
import RegionalOfficeMap from "../components/about/RegionalOfficeMap.jsx";
import ErrorBoundary from "../components/common/ErrorBoundary.jsx";

export default function About() {
  return (
    <>
      <PageHero title="A2000 - We Are About Solutions" plain />
      <Section className="about-intro grid grid-cols-[.7fr_1.3fr] gap-[10%] items-center small-screen:grid-cols-[1fr] small-screen:gap-[25px]">
        <div className="experience-number flex flex-col items-start text-navy small-screen:items-center">
          <strong>28</strong>
          <span>YEARS OF EXPERIENCE</span>
          <small>A2000 – SINCE 1996</small>
        </div>
        <div>
          <p>
            A2000 Solutions Pte. Ltd. is a Singapore-based enterprise software
            development company with over 28 years of experience in the
            industry. Specializing in integrated business management solutions,
            A2000 serves a wide range of industries by offering systems that
            support financial management, E-commerce operations, data analytics,
            mobile workforce enablement, sales and distribution management,
            point-of-sale functionality, and inventory and warehouse control.
          </p>
          <p>
            With a strong emphasis on innovation and operational efficiency,
            A2000 Solutions is committed to simplifying complex processes,
            empowering teams, and enabling businesses to stay agile in a rapidly
            evolving digital economy.
          </p>
        </div>
      </Section>
      <Section className="region-section grid grid-cols-[1fr_1fr] gap-[10%] items-center border-t border-t-line small-screen:grid-cols-[1fr] small-screen:gap-[25px] region-text-only">
        <div>
          <h2>Offices Around the Asian Region</h2>
          <p>
            A2000 is a Singapore-based cloud software provider with a regional
            presence in Singapore, Malaysia, Philippines, India, Myanmar and
            Cambodia.
          </p>
        </div>
        <ErrorBoundary fallback={
          <div role="status">
            <p>The interactive map is temporarily unavailable.</p>
            <a className="text-blue underline" href="/international-presence/">
              View our international presence
            </a>
          </div>
        }>
          <RegionalOfficeMap />
        </ErrorBoundary>
      </Section>
      <Section className="why-section pt-[clamp(78px,8vw,112px)] pb-[clamp(88px,9vw,124px)]">
        <div className="section-heading text-center max-w-[750px] m-[0_auto_45px] mb-10">
          <h2>Why Us?</h2>
        </div>
        <div className="why-grid grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[18px] small-screen:grid-cols-[repeat(2,minmax(0,1fr))] small-screen:gap-3.5 small-phone:grid-cols-[1fr] about-why-grid">
          {[
            [
              "Value Creation",
              "We provide solutions that add business value which contributes to the success of our customers.",
            ],
            [
              "Stability",
              "28 years of experience across 3 major recessions has taught us the importance of providing certainty for customers.",
            ],
            [
              "Quality Products & Services",
              "We make sure our products perform well and provide quality service to all our customers - and they buy with confidence.",
            ],
            [
              "Practical Technology",
              "We follow innovation trends and select practical technologies that our SME customers can adopt effectively.",
            ],
            [
              "Cost-Effectiveness",
              "A2000ERP is fully integrated with functions of high-end ERP systems but at prices that are very affordable to SMEs.",
            ],
          ].map(([t, b]) => (
            <article
              className="why-card col-[span_2] relative min-h-[210px] p-[30px_30px_28px] border border-[#e1eaf0] rounded-xl small-screen:col-[auto] small-screen:p-[23px_22px]"
              key={t}
            >
              <AboutIcon
                name={aboutWhyIconByTitle[t]}
                className="about-why-icon"
              />
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </Section>
      <section className="mission-strip">
        <h2>Our Mission</h2>
        <p>Simplifying Processes. Empowering People.</p>
        <h2>Our Vision</h2>
        <p>
          To provide software & services that add value to our customers and
          become a profitable company that attracts and retains talented
          employees.
        </p>
      </section>
      <Section className="values-section values-text-only">
        <div>
          <h2>Cornerstones that Guide Our Work Ethic</h2>
          <div className="values-row grid grid-cols-[repeat(5,1fr)] gap-3 small-screen:grid-cols-[1fr_1fr]">
            {[
              "Team Spirit",
              "Customer Focus",
              "Passion",
              "Responsibility",
              "Entrepreneurship",
            ].map((v) => (
              <div key={v}>
                <AboutIcon
                  name={cornerstoneIconByTitle[v]}
                  className="about-cornerstone-icon"
                />
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
