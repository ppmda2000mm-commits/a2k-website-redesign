import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function DropdownMenu({
  label,
  menuKey: key,
  links,
  href,
  path,
  open,
  setOpen,
  setMobile,
}) {
  const clickedWhileOpen = useRef(false);
  const active =
    links.some(([, destination]) => destination.replace(/\/+$/, "") === path) ||
    (href && href.replace(/\/+$/, "") === path);
  return (
    <div
      className="nav-group group relative flex h-full items-center gap-1.5 compact:grid compact:h-auto compact:grid-cols-[minmax(0,1fr)_48px] compact:gap-0 compact:border-b compact:border-line"
      key={key}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && window.innerWidth > 920) {
          if (open !== key) clickedWhileOpen.current = false;
          setOpen(key);
        }
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          window.innerWidth > 920 &&
          !event.currentTarget.querySelector(":focus-visible")
        ) {
          clickedWhileOpen.current = false;
          setOpen("");
        }
      }}
    >
      {href && (
        <a
          className="nav-trigger inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap py-3.5 text-[length:13px] font-semibold text-[#29445d] no-underline hover:text-blue group-focus-within:text-blue aria-[current=page]:text-teal layout-compact:text-[length:12px] compact:min-h-12 compact:px-2 compact:py-3 compact:text-[length:15px]"
          href={href}
          aria-current={path === href.replace(/\/+$/, "") ? "page" : undefined}
        >
          {label}
        </a>
      )}
      <button
        className={
          href
            ? "nav-disclosure inline-flex h-[46px] w-4 cursor-pointer items-center justify-center rounded-[5px] border-0 bg-transparent text-teal hover:bg-pale hover:text-blue aria-expanded:[&_svg]:rotate-180 compact:h-12 compact:w-12 compact:justify-self-end compact:rounded-none"
            : "nav-trigger nav-menu-button inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 whitespace-nowrap border-0 bg-transparent py-3.5 text-[length:13px] font-semibold text-[#29445d] hover:text-blue group-focus-within:text-blue data-[active]:text-teal aria-expanded:[&_svg]:rotate-180 layout-compact:text-[length:12px] compact:col-span-full compact:min-h-12 compact:justify-between compact:px-2 compact:py-3 compact:pr-4 compact:text-[length:15px]"
        }
        type="button"
        aria-label={
          href ? `${open === key ? "Close" : "Open"} ${label} menu` : undefined
        }
        aria-expanded={open === key}
        aria-controls={`${key}-menu`}
        data-active={active || undefined}
        onClick={(event) => {
          if (
            event.detail > 0 &&
            window.innerWidth > 920 &&
            window.matchMedia("(hover: hover)").matches
          ) {
            if (open === key && clickedWhileOpen.current) {
              clickedWhileOpen.current = false;
              setOpen("");
            } else {
              clickedWhileOpen.current = true;
              setOpen(key);
            }
          } else {
            clickedWhileOpen.current = false;
            setOpen((current) => (current === key ? "" : key));
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(key);
            requestAnimationFrame(() =>
              document
                .getElementById(`${key}-menu`)
                ?.querySelector("a")
                ?.focus(),
            );
          }
        }}
      >
        {!href && label}
        <ChevronDown
          className="shrink-0 text-teal transition-transform duration-200"
          size={16}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
      <div
        id={`${key}-menu`}
        className={`dropdown absolute top-[calc(100%_-_2px)] z-[35] w-max min-w-[270px] max-w-[min(360px,calc(100vw_-_32px))] whitespace-nowrap rounded-xl border border-[#e0e9ef] bg-white p-2.5 shadow-[0_22px_56px_rgba(18,54,90,0.17)] ${key === "partnership" ? "right-0" : "left-0"} compact:static compact:col-span-full compact:w-full compact:min-w-0 compact:max-w-none compact:whitespace-normal compact:rounded-none compact:border-0 compact:pt-0 compact:pr-0 compact:pb-2 compact:pl-3 compact:shadow-none ${open === key ? "is-open grid animate-[menu-in_0.16s_ease-out] compact:animate-none" : "hidden"}`}
      >
        {links.map(([labelText, destination]) => (
          <a
            key={destination}
            href={destination}
            className="flex min-h-[42px] items-center whitespace-nowrap rounded-[7px] py-[9px] pr-5 pl-[13px] font-sans text-[length:14px] font-normal text-[#304a63] no-underline transition-[background,color,padding] duration-[180ms] ease-[ease] hover:bg-[#edf6fa] hover:pl-[17px] hover:text-blue focus-visible:bg-[#edf6fa] focus-visible:pl-[17px] focus-visible:text-blue focus-visible:outline-[3px_solid_#4bb8ae] focus-visible:outline-offset-[3px] aria-[current=page]:bg-pale aria-[current=page]:text-teal compact:min-h-11 compact:whitespace-normal compact:px-3 compact:py-2.5"
            aria-current={
              path === destination.replace(/\/+$/, "") ? "page" : undefined
            }
            onClick={() => {
              setOpen("");
              setMobile(false);
            }}
          >
            {labelText}
          </a>
        ))}
      </div>
    </div>
  );
}
