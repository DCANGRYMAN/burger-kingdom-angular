export interface ComboItem {
  name: string;
}

export interface Combo {
  id: string;
  name: string;
  items: ComboItem[];
  originalPrice: number;
  discount: number;
  price: number;
  image: string; // ✅ Caminho da imagem
  savings: number;
}