export default function GoldButton({
  as: Component = "a",
  variant = "solid",
  children,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-md font-semibold text-sm sm:text-base tracking-wide transition-all duration-300";

  const variants = {
    solid:
      "bg-gradient-to-r from-gold-500 to-gold-400 text-graphite-950 hover:from-gold-400 hover:to-gold-300 shadow-lg shadow-gold-900/30",
    outline:
      "border-gold-thin text-gold-400 hover:bg-gold-400/10 hover:border-gold-400",
  };

  return (
    <Component className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
}
