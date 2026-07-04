export default function IconCard({ icon: Icon, title, description, className = "" }) {
  return (
    <div
      className={`gold-card p-6 sm:p-7 flex flex-col gap-4 h-full transition-all duration-300 hover:border-gold-400/60 hover:-translate-y-1 ${className}`}
    >
      <div className="w-12 h-12 rounded-lg border-gold-thin flex items-center justify-center text-gold-400">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        <span className="block h-px w-8 bg-gold-400/50" />
        <p className="text-neutral-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
