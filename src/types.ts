export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'starter' | 'main' | 'dessert' | 'drink';
  image?: string;
}

export interface Feature {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export interface Review {
  id: number;
  name: string;
  comment: string;
  rating: number;
}
