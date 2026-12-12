import { AppPromo } from "@/components/home/AppPromo";
import { ChatBubble } from "@/components/home/ChatBubble";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { TripCard } from "@/components/home/TripCard";
import { TripExplorer } from "@/components/home/TripExplorer";
import { WhyUs } from "@/components/home/WhyUs";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { categories } from "@/data/categories";
import { trips } from "@/data/trips";

const tripItems = trips.map((trip, index) => ({
  id: trip.id,
  categories: trip.categories,
  card: <TripCard trip={trip} eager={index === 0} />,
}));

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <TripExplorer categories={categories} items={tripItems} />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <AppPromo />
      </main>
      <Footer />
      <ChatBubble />
    </>
  );
}
