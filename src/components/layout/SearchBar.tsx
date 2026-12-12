import clsx from "clsx";
import { Calendar, MapPin, PlaneTakeoff, Search, Sparkles, Users } from "lucide-react";

const fields = [
  { name: "where", label: "Where", placeholder: "Anywhere", Icon: MapPin },
  { name: "from", label: "From", placeholder: "Anywhere", Icon: PlaneTakeoff },
  { name: "when", label: "When", placeholder: "Anytime", Icon: Calendar },
  { name: "who", label: "Who", placeholder: "2 travelers", Icon: Users },
];

export function SearchBar({ stacked = false }: { stacked?: boolean }) {
  return (
    <form
      action="#trips"
      role="search"
      className={clsx(
        stacked
          ? "flex flex-col gap-3"
          : "flex h-16 w-full max-w-[888px] items-center rounded-full border border-line bg-white px-2 shadow-[0_4px_16px_rgb(0_0_0/0.06)]",
      )}
    >
      {stacked ? null : (
        <a href="#trips" aria-label="Plan with AI" className="relative grid size-12 shrink-0 place-items-center rounded-full border-2 border-mint bg-teal/5 text-teal">
          <Sparkles className="size-5" />
          <span className="absolute -top-1.5 -right-1.5 rounded-full bg-teal px-1 text-[10px] font-bold text-white">AI</span>
        </a>
      )}
      {fields.map(({ name, label, placeholder, Icon }) => (
        <label
          key={name}
          className={clsx(
            "flex min-w-0 flex-1 cursor-text items-center gap-3 rounded-full px-4 transition hover:bg-surface focus-within:bg-surface",
            stacked ? "border border-line py-2" : "h-12",
          )}
        >
          <Icon className="size-4 shrink-0 text-muted" aria-hidden />
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-muted">{label}</span>
            <input name={name} placeholder={placeholder} className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-muted" />
          </span>
        </label>
      ))}
      <button type="submit" aria-label="Search trips" className={clsx("grid h-12 shrink-0 place-items-center rounded-full bg-brand shadow-sm transition active:scale-95", stacked ? "w-full" : "w-12")}>
        <Search className="size-4" />
      </button>
    </form>
  );
}
