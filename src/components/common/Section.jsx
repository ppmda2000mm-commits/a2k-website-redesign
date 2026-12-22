const widths = {
  default: "max-w-[1320px]",
  reading: "max-w-[1030px]",
  form: "max-w-[900px]",
};

const sectionClasses =
  "section mx-auto my-0 w-[calc(100%_-_72px)] p-[clamp(76px,8vw,116px)_0] small-screen:w-[calc(100%_-_40px)]";

export default function Section({
  className = "",
  size = "default",
  ...props
}) {
  return (
    <section
      className={`${sectionClasses} ${widths[size]} ${className}`}
      {...props}
    />
  );
}
