import SafeImage from "../common/SafeImage.jsx";
import Section from "../common/Section.jsx";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../common/PageHero.jsx";
import { products } from "../../data/navigation.js";

export default function Country({ data }) {
  const galleryImages = [...new Set([data.image, data.team].filter(Boolean))];
  return (
    <>
      <PageHero title={data.name} brand />
      <Section className="country-intro grid grid-cols-[.86fr_1.14fr] gap-[8%] items-start small-screen:grid-cols-[1fr] small-screen:gap-[25px] no-country-image">
        <div>
          <h2>{data.title}</h2>
          {data.body.split("\n\n").map((p) => (
            <p key={p}>{p}</p>
          ))}
          {data.address && <address>{data.address}</address>}
          {data.offer && (
            <>
              <h3>
                {window.location.pathname === "/a2000-myanmar/"
                  ? "Research & Development on:"
                  : "Solutions Offered:"}
              </h3>
              <div className="product-pills">
                {data.offer.map((name) => {
                  const item = products.find(([t]) => t.startsWith(name));
                  const linkIsVerifiedHere = name !== "UniqHRM";
                  return item && linkIsVerifiedHere ? (
                    <a href={item[1]} key={name}>
                      {name}
                      <span aria-hidden="true">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <span key={name}>{name}</span>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </Section>
      <Section
        className="country-image-grid grid grid-cols-[repeat(2,minmax(0,1fr))] items-stretch gap-[clamp(18px,3vw,32px)] pt-2 narrow:grid-cols-[minmax(0,1fr)] narrow:gap-[18px] narrow:pt-0"
        aria-label={`${data.name} images`}
      >
        {galleryImages.map((image) => (
          <div
            className="country-image-frame flex min-w-0 items-center justify-center border border-[#e0e9ee] rounded-xl"
            key={image}
          >
            <SafeImage
              loading="lazy"
              decoding="async"
              src={`/images/${image}`}
              alt={`${data.name} ${image === data.image ? "office" : "team"}`}
            />
          </div>
        ))}
      </Section>
    </>
  );
}
