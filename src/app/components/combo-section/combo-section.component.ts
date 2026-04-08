import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ComboService } from "../../services/combo.service";
import { CartService } from "../../services/cart.service";

@Component({
  selector: "app-combo-section",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="combos-page animate-fade">
      <h2 class="section-title">🎯 Combos Promocionais</h2>
      <p class="subtitle">Escolha um combo e economize!</p>

      @for (combo of comboService.combos(); track combo.id) {
        <div class="combo-card">
          <img
            [src]="combo.image"
            [alt]="combo.name"
            class="combo-img"
            loading="lazy"
          />
          <div class="combo-badge">
            {{ comboService.getSavingsPercentage(combo) }}% OFF
          </div>
          <h3 class="combo-name">{{ combo.name }}</h3>
          <ul class="combo-items">
            @for (item of combo.items; track item.name) {
              <li>✓ {{ item.name }}</li>
            }
          </ul>
          <div class="combo-prices">
            <span class="old-price">{{
              combo.originalPrice | currency: "BRL" : "symbol" : "1.2-2"
            }}</span>
            <span class="new-price">{{
              combo.price | currency: "BRL" : "symbol" : "1.2-2"
            }}</span>
            <span class="savings"
              >Economia:
              {{ combo.savings | currency: "BRL" : "symbol" : "1.2-2" }}</span
            >
          </div>
          <button class="btn btn-primary" (click)="addComboToCart(combo)">
            🛒 Adicionar Combo ao Carrinho
          </button>
        </div>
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
      .subtitle {
        color: #aaa;
        margin-bottom: 20px;
      }
      .combo-card {
        background: linear-gradient(135deg, #16213e, #0f3460);
        border: 2px solid #e94560;
        border-radius: 20px;
        padding: 25px;
        margin-bottom: 20px;
        position: relative;
        overflow: hidden;
        transition: transform 0.3s;
      }
      .combo-card:hover {
        transform: translateY(-5px);
      }
      .combo-badge {
        position: absolute;
        top: 15px;
        right: -35px;
        background: #ffd700;
        color: #1a1a2e;
        padding: 5px 40px;
        font-weight: 800;
        font-size: 0.85em;
        transform: rotate(45deg);
      }
      .combo-img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 14px;
        margin-bottom: 15px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      }
      .combo-name {
        font-size: 1.5em;
        color: #ffd700;
        margin-bottom: 10px;
      }
      .combo-items {
        list-style: none;
        margin: 10px 0;
      }
      .combo-items li {
        padding: 4px 0 4px 20px;
        position: relative;
        color: #ccc;
      }
      .combo-items li::before {
        content: "✓";
        position: absolute;
        left: 0;
        color: #4ecca3;
        font-weight: bold;
      }
      .combo-prices {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-top: 15px;
        flex-wrap: wrap;
      }
      .old-price {
        text-decoration: line-through;
        color: #888;
        font-size: 1.1em;
      }
      .new-price {
        font-size: 2em;
        color: #4ecca3;
        font-weight: 800;
      }
      .savings {
        background: #e94560;
        color: white;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.85em;
        font-weight: 600;
      }
      .btn {
        padding: 10px 20px;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        font-weight: 700;
        transition: all 0.3s;
      }
      .btn-primary {
        background: linear-gradient(135deg, #e94560, #c23152);
        color: white;
        width: 100%;
        margin-top: 15px;
      }
    `,
  ],
})
export class ComboSectionComponent {
  comboService = inject(ComboService);
  cartService = inject(CartService);

  addComboToCart(combo: any): void {
    this.cartService.addItemFromCombo(combo);
  }
}
