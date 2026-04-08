export interface ComboItem {
  name: string;
  emoji: string;
}

export interface Combo {
  id: string;
  name: string;
  items: ComboItem[];
  originalPrice: number;
  discount: number;
  price: number;
  emoji: string;
  savings: number;
}
