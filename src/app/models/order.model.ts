export interface Order {
  number: string;
  items: {
    id: number | string;
    name: string;
    price: number;
    qty: number;
    emoji: string;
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
