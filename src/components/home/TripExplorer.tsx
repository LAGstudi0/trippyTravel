"use client";

import clsx from "clsx";
import { useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { Category, CategoryId } from "@/types";

interface Props {
  categories: Category[];
  items: { id: string; categories: CategoryId[]; card: ReactNode }[];
}

export function TripExplorer({ categories, items }: Props) {
  const [active, setActive] = useState<CategoryId>("tip");

  return (
    <section id="trips" aria-label="Trips" className="scroll-mt-[72px]!">
      <Container className="sticky top-[72px] z-30 bg-white py-4 lg:top-28 lg:py-8">
        <div className="flex gap-2 overflow-x-auto scrollbar-none lg:gap-4">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className={clsx(
                "h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition lg:text-[13px]",
                active === id ? "bg-surface" : "hover:bg-surface",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Container>
      <Container>
        <ul className="space-y-6">
          {items.map((item) => (
            <li key={item.id} hidden={!item.categories.includes(active)}>
              {item.card}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
