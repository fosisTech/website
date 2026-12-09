/** The FOSIS mark, drawn as a mask: Navy on light surfaces, White on dark ones. */
export function Logo({ className }: { className: string }) {
  return (
    <span
      role="img"
      aria-label="FOSIS"
      className={`block aspect-[512/464] bg-action ${className}`}
      style={{
        WebkitMaskImage: "url(/images/fosis-logo.png)",
        maskImage: "url(/images/fosis-logo.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}
