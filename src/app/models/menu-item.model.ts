export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string; // ✅ Caminho da imagem
}

export interface Category {
  id: string;
  name: string;
  icon: string; // ícone de categoria (pode manter emoji ou usar SVG)
}