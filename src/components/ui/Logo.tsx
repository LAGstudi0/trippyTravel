import clsx from "clsx";

/** TrippySearch mark: a pin whose eye is a search lens, circled by an orbit. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-2 text-teal", className)}>
      <svg viewBox="0 0 40 40" className="size-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
        <path d="M20 35c-7-7-11-12-11-18a11 11 0 0 1 22 0c0 6-4 11-11 18Z" />
        <circle cx="19" cy="16" r="4" />
        <path d="m22 19 3 3" />
        <path d="M7 27c-4 3-5 6-3 7 3 2 14-1 24-7s12-11 9-12c-1-1-3 0-5 1" strokeWidth="2" />
      </svg>
      <span className="text-[1.4rem] font-semibold tracking-tight">trippysearch</span>
    </span>
  );
}
