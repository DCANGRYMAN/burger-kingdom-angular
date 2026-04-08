export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}
