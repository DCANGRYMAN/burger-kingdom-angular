import { Injectable, signal } from '@angular/core';
import { Order } from '../models/order.model';
import { CartItem } from '../models/cart-item.model';
import { Customer } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly orders = signal<Order[]>([]);
  private orderCounter = 100;

  ordersList = this.orders.asReadonly();

  createOrder(items: CartItem[], customer: Customer, total: number): Order {
    this.orderCounter++;
    const order: Order = {
      number: '#' + this.orderCounter,
      items: items.map(i => ({ ...i })),
      customer: { ...customer },
      total,
      status: 'preparing',
      date: new Date().toLocaleDateString('pt-BR'),
      time: new Date().toLocaleTimeString('pt-BR')
    };
    this.orders.update(orders => [...orders, order]);
    return order;
  }

  advanceStatus(orderNumber: string): void {
    this.orders.update(orders =>
      orders.map(order => {
        if (order.number === orderNumber) {
          const flow: Record<string, string> = { preparing: 'ready', ready: 'delivered' };
          return { ...order, status: (flow[order.status] || order.status) as Order['status'] };
        }
        return order;
      })
    );
  }

  getStatusLabel(status: Order['status']): string {
    const labels: Record<string, string> = {
      preparing: '🔥 Preparando',
      ready: '✅ Pronto',
      delivered: '📦 Entregue'
    };
    return labels[status] || status;
  }

  getStatusClass(status: Order['status']): string {
    const classes: Record<string, string> = {
      preparing: 'status-preparing',
      ready: 'status-ready',
      delivered: 'status-delivered'
    };
    return classes[status] || '';
  }
}
