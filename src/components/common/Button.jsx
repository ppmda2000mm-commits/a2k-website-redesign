const base =
  "inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-[7px] border-0 px-[21px] text-[length:14px] font-bold no-underline transition-[background,transform,box-shadow] duration-[180ms] hover:-translate-y-0.5 [&_span]:inline-flex [&_span]:text-[18px]";
const variants = {
  primary:
    "bg-blue text-white shadow-[0_7px_18px_rgba(11,120,181,0.14)] hover:bg-navy hover:shadow-[0_12px_24px_rgba(11,120,181,0.2)]",
  light:
    "bg-white text-navy shadow-[0_7px_18px_rgba(0,0,0,0.12)] hover:bg-[#e9f4f7] hover:text-navy hover:shadow-[0_12px_24px_rgba(11,120,181,0.2)]",
};

export default function Button({
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
