import { Menu, Search } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Sheet } from "@/components/ui/Sheet";
import { navLinks } from "@/data/site";
import { SearchBar } from "./SearchBar";

const menu = (
  <nav aria-label="Menu" className="flex flex-col text-lg font-semibold">
    {[{ label: "Explore trips", href: "#trips" }, { label: "How it works", href: "#how" }, ...navLinks].map((link) => (
      <a key={link.label} href={link.href} className="border-b border-line py-4">
        {link.label}
      </a>
    ))}
  </nav>
);

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-4 px-4 lg:h-28 lg:px-6">
        <div className="hidden lg:block">
          <Sheet label="Open menu" icon={<Menu className="size-6 text-muted" />}>{menu}</Sheet>
        </div>
        <a href="#" aria-label="TrippySearch home" className="shrink-0">
          <Logo />
        </a>
        <div className="hidden flex-1 justify-center lg:flex">
          <SearchBar />
        </div>
        <nav aria-label="Account" className="hidden gap-4 text-sm font-semibold whitespace-nowrap lg:flex">
          {navLinks.map((link, i) => (
            <a key={link.label} href={link.href} className={i === 0 ? "hidden hover:underline xl:block" : "hover:underline"}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex gap-2 lg:hidden">
          <Sheet label="Search trips" icon={<Search className="size-5" />} className="bg-surface">
            <SearchBar stacked />
          </Sheet>
          <Sheet label="Open menu" icon={<Menu className="size-5" />} className="bg-surface">{menu}</Sheet>
        </div>
      </div>
    </header>
  );
}
