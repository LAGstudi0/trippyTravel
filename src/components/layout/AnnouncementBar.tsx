"use client";

import clsx from "clsx";
import { Compass, Star, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { usps } from "@/data/site";

const icons = { star: Star, tag: Tag, compass: Compass };

export function AnnouncementBar() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (expanded || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % usps.length), 3000);
    return () => clearInterval(id);
  }, [expanded]);

  return (
    <div className="bg-black text-sm font-semibold text-white">
      <div className="relative mx-auto flex min-h-10 items-center px-4 md:justify-center md:px-6">
        <ul className={clsx("flex gap-x-8 gap-y-2 py-2 md:flex-row", expanded && "flex-col")}>
          {usps.map(({ icon, text }, i) => {
            const Icon = icons[icon];
            return (
              <li key={text} className={clsx("items-center gap-2.5 md:flex", expanded || i === active ? "flex" : "hidden")}>
                <Icon className="size-4 text-mint" aria-hidden />
                {text}
              </li>
            );
          })}
        </ul>
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)} className="ml-auto underline md:hidden">
          {expanded ? "Less" : "More"}
        </button>
      </div>
    </div>
  );
}
