export default function PageHero({
  title,
  subtitle,
  image = "hero-2.webp",
  plain = false,
  brand = false,
  className = "",
}) {
  return (
    <section
      className={`page-hero flex items-center min-h-[370px] border-b-[4px] border-b-gold small-screen:min-h-[300px] ${plain ? " page-hero-plain" : ""}${brand ? " page-hero-solid" : ""} ${className}`}
      style={
        plain || brand
          ? undefined
          : { "--page-image": `url('/images/${image}')` }
      }
    >
      <div className="page-hero-inner m-auto max-w-[1320px] w-[calc(100%_-_72px)] px-0 py-19 small-screen:w-[calc(100%_-_40px)] small-screen:p-[58px_0]">
        <h1>{title}</h1>
        {subtitle && (
          <p className="page-subtitle text-[#ecf4f7] m-[16px_0_0] max-w-[740px] leading-[1.55] text-[length:clamp(17px,2vw,21px)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
