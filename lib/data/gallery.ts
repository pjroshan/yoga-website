import { photos } from "@/lib/data/images";

export type GalleryItem = {
  id: string;
  title: string;
  category: "Yoga sessions" | "Meditation" | "Sound healing" | "Events" | "Healthy food" | "Nature";
  image: string;
  aspect: "tall" | "wide" | "square";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Morning therapeutic practice",
    category: "Yoga sessions",
    image: photos.gallery.yoga1,
    aspect: "tall",
  },
  {
    id: "2",
    title: "Guided meditation circle",
    category: "Meditation",
    image: photos.gallery.meditation1,
    aspect: "square",
  },
  {
    id: "3",
    title: "Crystal bowl sound bath",
    category: "Sound healing",
    image: photos.gallery.sound1,
    aspect: "wide",
  },
  {
    id: "4",
    title: "Community wellness workshop",
    category: "Events",
    image: photos.gallery.event1,
    aspect: "square",
  },
  {
    id: "5",
    title: "Nourishing sattvic bowl",
    category: "Healthy food",
    image: photos.gallery.food1,
    aspect: "tall",
  },
  {
    id: "6",
    title: "Quiet forest light",
    category: "Nature",
    image: photos.gallery.nature1,
    aspect: "wide",
  },
  {
    id: "7",
    title: "Prenatal gentle flow",
    category: "Yoga sessions",
    image: photos.gallery.yoga2,
    aspect: "square",
  },
  {
    id: "8",
    title: "Breathwork at dusk",
    category: "Meditation",
    image: photos.gallery.meditation2,
    aspect: "tall",
  },
  {
    id: "9",
    title: "Evening sound immersion",
    category: "Sound healing",
    image: photos.gallery.sound2,
    aspect: "square",
  },
  {
    id: "10",
    title: "Open studio gathering",
    category: "Events",
    image: photos.gallery.event2,
    aspect: "wide",
  },
  {
    id: "11",
    title: "Herbal tea ritual",
    category: "Healthy food",
    image: photos.gallery.food2,
    aspect: "square",
  },
  {
    id: "12",
    title: "Sunrise over still water",
    category: "Nature",
    image: photos.gallery.nature2,
    aspect: "tall",
  },
];
