export interface CartItem {
  id: number | string;
  name: string;
  price: number;
  qty: number;
  image: string; // ✅ Alterado de emoji para image
  isCombo: boolean;
}