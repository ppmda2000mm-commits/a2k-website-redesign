import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function Mission() {
  return (
    <>
      <PageHero title="Mission & Vision" plain />
      <Section className="mission-content grid grid-cols-[1fr_1fr] gap-[8%] items-start small-screen:grid-cols-[1fr] small-screen:gap-[25px]">
        <article>
          <h2 className="eyebrow">Our Mission</h2>
          <p>Simplifying Processes. Empowering People.</p>
        </article>
        <article>
          <h2 className="eyebrow">Our Vision</h2>
          <p>
            To provide software & services that add value to our customers and
            become a profitable company that attracts and retains talented
            employees.
          </p>
        </article>
      </Section>
      <section className="competency">
        <div className="section mx-auto my-0 max-w-[1320px] w-[calc(100%_-_72px)] p-[clamp(76px,8vw,116px)_0] small-screen:w-[calc(100%_-_40px)]">
          <h2>Our Core Competency</h2>
          <ul>
            <li>
              Experienced in technology adoption & delivering practical
              solutions to customers
            </li>
            <li>
              Depth of accounting and business processes – a knowledge
              accumulated over 28 years
            </li>
            <li>
              Systems integration capabilities across multiple O/S and hardware
              platforms
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
