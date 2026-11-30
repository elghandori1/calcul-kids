interface StarsProps {
  count: number;
  max?: number;
  className?: string;
  label: string;
}

/** Row of filled / empty stars with a text alternative. */
export function Stars({ count, max = 3, className = "text-2xl", label }: StarsProps) {
  return (
    <span role="img" aria-label={`${count}/${max} ${label}`} className={`inline-flex gap-0.5 ${className}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} aria-hidden className={i < count ? "" : "opacity-25 grayscale"}>
          ⭐
        </span>
      ))}
    </span>
  );
}
