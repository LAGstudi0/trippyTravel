import type { CategoryId, Trip } from "@/types";
import { photos } from "./photos";

type Row = [
  id: keyof typeof photos & string, title: string, country: string, badge: string,
  categories: CategoryId[], rating: number, days: number, places: number, price: number,
  author: number, highlights: string[],
];

const authors = ["Maya Lindqvist", "Jonas Weber", "Priya Raman", "Elena Costa"];

const rows: Row[] = [
  ["vegas", "Neon and Canyons: Four Days in Las Vegas", "United States", "One base", ["tip", "domestic", "city"], 4.7, 4, 18, 232, 0,
    ["Stay on the Strip the whole way through", "See the Grand Canyon from a helicopter", "Catch sunset at Red Rock Canyon"]],
  ["mexico", "Mexico City, Layer by Layer", "Mexico", "One base", ["tip", "city"], 4.6, 5, 24, 472, 1,
    ["One hotel, a new neighbourhood each day", "Ancient ruins to the leafy parks of Coyoacán", "Taco counters the locals queue for"]],
  ["cancun", "A Week in Cancún: Ruins, Reefs and Slow Beaches", "Mexico", "Two bases", ["tip", "beach", "family"], 4.6, 7, 22, 615, 2,
    ["Split your stay with Playa del Carmen", "Swim in a freshwater cenote before the crowds", "Day trip to Chichén Itzá"]],
  ["costa", "Western Costa Rica, Jungle to Ocean", "Costa Rica", "Road trip", ["tip", "road", "family"], 4.8, 10, 31, 1180, 3,
    ["Self-drive loop with easy daily legs", "Hanging bridges above the cloud forest", "Finish on a quiet Pacific beach"]],
  ["lisbon", "Lisbon and Sintra Without the Rush", "Portugal", "One base", ["tip", "city"], 4.5, 5, 27, 398, 0,
    ["Ride the old trams up to the viewpoints", "A full day among Sintra’s palaces", "Fado night in a tiny Alfama room"]],
  ["ireland", "Both Sides of Ireland in One Loop", "Ireland", "Road trip", ["tip", "road"], 4.7, 9, 29, 905, 1,
    ["Cliffs, causeways and coastal villages", "Small family-run places to sleep", "Pubs with live music, picked by ear"]],
  ["iceland", "South Iceland, All the Way East", "Iceland", "Road trip", ["tip", "road"], 4.9, 8, 34, 1340, 2,
    ["Waterfalls you can walk behind", "Glacier lagoon at golden hour", "Hot pools away from the tour buses"]],
  ["sicily", "Sicily: Old Towns and Sea Air", "Italy", "Road trip", ["road", "beach"], 4.6, 8, 26, 760, 3,
    ["Baroque towns in the island’s southeast", "Morning on the slopes of Etna", "Swim stops between every drive"]],
  ["kauai", "Kauaʻi: Into the Green", "United States", "Two bases", ["domestic", "beach", "family"], 4.8, 7, 21, 1090, 0,
    ["Coastline views from the north shore", "Gentle hikes with big payoffs", "Shave ice and food truck dinners"]],
  ["canaria", "Gran Canaria, Island of Contrasts", "Spain", "One base", ["beach", "family"], 4.4, 6, 19, 540, 1,
    ["Dunes in the morning, mountains by noon", "White-walled villages in the hills", "A calm base near the sea"]],
];

export const trips: Trip[] = rows.map(
  ([id, title, country, badge, categories, rating, days, places, price, author, highlights]) => ({
    id, title, country, badge, categories, rating, days, places, price, highlights,
    author: { name: authors[author], avatar: photos.portraits[author] },
    photos: photos[id] as Trip["photos"],
  }),
);
