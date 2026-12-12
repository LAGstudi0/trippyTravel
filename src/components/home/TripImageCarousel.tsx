"use client";

import clsx from "clsx";
import Image from "next/image";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import { useScrollCarousel } from "@/lib/useScrollCarousel";
import type { Photo } from "@/types";

export function TripImageCarousel({ photos, eager }: { photos: Photo[]; eager?: boolean }) {
  const { ref, onScroll, step, index, atStart, atEnd } = useScrollCarousel<HTMLUListElement>();
  const arrow = "absolute top-1/2 -translate-y-1/2 rounded-md bg-black/25 text-white lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 lg:disabled:opacity-0";

  return (
    <div className="group absolute inset-0">
      <ul ref={ref} onScroll={onScroll} className="flex h-full snap-x snap-mandatory overflow-x-auto scroll-smooth scrollbar-none">
        {photos.map((photo, i) => (
          <li key={photo.src} className="relative h-full w-full shrink-0 snap-start">
            <Image
              src={photo.src}
              alt={photo.alt}
              title={`Photo: ${photo.credit} / Unsplash`}
              fill
              sizes="(min-width: 1024px) 550px, 100vw"
              loading={eager && i === 0 ? "eager" : "lazy"}
              fetchPriority={eager && i === 0 ? "high" : "auto"}
              className="object-cover"
            />
          </li>
        ))}
      </ul>
      <CarouselArrow direction="previous" disabled={atStart} onClick={() => step(-1)} className={clsx(arrow, "left-3")} />
      <CarouselArrow direction="next" disabled={atEnd} onClick={() => step(1)} className={clsx(arrow, "right-3")} />
      <div className="absolute right-6 bottom-8 flex items-center gap-2" aria-hidden>
        {photos.map((photo, i) => (
          <span key={photo.src} className={clsx("size-1.5 rounded-full transition", i === index ? "scale-125 bg-white" : "bg-white/50")} />
        ))}
      </div>
    </div>
  );
}
