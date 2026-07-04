export default function Logo({ variant = "header" }) {
  const isFooter = variant === "footer";

  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-serif font-bold text-gradient-gold leading-none select-none ${
          isFooter ? "text-4xl" : "text-3xl sm:text-4xl"
        }`}
      >
        AF
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-serif tracking-wide text-gold-400 ${
            isFooter ? "text-xl" : "text-lg sm:text-xl"
          }`}
        >
          Artes &amp; Ferros
        </span>
        <span className="text-[10px] sm:text-xs tracking-[0.35em] text-neutral-400 uppercase">
          Serralheria
        </span>
      </span>
    </div>
  );
}
