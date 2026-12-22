import SafeImage from "../common/SafeImage.jsx";
import Button from "../common/Button.jsx";
import { ArrowRight } from "lucide-react";
import Section from "../common/Section.jsx";
import { homepageSolutions, whyItems } from "../../data/home.js";

export function CompanyIntro() {
  return (
    <Section className="intro-section">
      <div className="section-grid grid grid-cols-[.85fr_1.15fr] items-start small-screen:grid-cols-[1fr] gap-[clamp(44px,8vw,118px)]">
        <div>
          <h2>
            <a href="/about-us/">About A2000 Holdings</a>
          </h2>
        </div>
        <div>
          <p>
            Founded in 2025, A2000 Holdings Pte. Ltd. is a Singapore-based
            technology company specializing in cloud-based Software-as-a-Service
            (SaaS) solutions. Backed by subsidiaries with over 28 years of
            proven industry experience, we deliver integrated business
            applications that empower SMEs across the ASEAN region to stay
            compliant with government tax regulations, streamline daily
            operations, and achieve sustainable growth.
          </p>
          <p>
            As the holding entity for our intellectual properties and regional
            subsidiaries, A2000 Holdings is committed to becoming an AI-driven
            software powerhouse. Our mission is to accelerate digital
            transformation for businesses in this region, combining innovation,
            compliance expertise, and cutting-edge technology to help
            enterprises thrive in a fast-evolving digital economy.
          </p>
        </div>
      </div>
      <div className="about-video w-[min(920px,100%)] m-[44px_auto_0] rounded-[14px] overflow-hidden small-screen:mt-[30px]">
        <div className="video-frame relative w-full overflow-hidden rounded-[14px]">
          <iframe
            src="https://www.youtube-nocookie.com/embed/Cfi1dFUiL84"
            title="How A2000ERP Enhance Your Business – A2000 Solutions Pte Ltd"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <a
          className="video-link"
          href="https://www.youtube.com/watch?v=Cfi1dFUiL84"
        >
          How A2000ERP Enhance Your Business – A2000 Solutions Pte Ltd
        </a>
      </div>
    </Section>
  );
}

export function ClientLogos() {
  const clients = Array.from({ length: 2 }, (_, copy) =>
    Array.from({ length: 11 }, (_, i) => `/images/client-${i + 26}.webp`).map(
      (src, i) => (
        <SafeImage
          key={`${copy}-${i}`}
          src={src}
          alt={copy ? "" : `Client logo ${i + 1}`}
          aria-hidden={copy ? "true" : undefined}
        />
      ),
    ),
  );
  return (
    <section className="client-section overflow-hidden p-[78px_0_86px]">
      <div className="section-heading text-center max-w-[750px] m-[0_auto_45px] mb-10">
        <h2>Our Reputable Clients</h2>
      </div>
      <div className="client-marquee" aria-label="A2000 reputable clients">
        <div className="client-track">{clients}</div>
      </div>
    </section>
  );
}

export function WhyA2000() {
  return (
    <Section className="why-section pt-[clamp(78px,8vw,112px)] pb-[clamp(88px,9vw,124px)]">
      <div className="section-heading text-center max-w-[750px] m-[0_auto_45px] mb-10">
        <h2>Why A2000 Holdings?</h2>
      </div>
      <div className="why-grid grid grid-cols-[repeat(6,minmax(0,1fr))] gap-[18px] small-screen:grid-cols-[repeat(2,minmax(0,1fr))] small-screen:gap-3.5 small-phone:grid-cols-[1fr]">
        {whyItems.map(([title, body]) => (
          <article
            className="why-card col-[span_2] relative min-h-[210px] p-[30px_30px_28px] border border-[#e1eaf0] rounded-xl small-screen:col-[auto] small-screen:p-[23px_22px]"
            key={title}
          >
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function SolutionCallout() {
  return (
    <section className="solution-callout relative overflow-hidden p-[clamp(58px,7vw,88px)_0]">
      <div className="callout-inner m-auto flex items-center justify-between gap-7 small-screen:flex-col relative max-w-[1320px] w-[calc(100%_-_72px)]">
        <div className="callout-copy">
          <h2>
            Focus on Growing Your Business.
            <br />
            Let Us Handle the Details.
          </h2>
          <div
            className="solution-logos flex items-center gap-3.5 flex-wrap mt-7 small-screen:gap-2.5 small-screen:mt-6 small-phone:w-[min(100%,320px)]"
            aria-label="A2000 software solutions"
          >
            {homepageSolutions.map(([name, image, alt, href]) => (
              <a
                className="solution-logo flex items-center justify-center w-[clamp(164px,19vw,224px)] h-23 p-[14px_18px] border border-[rgba(255,255,255,.35)] rounded-xl small-screen:w-[calc(50%_-_5px)] small-screen:h-21 small-phone:w-full small-phone:h-[78px]"
                href={href}
                key={name}
                aria-label={alt}
              >
                <SafeImage src={image} alt={alt} />
              </a>
            ))}
          </div>
        </div>
        <Button variant="light" className="px-[22px]" href="/solutions/">
          Learn More About Our Solutions{" "}
          <span aria-hidden="true">
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </Button>
      </div>
    </section>
  );
}

export function Customers() {
  return (
    <Section className="customers-section grid grid-cols-[.85fr_1.15fr] items-center small-screen:grid-cols-[1fr] gap-[clamp(40px,8vw,112px)]">
      <div className="customer-copy">
        <h2>Our Customers Come First</h2>
        <p>
          With flexible, user-friendly, and scalable solutions designed to meet
          the unique needs of ASEAN businesses, we empower them to grow and
          succeed.
        </p>
        <Button href="/contact-us/">
          Schedule Demo{" "}
          <span aria-hidden="true">
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </Button>
      </div>
      <div className="customer-video">
        <div className="video-frame relative w-full overflow-hidden rounded-[14px]">
          <iframe
            src="https://www.youtube.com/embed/Dw61ifISeB4"
            title="A2000 Satisfied Customers 2021"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <a
          className="video-link"
          href="https://www.youtube.com/watch?v=Dw61ifISeB4"
        >
          A2000 Satisfied Customers 2021
        </a>
      </div>
    </Section>
  );
}
