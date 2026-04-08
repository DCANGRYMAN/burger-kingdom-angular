import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CartService } from "../../services/cart.service";
import { OrderService } from "../../services/order.service";

@Component({
  selector: "app-nav",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="nav-tabs">
      <a routerLink="/menu" routerLinkActive="active" class="nav-tab"
        >Cardápio</a
      >
      <a routerLink="/combos" routerLinkActive="active" class="nav-tab"
        >Combos</a
      >
      <a routerLink="/cart" routerLinkActive="active" class="nav-tab">
        Carrinho
        @if (cartService.totalItems() > 0) {
          <span class="badge">{{ cartService.totalItems() }}</span>
        }
      </a>
      <a routerLink="/checkout" routerLinkActive="active" class="nav-tab"
        >Pedido</a
      >
      <a routerLink="/orders" routerLinkActive="active" class="nav-tab">
        Pedidos
        <span class="badge">{{ orderService.ordersList().length }}</span>
      </a>
    </nav>
  `,
  styles: [
    `
      .nav-tabs {
        display: flex;
        gap: 8px;
        margin: 20px 0;
        flex-wrap: wrap;
        justify-content: center;
      }
      .nav-tab {
        padding: 12px 24px;
        border: 2px solid #e94560;
        background: transparent;
        color: #e94560;
        border-radius: 30px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s;
      }
      .nav-tab:hover,
      .nav-tab.active {
        background: #e94560;
        color: white;
        transform: translateY(-2px);
      }
      .badge {
        background: #0f3460;
        color: white;
        border-radius: 50%;
        padding: 2px 8px;
        font-size: 0.8em;
        margin-left: 6px;
      }
    `,
  ],
})
export class NavComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService); // ✅ Injetado corretamente
}
