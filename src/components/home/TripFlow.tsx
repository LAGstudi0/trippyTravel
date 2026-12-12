import { BedDouble, Car, Map, Plane, Smartphone } from "lucide-react";

const booked = [
  { Icon: Plane, label: "Flights" },
  { Icon: BedDouble, label: "Stays" },
  { Icon: Car, label: "Car" },
];

const stepClass = "flex flex-col items-center text-center";
const captionClass = "mb-2 text-xs font-semibold text-muted";
const darkCard = "flex w-full flex-1 flex-col items-center justify-center gap-2 rounded-lg bg-ink p-3 text-white shadow-lg lg:w-auto lg:flex-row lg:gap-5 lg:px-5 lg:py-3 lg:text-left";
const connector = <span className="my-1 hidden h-5 border-l-2 border-dotted border-muted/40 lg:block" aria-hidden />;

export function TripFlow() {
  return (
    <ol className="grid grid-cols-3 gap-2 lg:flex lg:flex-col lg:items-center lg:gap-0">
      <li className={stepClass}>
        <span className={captionClass}>You choose</span>
        <div className={darkCard}>
          <Map className="size-5" aria-hidden />
          <p>
            <strong className="block text-sm lg:text-base">A trip plan</strong>
            <span className="text-xs">from someone who’s been</span>
          </p>
        </div>
        {connector}
      </li>
      <li className={stepClass}>
        <span className={captionClass}>We book</span>
        <ul className="flex w-full flex-1 flex-col justify-center gap-1 rounded-lg bg-mint p-2 shadow-md lg:w-auto lg:flex-row lg:gap-2 lg:bg-transparent lg:p-0 lg:shadow-none">
          {booked.map(({ Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-2 text-sm font-bold lg:gap-3 lg:rounded-lg lg:bg-mint lg:px-5 lg:py-4 lg:text-base lg:shadow-md">
              <Icon className="size-4 lg:size-5" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        {connector}
      </li>
      <li className={stepClass}>
        <span className={captionClass}>You follow</span>
        <div className={darkCard}>
          <Smartphone className="size-5" aria-hidden />
          <p>
            <strong className="block text-sm lg:text-base">In-app guide</strong>
            <span className="text-xs">day by day</span>
          </p>
        </div>
      </li>
    </ol>
  );
}
