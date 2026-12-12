import clsx from "clsx";
import { Star } from "lucide-react";

const stars = [0, 1, 2, 3, 4];

function Row({ className }: { className: string }) {
  return (
    <span className="flex">
      {stars.map((i) => (
        <Star key={i} className={clsx("size-4 shrink-0 fill-current", className)} strokeWidth={1} />
      ))}
    </span>
  );
}

export function StarRating({ value, className = "text-leaf" }: { value: number; className?: string }) {
  return (
    <span className={clsx("relative inline-flex", className)} role="img" aria-label={`${value} out of 5 stars`}>
      <Row className="opacity-25" />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        <Row className="" />
      </span>
    </span>
  );
}
