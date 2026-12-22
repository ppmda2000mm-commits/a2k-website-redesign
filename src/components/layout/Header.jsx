import SafeImage from "../common/SafeImage.jsx";
import Navigation from "./Navigation.jsx";

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-30 h-[82px] border-b border-line/90 bg-white/95 shadow-[0_5px_24px_rgba(18,54,90,0.06)] backdrop-blur-[14px] compact:h-[76px] small-screen:h-[74px]">
      <div className="header-inner mx-auto flex h-full w-[calc(100%_-_72px)] max-w-[1320px] items-center justify-between gap-7 compact:w-[calc(100%_-_40px)] small-screen:w-[calc(100%_-_36px)]">
        <a
          className="brand block basis-[205px] shrink-0 compact:basis-[164px] small-screen:h-[60px] small-screen:basis-[158px]"
          href="/"
          aria-label="A2000 Holdings home"
        >
          <SafeImage
            className="h-[68px] w-[205px] object-contain compact:w-[164px] small-screen:w-[158px]"
            src="/images/logo.webp"
            alt="A2000 Holdings"
          />
        </a>
        <Navigation />
      </div>
    </header>
  );
}
