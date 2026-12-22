import { useEffect, useRef, useState } from "react";
import {
  aboutNavLinks,
  companyNavLinks,
  partnershipLinks,
} from "../../data/navigation.js";
import DropdownMenu from "./DropdownMenu.jsx";

export default function Navigation() {
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);
  const navRef = useRef(null);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    const close = (event) => {
      if (
        !navRef.current?.contains(event.target) &&
        !event.target.closest(".menu-toggle")
      ) {
        setOpen("");
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const menuProps = { path, open, setOpen, setMobile };
  return (
    <>
      <button
        className="menu-toggle group hidden h-11 w-[46px] cursor-pointer flex-col justify-center gap-[5px] rounded-lg border border-line bg-white px-2 py-2.5 compact:flex small-screen:rounded-[5px]"
        aria-label={mobile ? "Close navigation" : "Open navigation"}
        aria-expanded={mobile}
        aria-controls="main-navigation"
        onClick={() => {
          setMobile(!mobile);
          setOpen("");
        }}
      >
        <span className="h-0.5 w-full bg-navy transition-transform group-aria-expanded:translate-y-[7px] group-aria-expanded:rotate-45" />
        <span className="h-0.5 w-full bg-navy transition-opacity group-aria-expanded:opacity-0" />
        <span className="h-0.5 w-full bg-navy transition-transform group-aria-expanded:-translate-y-[7px] group-aria-expanded:-rotate-45" />
      </button>
      <nav
        ref={navRef}
        id="main-navigation"
        className={`main-nav flex h-full items-center gap-[clamp(14px,1.75vw,26px)] layout-compact:gap-[clamp(7px,1vw,14px)] compact:absolute compact:inset-x-0 compact:top-[75px] compact:h-auto compact:max-h-[calc(100svh_-_76px)] compact:flex-col compact:items-stretch compact:overflow-auto compact:bg-white compact:px-[22px] compact:pt-[15px] compact:pb-[22px] compact:shadow-[0_18px_35px_rgba(18,54,90,0.15)] small-screen:top-[73px] small-screen:max-h-[calc(100svh_-_74px)] small-screen:gap-0 small-screen:px-[18px] small-screen:pb-5 small-screen:shadow-[0_18px_28px_rgba(22,47,74,0.125)] ${mobile ? "" : "compact:hidden"}`}
        aria-label="Main navigation"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen("");
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            const trigger = document.querySelector(
              `[aria-controls="${open}-menu"]`,
            );
            setOpen("");
            if (open) trigger?.focus();
            else {
              setMobile(false);
              document.querySelector(".menu-toggle")?.focus();
            }
          }
        }}
      >
        <DropdownMenu
          label="ABOUT US"
          menuKey="about"
          links={aboutNavLinks}
          href="/about-us/"
          {...menuProps}
        />
        <DropdownMenu
          label="COMPANY"
          menuKey="company"
          links={companyNavLinks}
          {...menuProps}
        />
        <a
          className="nav-link nav-solutions inline-flex min-h-[46px] items-center whitespace-nowrap text-[length:13px] font-semibold text-[#29445d] no-underline hover:text-blue aria-[current=page]:text-teal layout-compact:text-[length:12px] compact:flex compact:min-h-12 compact:items-center compact:border-b compact:border-line compact:px-2 compact:text-[length:15px]"
          href="/solutions/"
          aria-current={path === "/solutions" ? "page" : undefined}
        >
          SOLUTIONS
        </a>
        <DropdownMenu
          label="PARTNERSHIP"
          menuKey="partnership"
          links={partnershipLinks}
          {...menuProps}
        />
        <a
          className="contact-link inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-[7px] bg-blue px-5 text-[length:14px] font-bold text-white no-underline shadow-[0_7px_18px_rgba(11,120,181,0.2)] transition-[background,transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-navy hover:shadow-[0_10px_22px_rgba(18,54,90,0.2)] layout-compact:text-[length:12px] compact:mt-3"
          href="/contact-us/"
          aria-current={path === "/contact-us" ? "page" : undefined}
        >
          Contact Us
        </a>
      </nav>
    </>
  );
}
