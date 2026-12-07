type Props = {
  label: string;
  className?: string;
  title: string;
  description: string;
};

export function SectionHeading({ label, title, description, className = "" }: Props) {
  return (
    <div className={`mb-8 max-w-xl ${className}`}>
      <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">
        {label}
      </p>
      <h2 className="mb-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    </div>
  );
}
