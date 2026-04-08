export interface CartItem {
  id: number | string;
  name: string;
  price: number;
  qty: number;
  emoji: string;
  isCombo: boolean;
}
