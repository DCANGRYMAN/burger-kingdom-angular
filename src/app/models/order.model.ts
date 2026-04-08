export interface Order {
  number: string;
  items: {
    id: number | string;
    name: string;
    price: number;
    qty: number;
    image: string; // ✅ Alterado de emoji para image
    isCombo: boolean;
  }[];
  customer: {
    name: string;
    phone: string;
    address: string;
    paymentMethod: string;
    observations: string;
  };
  total: number;
  status: 'preparing' | 'ready' | 'delivered';
  date: string;
  time: string;
}