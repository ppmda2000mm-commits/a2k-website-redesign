import { useState } from "react";

export default function SafeImage({ src, alt = "", onError, fallback = true, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  if (failedSrc === src) {
    if (!fallback) return null;
    return (
      <span
        className={`image-fallback ${props.className || ""}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt ? true : undefined}
      >
        {alt ? `Image unavailable — ${alt}` : null}
      </span>
    );
  }
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
}
