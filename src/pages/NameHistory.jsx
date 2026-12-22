import SafeImage from "../components/common/SafeImage.jsx";
import Section from "../components/common/Section.jsx";
import PageHero from "../components/common/PageHero.jsx";

export default function NameHistory() {
  return (
    <>
      <PageHero title="History of A2000 Holdings" plain />
      <Section size="reading" className="name-history">
        <h2>The Genesis of the Name A2000</h2>
        <p>
          Our First Product – Abacus-2000, sold to address the fears around the
          “Y2K Bug” in the accounting software market in the 1990s.
        </p>
        <p>
          In 1998 , the product was re-branded as A21 Accounting Software. After
          the Y2K era, we had build up a base of hundreds of customers using our
          system.
        </p>
        <p>
          Through The Years , many customers had grown together with us, as our
          system evolved from an accounting software into a full-fledge ERP
          system today.
        </p>
        <div className="history-art-grid grid grid-cols-[1fr_1fr] gap-[clamp(20px,4vw,48px)] items-center mt-9 small-screen:grid-cols-[1fr]">
          <SafeImage
            loading="lazy"
            decoding="async"
            className="history-art block w-auto max-w-full h-auto max-h-[390px] justify-self-center object-contain small-screen:max-h-[350px]"
            src="/images/history-1.webp"
            alt="Abacus-2000, the original A2000 product"
          />
          <SafeImage
            loading="lazy"
            decoding="async"
            className="history-art block w-auto max-w-full h-auto max-h-[390px] justify-self-center object-contain small-screen:max-h-[350px]"
            src="/images/history-2.webp"
            alt="A21 Accounting Software product artwork"
          />
        </div>
      </Section>
    </>
  );
}
