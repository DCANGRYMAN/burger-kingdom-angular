import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { OrderService } from "../../services/order.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-pedidos",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="orders-page animate-fade">
      <h2 class="section-title">Meus Pedidos</h2>

      @if (orderService.ordersList().length === 0) {
        <div class="empty-cart">
          <h3>Nenhum pedido ainda</h3>
          <p>Faça seu primeiro pedido agora!</p>
          <button class="btn btn-success" (click)="router.navigate(['/menu'])">
            Ver Cardápio
          </button>
        </div>
      } @else {
        @for (order of orderService.ordersList(); track order.number) {
          <div class="order-card">
            <div class="order-card-header">
              <div>
                <strong class="order-number">Pedido {{ order.number }}</strong>
                <div class="order-date">
                  {{ order.date }} às {{ order.time }}
                </div>
              </div>
              <span
                class="order-status"
                [class]="orderService.getStatusClass(order.status)"
              >
                {{ orderService.getStatusLabel(order.status) }}
              </span>
            </div>
            <div class="order-items">
              @for (item of order.items; track item.id) {
                <div class="order-item-row">
                  <span>{{ item.name }} x{{ item.qty }}</span>
                  <span class="item-price">{{
                    item.price * item.qty | currency: "BRL" : "symbol" : "1.2-2"
                  }}</span>
                </div>
              }
            </div>
            <div class="order-total">
              <span>Total</span>
              <span class="total-value">{{
                order.total | currency: "BRL" : "symbol" : "1.2-2"
              }}</span>
            </div>
            <div class="order-info">
              {{ order.customer.name }} |
              {{ order.customer.paymentMethod | uppercase }}
              @if (order.customer.observations) {
                | {{ order.customer.observations }}
              }
            </div>
            @if (order.status !== "delivered") {
              <button
                class="btn btn-warning"
                (click)="orderService.advanceStatus(order.number)"
              >
                Avançar Status
              </button>
            }
          </div>
        }
      }
    </section>
  `,
  styles: [
    `
      .section-title {
        font-size: 1.8em;
        margin: 30px 0 20px;
        padding-bottom: 10px;
        border-bottom: 3px solid #e94560;
      }
      .empty-cart {
        text-align: center;
        padding: 60px 20px;
      }
      .empty-emoji {
        font-size: 4em;
        margin-bottom: 10px;
      }
      .order-card {
        background: linear-gradient(145deg, #16213e, #0f3460);
        border: 1px solid #2a2a4a;
        border-radius: 16px;
        padding: 20px;
        margin-bottom: 15px;
      }
      .order-card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        flex-wrap: wrap;
        gap: 10px;
      }
      .order-number {
        font-size: 1.2em;
      }
      .order-date {
        color: #888;
        font-size: 0.9em;
        margin-top: 4px;
      }
      .order-status {
        padding: 4px 14px;
        border-radius: 20px;
        font-size: 0.85em;
        font-weight: 700;
      }
      .status-preparing {
        background: #ffd700;
        color: #1a1a2e;
      }
      .status-ready {
        background: #4ecca3;
        color: #1a1a2e;
      }
      .status-delivered {
        background: #888;
        color: white;
      }
      .order-items {
        margin-top: 10px;
      }
      .order-item-row {
        display: flex;
        justify-content: space-between;
        padding: 6px 0;
        border-bottom: 1px solid #2a2a4a;
      }
      .item-price {
        color: #4ecca3;
      }
      .order-total {
        display: flex;
        justify-content: space-between;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 2px solid #e94560;
        font-weight: 800;
        font-size: 1.2em;
      }
      .total-value {
        color: #4ecca3;
      }
      .order-info {
        color: #aaa;
        font-size: 0.9em;
        margin-top: 8px;
      }
      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        font-weight: 700;
        margin-top: 12px;
      }
      .btn-warning {
        background: linear-gradient(135deg, #ffd700, #ffaa00);
        color: #1a1a2e;
      }
      .btn-success {
        background: linear-gradient(135deg, #4ecca3, #36b08a);
        color: #1a1a2e;
      }
    `,
  ],
})
export class PedidosComponent {
  orderService = inject(OrderService);
  router = inject(Router);
}
