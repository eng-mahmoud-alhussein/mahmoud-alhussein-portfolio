interface SectionHeaderProps {
  index?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12 max-w-2xl">
      <div className="flex items-baseline gap-3">
        {index && (
          <span className="font-mono text-sm font-medium tabular-nums text-[#0284C7] dark:text-[#38BDF8] shrink-0">
            {index}
          </span>
        )}
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] [text-wrap:balance]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
