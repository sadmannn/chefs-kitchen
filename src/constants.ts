import { Feature, MenuItem } from './types';

export const CHEF_NAME = "Shampa Rahman";
export const RESTAURANT_NAME = "Chef's Kitchen";
export const ADDRESS = "Rangpur, Bangladesh";

export const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "Story", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Experience", href: "#experience" },
  { name: "Reservations", href: "#reservation" },
];

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop", // Cocktail/Drink
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop", // Interior
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop", // Food
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000&auto=format&fit=crop", // Fine Dining plate (Updated)
];

export const FEATURES: Feature[] = [
  {
    id: '1',
    title: "Elegant Dining",
    subtitle: "A symphony of taste and ambiance.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: '2',
    title: "Signature Sushi",
    subtitle: "Freshness from the ocean to your plate.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: '3',
    title: "Artisan Steaks",
    subtitle: "Perfectly aged, masterfully grilled.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: '4',
    title: "Craft Cocktails",
    subtitle: "Mixology reimagined for the connoisseur.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
    link: "#"
  }
];

export const MENU_PREVIEW: MenuItem[] = [
  {
    id: '1',
    name: "Truffle Risotto",
    description: "Arborio rice, black truffle oil, parmesan crisp, and wild forest mushrooms.",
    price: "$24",
    category: 'main',
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '2',
    name: "Pan-Seared Scallops",
    description: "Jumbo scallops, cauliflower purée, crispy pancetta, and herb oil.",
    price: "$32",
    category: 'starter',
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '3',
    name: "Wagyu Beef Carpaccio",
    description: "Thinly sliced raw wagyu, capers, arugula, truffle aioli, and shaved pecorino.",
    price: "$28",
    category: 'starter',
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"
  }
];