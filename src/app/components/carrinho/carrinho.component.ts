import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CartService } from "../../services/cart.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-carrinho",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="cart-page animate-fade">
      <h2 class="section-title">🛒 Seu Carrinho</h2>
      @if (cartService.itemsList().length === 0) {
        <div class="empty-cart">
          <div class="empty-emoji">🛒</div>
          <h3>Seu carrinho está vazio</h3>
          <p>Adicione itens do cardápio ou combos promocionais!</p>
          <button class="btn btn-success" (click)="router.navigate(['/menu'])">
            📋 Ver Cardápio
          </button>
        </div>
      } @else {
        <div class="cart-section">
          @for (
            item of cartService.itemsList();
            track item.id;
            let i = $index
          ) {
            <div class="cart-item">
              <img [src]="item.image" [alt]="item.name" class="cart-thumb" />
              <div class="cart-item-info">
                <div class="cart-item-name">{{ item.name }}</div>
                <div class="cart-item-price">
                  {{
                    item.price * item.qty | currency: "BRL" : "symbol" : "1.2-2"
                  }}
                </div>
              </div>
              <div class="cart-qty">
                <button (click)="cartService.decreaseQuantity(i)">−</button>
                <span>{{ item.qty }}</span>
                <button (click)="cartService.increaseQuantity(i)">+</button>
              </div>
              <button class="btn-remove" (click)="cartService.removeItem(i)">
                ✕
              </button>
            </div>
          }
          <!-- ... resto do template mantido ... -->
        </div>
      }
    </section>
  `,
  styles: [
    `
      .cart-thumb {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border-radius: 8px;
        margin-right: 12px;
        flex-shrink: 0;
      }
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
      .cart-section {
        background: linear-gradient(145deg, #16213e, #0f3460);
        border-radius: 20px;
        padding: 25px;
      }
      .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #2a2a4a;
      }
      .cart-item:last-child {
        border-bottom: none;
      }
      .cart-item-name {
        font-weight: 600;
      }
      .cart-item-price {
        color: #4ecca3;
        font-weight: 700;
      }
      .cart-qty {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .cart-qty button {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid #e94560;
        background: transparent;
        color: #e94560;
        font-size: 1.2em;
        cursor: pointer;
      }
      .cart-qty button:hover {
        background: #e94560;
        color: white;
      }
      .cart-qty span {
        font-weight: 700;
        font-size: 1.1em;
        min-width: 24px;
        text-align: center;
      }
      .btn-remove {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        background: #e94560;
        color: white;
        cursor: pointer;
        font-size: 1em;
      }
      .cart-total {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        padding-top: 20px;
        border-top: 2px solid #e94560;
        font-size: 1.4em;
        font-weight: 800;
      }
      .total-value {
        color: #4ecca3;
      }
      .cart-actions {
        display: flex;
        gap: 10px;
        margin-top: 20px;
        flex-wrap: wrap;
      }
      .btn {
        padding: 10px 20px;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        font-weight: 700;
        flex: 1;
      }
      .btn-success {
        background: linear-gradient(135deg, #4ecca3, #36b08a);
        color: #1a1a2e;
      }
      .btn-warning {
        background: linear-gradient(135deg, #ffd700, #ffaa00);
        color: #1a1a2e;
      }
    `,
  ],
})
export class CarrinhoComponent {
  cartService = inject(CartService);
  router = inject(Router);
}
