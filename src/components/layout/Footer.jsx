import SafeImage from "../common/SafeImage.jsx";
import { aboutLinks, products } from "../../data/navigation.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner m-auto grid grid-cols-[1.1fr_1fr_1.15fr_1.2fr] small-screen:grid-cols-[1fr_1fr] small-phone:grid-cols-[1fr] max-w-[1320px] w-[calc(100%_-_72px)] p-[70px_0_54px] gap-[clamp(24px,3.2vw,48px)] small-screen:w-[calc(100%_-_40px)] small-screen:gap-x-[26px] small-screen:gap-y-[34px] small-phone:w-[calc(100%_-_40px)] gap-y-[34px]">
        <div className="footer-brand small-screen:col-[1/-1] small-phone:col-[auto]">
          <SafeImage src="/images/logo.webp" alt="A2000 Holdings" />
        </div>
        <div>
          <h2>About Us</h2>
          {aboutLinks.map(([t, h]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </div>
        <div>
          <h2>Our Products</h2>
          {products.map(([t, h]) =>
            t.startsWith("UniqHRM") ? (
              <span className="footer-unlinked" key={t}>
                {t}
              </span>
            ) : (
              <a key={h} href={h}>
                {t}
              </a>
            ),
          )}
        </div>
        <div className="footer-contact">
          <h2>Contacts</h2>
          <a href="tel:+6567202000">+65-6720 2000</a>
          <a href="mailto:info@a2000.net">info@a2000.net</a>
          <a href="/contact-us/">
            5 Ang Mo Kio Industrial Park 2A, #07-17, AMK Tech II, Singapore,
            567760
          </a>
        </div>
      </div>
      <div className="copyright border-t border-t-[#ffffff26] text-center border-[rgba(255,255,255,.14)] text-[#bfd0dd] p-5 text-[length:12px] tracking-[.02em]">
        Copyright © 2025. A2000 Holdings Pte Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}
