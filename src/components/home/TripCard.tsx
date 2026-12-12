import { ArrowRight, BedDouble, Calendar, Check, Map, MapPin, Plane, Smartphone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { formatPrice } from "@/lib/format";
import type { Trip } from "@/types";
import { TripImageCarousel } from "./TripImageCarousel";

const included = [
  { Icon: Map, label: "itinerary" },
  { Icon: Plane, label: "flights" },
  { Icon: BedDouble, label: "stays" },
  { Icon: Smartphone, label: "in-app guide" },
];

export function TripCard({ trip, eager }: { trip: Trip; eager?: boolean }) {
  return (
    <article className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_2px_8px_rgb(0_0_0/0.04)] transition-shadow hover:shadow-[0_8px_28px_rgb(0_0_0/0.09)] lg:grid lg:min-h-[334px] lg:grid-cols-[550px_1fr]">
      <div className="relative h-60 overflow-hidden sm:h-80 lg:h-auto lg:rounded-r-[20px]">
        <TripImageCarousel photos={trip.photos} eager={eager} />
        <ul className="pointer-events-none absolute top-3 left-3 space-y-1.5 text-xs font-semibold lg:hidden">
          <li className="w-fit rounded-full bg-mint px-3 py-1">{trip.badge}</li>
          <li className="w-fit rounded-full bg-white/90 px-3 py-1">{trip.country}</li>
        </ul>
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2">
          <Image src={trip.author.avatar.src} alt="" width={48} height={48} className="size-12 rounded-full border-[3px] border-white object-cover" />
          <p className="rounded-full bg-white/90 px-3 py-1 text-xs">
            itinerary by <strong>{trip.author.name}</strong>
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col p-4 lg:px-10 lg:py-6">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 rounded-md bg-surface px-1.5 py-1 text-sm font-bold">
            <StarRating value={trip.rating} />
            {trip.rating}
          </p>
          <p className="flex gap-3 text-sm">
            <span className="flex items-center gap-1.5"><Calendar className="size-3.5 text-leaf" aria-hidden />{trip.days} days</span>
            <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-leaf" aria-hidden />{trip.places} places</span>
          </p>
        </div>
        <h2 className="mt-4 text-[1.375rem] leading-[1.3] font-extrabold tracking-[-0.01em]">{trip.title}</h2>
        <ul className="mt-4 space-y-2 text-sm lg:text-base lg:leading-snug">
          {trip.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 rounded-full bg-leaf p-0.5 text-white" strokeWidth={3.5} aria-hidden />
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-xs font-semibold">
          <span className="text-sm">Included in the price:</span>
          {included.map(({ Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="size-3.5 text-leaf" aria-hidden />
              {label}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <p className="text-sm text-muted">
            <strong className="text-lg text-ink">from {formatPrice(trip.price)}</strong> / person
          </p>
          <ButtonLink href="#" aria-label={`Trip detail: ${trip.title}`}>
            Trip detail <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
