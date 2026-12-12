export type CategoryId = "tip" | "domestic" | "road" | "city" | "beach" | "family";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface Photo {
  src: string;
  alt: string;
  credit: string;
}

export interface Trip {
  id: string;
  title: string;
  country: string;
  badge: string;
  categories: CategoryId[];
  rating: number;
  days: number;
  places: number;
  price: number;
  highlights: string[];
  author: { name: string; avatar: Photo };
  photos: Photo[];
}

export interface Testimonial {
  id: string;
  name: string;
  trip: string;
  quote: string;
  photo: Photo;
}
