import { Clock3, MapPin, SearchCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";

const reasons = [
  { Icon: SearchCheck, body: <>We comb through the whole web and line up <strong>the best flights, hotels and extras for you.</strong></> },
  { Icon: Clock3, body: <><strong>You get back dozens of hours you would have spent planning.</strong></> },
  { Icon: MapPin, body: <>You reach <strong>the places most visitors walk straight past.</strong></> },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title">
      <Container>
        <div className="rounded-[28px] bg-panel px-4 py-14 lg:px-6 lg:pt-12 lg:pb-16">
          <h2 id="why-title" className="text-center text-[1.75rem] font-extrabold tracking-[-0.02em] lg:text-[2.5rem]">
            Why travelers pick TrippySearch
          </h2>
          <ul className="mx-auto mt-12 grid max-w-[1098px] gap-10 lg:grid-cols-3 lg:gap-6">
            {reasons.map(({ Icon, body }, i) => (
              <li key={i} className="relative rounded-[32px] bg-white px-8 pt-[72px] pb-10 text-xl leading-[1.6] shadow-[0_12px_30px_rgb(30_80_60/0.16)] lg:min-h-64 lg:text-[1.375rem]">
                <span className="absolute -top-3 left-8 grid size-16 place-items-center rounded-xl bg-teal text-white">
                  <Icon className="size-8" strokeWidth={1.6} aria-hidden />
                </span>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
