import type { Testimonial } from "@/types";
import { photos } from "./photos";

// Fictional sample reviews for the demo.
const rows = [
  ["Sam & Noor", "South Iceland", "We followed the guide day by day and never once opened a spreadsheet."],
  ["The Okafors", "Western Costa Rica", "Drives were short enough that the kids still liked us at the end."],
  ["Lena", "Lisbon and Sintra", "The fado room alone was worth it. I would never have found it."],
  ["Marco & Ines", "Ireland loop", "Every stay felt chosen by someone who had actually slept there."],
  ["Hana", "Kauaʻi", "Booked in one evening, then spent the weeks just looking forward to it."],
];

export const testimonials: Testimonial[] = rows.map(([name, trip, quote], i) => ({
  id: name, name, trip, quote, photo: photos.travelers[i],
}));
