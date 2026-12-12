import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function CarouselArrow({
  direction,
  className,
  ...props
}: { direction: "previous" | "next" } & React.ComponentProps<"button">) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={direction === "previous" ? "Previous" : "Next"}
      className={clsx("grid size-10 place-items-center transition disabled:cursor-default disabled:opacity-30", className)}
      {...props}
    >
      <Icon className="size-5" />
    </button>
  );
}
