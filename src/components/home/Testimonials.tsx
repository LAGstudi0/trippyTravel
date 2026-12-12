"use client";

import Image from "next/image";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import { Container } from "@/components/ui/Container";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/data/testimonials";
import { useScrollCarousel } from "@/lib/useScrollCarousel";

export function Testimonials() {
  const { ref, onScroll, step, atStart, atEnd } = useScrollCarousel<HTMLUListElement>();

  return (
    <section aria-labelledby="stories-title" className="py-20 lg:py-32">
      <Container className="flex items-center justify-between gap-4">
        <h2 id="stories-title" className="text-2xl font-bold tracking-[-0.02em] lg:text-[2rem]">
          What travelers say after they get home
        </h2>
        <div className="hidden gap-2 md:flex">
          <CarouselArrow direction="previous" disabled={atStart} onClick={() => step(-1)} />
          <CarouselArrow direction="next" disabled={atEnd} onClick={() => step(1)} />
        </div>
      </Container>
      <ul
        ref={ref}
        onScroll={onScroll}
        className="mx-auto mt-8 flex max-w-[1440px] snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 scrollbar-none md:scroll-px-6 md:gap-6 md:px-6"
      >
        {testimonials.map((item) => (
          <li key={item.id} className="relative h-[520px] w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[382px] lg:h-[620px]">
            <Image src={item.photo.src} alt={item.photo.alt} title={`Photo: ${item.photo.credit} / Unsplash`} fill sizes="(min-width: 640px) 382px, 80vw" className="object-cover" />
            <figure className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-6 pt-24 text-white">
              <StarRating value={5} className="text-lime" />
              <blockquote className="mt-3 text-lg leading-snug font-semibold">{item.quote}</blockquote>
              <figcaption className="mt-3 text-sm text-white/80">{item.name}, {item.trip}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
