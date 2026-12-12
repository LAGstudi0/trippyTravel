import { BedDouble, Play, Ticket } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const pins = [
  [16, 38], [34, 30], [56, 34], [22, 56], [42, 66], [62, 74],
];

const art = (
  <svg viewBox="0 0 520 380" className="h-full w-full" aria-hidden>
    <g fill="#fff" stroke="#dfe5ee">
      <rect x="150" y="40" width="90" height="92" rx="8" />
      <rect x="212" y="80" width="128" height="126" rx="10" />
    </g>
    <path d="m160 112 25-36 18 24 12-14 18 26Z" fill="#a9cf9f" />
    <path d="M224 94h104v78H224Z" fill="#eef3d8" />
    <path d="M224 110c40 0 30 40 104 46" stroke="#bfe3ee" strokeWidth="12" fill="none" />
    <path d="m236 160 30-42 34 20 22-28" stroke="#0e9f8e" strokeWidth="3" strokeDasharray="6 6" fill="none" />
    <path d="M175 56c-10-13-18-21-18-31a18 18 0 0 1 36 0c0 10-8 18-18 31Z" fill="#0a7f72" />
    <circle cx="175" cy="25" r="7" fill="#fff" />
    {/* phone */}
    <rect x="96" y="180" width="86" height="160" rx="14" fill="#1e2a3a" />
    <rect x="102" y="188" width="74" height="144" rx="8" fill="#bdefd3" />
    <g fill="#fff">
      <rect x="110" y="200" width="58" height="34" rx="6" />
      <rect x="110" y="244" width="58" height="12" rx="6" />
      <rect x="110" y="264" width="40" height="12" rx="6" />
    </g>
    {/* suitcase */}
    <path d="M352 188v-44h46v44" stroke="#1e2a3a" strokeWidth="8" fill="none" />
    <rect x="325" y="186" width="100" height="148" rx="18" fill="#3fbfa4" />
    <path d="M348 204v112M375 204v112M402 204v112" stroke="#0a7f72" strokeWidth="6" strokeLinecap="round" />
    <circle cx="345" cy="343" r="9" fill="#1e2a3a" />
    <circle cx="405" cy="343" r="9" fill="#1e2a3a" />
    <ellipse cx="260" cy="356" rx="200" ry="6" fill="#dbe3ee" />
  </svg>
);

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title">
      <Container className="pt-24 pb-24 lg:pt-32 lg:pb-36">
        <h2 id="how-title" className="text-center text-[2rem] font-bold tracking-[-0.03em] lg:text-5xl">How TrippySearch works</h2>
        <div className="relative mt-10 lg:mt-14">
          <div className="absolute inset-x-0 top-[63px] bottom-[62px] hidden overflow-hidden rounded-[28px] bg-side lg:block" aria-hidden>
            <svg viewBox="0 0 1392 375" className="absolute inset-0 h-full w-full" fill="none" stroke="#0e9f8e" strokeOpacity=".5" strokeWidth="3" strokeDasharray="9 9">
              <path d="M40 130C120 100 150 250 260 270M1130 130c60 20 90-60 140-40s-30 80 40 110 70 40 82 30" />
            </svg>
            {pins.map(([x, y]) => (
              <span key={`${x}-${y}`} className="absolute grid size-8 place-items-center rounded-md bg-teal text-white shadow" style={{ left: `${x * 0.25}%`, top: `${y}%` }}>
                <BedDouble className="size-4" />
              </span>
            ))}
            <span className="absolute top-1/2 right-[12%] grid size-20 -rotate-12 place-items-center rounded-2xl border-4 border-teal bg-white text-teal">
              <Ticket className="size-9" />
            </span>
          </div>
          <div className="relative mx-auto aspect-[16/11] max-w-[888px] rounded-[28px] border border-line bg-mist p-4 shadow-[0_20px_50px_rgb(0_0_0/0.14)] lg:aspect-auto lg:h-[500px] lg:p-10">
            {art}
            <ButtonLink href="#trips" variant="gradient" className="absolute bottom-4 left-4 lg:bottom-8 lg:left-8">
              <Play className="size-4 fill-current" aria-hidden /> Pick your first trip
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
