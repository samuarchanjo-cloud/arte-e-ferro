export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignment} gap-4 max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
      {eyebrow && (
        <div className="flex items-center gap-3">
          <span className="hidden sm:block h-px w-8 bg-gold-400/60" />
          <span className="text-gold-400 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase">
            {eyebrow}
          </span>
          <span className="hidden sm:block h-px w-8 bg-gold-400/60" />
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-neutral-400 text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
