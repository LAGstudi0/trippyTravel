import { Banknote, Globe, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { StarRating } from "@/components/ui/StarRating";
import { footerColumns } from "@/data/site";

const locale = [
  { Icon: MapPin, label: "United States" },
  { Icon: Globe, label: "English" },
  { Icon: Banknote, label: "USD" },
];
const payments = ["Visa", "Mastercard", "Apple Pay", "Google Pay"];

export function Footer() {
  return (
    <footer className="bg-mist text-sm">
      <Container className="pt-16 pb-12">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <ul className="flex flex-wrap gap-4 font-semibold">
              {locale.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-5" aria-hidden />
                  <span className="underline">{label}</span>
                </li>
              ))}
            </ul>
            <a href="#" aria-label="Instagram" className="mt-20 hidden w-fit md:block">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17 7h.01" />
              </svg>
            </a>
          </div>
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-5 font-bold">{column.title}</h2>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:underline">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-8 border-t border-line pt-12 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-6">
              <Logo className="text-ink!" />
              <StarRating value={5} className="text-ink" />
            </div>
            <p className="mt-2 text-xs text-muted">Sample rating 4.9/5. TrippySearch is a demo project.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span>Secure payment:</span>
            {payments.map((name) => (
              <span key={name} className="rounded border border-line bg-white px-2 py-1 font-bold text-ink">{name}</span>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
