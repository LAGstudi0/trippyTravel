import { Apple, CircleCheck, Play, Star } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { photos } from "@/data/photos";

const perks = ["Book flights and stays", "Follow your route from start to finish", "Carry your guide offline, day by day"];
const stores = [
  { Icon: Apple, name: "App Store" },
  { Icon: Play, name: "Google Play" },
];

export function AppPromo() {
  return (
    <section aria-labelledby="app-title" className="bg-promo">
      <Container className="grid gap-10 pt-16 lg:grid-cols-2 lg:pt-20">
        <div className="text-center lg:pb-20 lg:pl-32 lg:text-left">
          <h2 id="app-title" className="text-[2rem] leading-tight font-bold tracking-[-0.02em] text-balance lg:text-[2.5rem]">
            Your whole trip, itinerary first, in one app
          </h2>
          <ul className="mt-8 space-y-4 font-semibold">
            {perks.map((perk) => (
              <li key={perk} className="flex flex-col items-center gap-2 lg:flex-row lg:gap-3">
                <CircleCheck className="size-5" aria-hidden />
                {perk}
              </li>
            ))}
          </ul>
          <dl className="mt-10 flex justify-center gap-16 lg:justify-start">
            <div>
              <dt className="flex items-center gap-1.5 font-semibold"><Star className="size-4" aria-hidden />Review</dt>
              <dd className="text-[2rem] font-bold">4.6</dd>
            </div>
            <div>
              <dt className="font-semibold">Downloads</dt>
              <dd className="text-[2rem] font-bold">120k+</dd>
            </div>
          </dl>
          <p className="mt-10">Coming to your phone</p>
          <ul className="mt-4 flex justify-center gap-4 lg:justify-start">
            {stores.map(({ Icon, name }) => (
              <li key={name} className="flex h-10 items-center gap-2 rounded-lg bg-black px-4 text-sm font-semibold text-white">
                <Icon className="size-4 fill-current" aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-[420px] self-end overflow-hidden lg:h-auto lg:min-h-[640px]" aria-hidden>
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-300 lg:h-36" />
          <div className="absolute inset-x-0 bottom-20 h-16 rounded-[50%] bg-neutral-100 lg:bottom-28" />
          <div className="absolute bottom-24 left-1/2 h-[360px] w-[220px] -translate-x-1/2 rotate-6 rounded-[36px] border-[10px] border-ink bg-white shadow-2xl lg:bottom-36 lg:h-[500px] lg:w-[264px]">
            <div className="relative h-3/5 overflow-hidden rounded-t-[26px]">
              <Image src={photos.coast.src} alt="" fill sizes="264px" className="object-cover" />
            </div>
            <div className="space-y-3 p-4">
              <p className="text-sm font-bold">Day 3 · Coastal walk</p>
              <div className="h-2 w-4/5 rounded bg-line" />
              <div className="h-2 w-3/5 rounded bg-line" />
              <div className="h-10 rounded-full bg-brand" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
