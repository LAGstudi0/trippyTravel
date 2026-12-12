import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StarRating } from "@/components/ui/StarRating";
import { TripFlow } from "./TripFlow";

const usps = "No group · Your own pace · Support around the clock";

export function Hero() {
  return (
    <div className="lg:border-b lg:border-line">
      <Container className="grid gap-6 pt-6 pb-8 max-lg:px-0 lg:grid-cols-[minmax(0,650px)_460px] lg:items-center lg:pt-[72px] lg:pb-[72px]">
        <div className="px-4 text-center lg:px-0 lg:text-left">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold lg:justify-start lg:text-sm">
            4.7
            <StarRating value={4.7} className="text-leaf lg:text-ink" />
            1,870+ traveler reviews
          </p>
          <h1 className="mt-4 text-[2rem] leading-[1.2] font-bold tracking-[-0.03em] text-balance lg:mt-6 lg:text-[2.5rem] xl:text-[3.5rem]">
            Follow a route <br className="hidden lg:block" />
            someone has truly loved
          </h1>
          <p className="mt-7 hidden text-base font-medium text-muted lg:block">{usps}</p>
          <div className="mt-8 hidden items-center gap-8 lg:flex">
            <ButtonLink href="#trips" variant="gradient" className="h-[51px] px-10">Explore trips</ButtonLink>
            <a href="#how" className="text-sm font-semibold underline">See how it works</a>
          </div>
        </div>
        <div className="bg-mist px-4 py-6 lg:bg-transparent lg:p-0">
          <TripFlow />
          <p className="mx-auto mt-4 w-fit rounded-md bg-white px-3 py-2 text-center text-xs font-medium text-muted lg:hidden">{usps}</p>
        </div>
      </Container>
    </div>
  );
}
