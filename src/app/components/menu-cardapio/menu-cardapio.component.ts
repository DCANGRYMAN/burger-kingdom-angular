import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MenuService } from "../../services/menu.service";
import { CartService } from "../../services/cart.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-menu-cardapio",
  standalone: true,
  imports: [CommonModule],
  // ... imports e classe mantidos ...
  template: `
    <section class="menu-page animate-fade">
      <h2 class="section-title">📋 Nosso Cardápio</h2>
      <div class="category-filter">
        <button
          class="filter-btn"
          [class.active]="selectedCategory === 'all'"
          (click)="selectedCategory = 'all'"
        >
          🍽️ Todos
        </button>
        @for (cat of menuService.categories(); track cat.id) {
          <button
            class="filter-btn"
            [class.active]="selectedCategory === cat.id"
            (click)="selectedCategory = cat.id"
          >
            {{ cat.icon }} {{ cat.name }}
          </button>
        }
      </div>
      <div class="menu-grid">
        @for (item of filteredItems(); track item.id) {
          <div class="menu-item">
            <img
              [src]="item.image"
              [alt]="item.name"
              class="product-img"
              loading="lazy"
            />
            <div class="item-header">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-price">{{
                item.price | currency: "BRL" : "symbol" : "1.2-2"
              }}</span>
            </div>
            <p class="item-desc">{{ item.description }}</p>
            <button class="btn btn-primary" (click)="addToCart(item)">
              🛒 Adicionar ao Carrinho
            </button>
          </div>
        }
      </div>
    </section>
  `,
  styles: [
    `
      /* ... estilos anteriores mantidos ... */
      .product-img {
        width: 100%;
        height: 180px;
        object-fit: cover;
        border-radius: 12px;
        margin-bottom: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        transition: transform 0.3s ease;
      }
      .menu-item:hover .product-img {
        transform: scale(1.03);
      }
      .section-title {
        font-size: 1.8em;
        margin: 30px 0 20px;
        padding-bottom: 10px;
        border-bottom: 3px solid #e94560;
      }
      .category-filter {
        display: flex;
        gap: 8px;
        margin-bottom: 20px;
        flex-wrap: wrap;
      }
      .filter-btn {
        padding: 8px 16px;
        border: 1px solid #2a2a4a;
        background: transparent;
        color: #aaa;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s;
        font-size: 0.9em;
      }
      .filter-btn:hover,
      .filter-btn.active {
        border-color: #e94560;
        color: #e94560;
        background: rgba(233, 69, 96, 0.1);
      }
      .menu-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
      }
      .menu-item {
        background: linear-gradient(145deg, #16213e, #1a1a2e);
        border: 1px solid #2a2a4a;
        border-radius: 16px;
        padding: 20px;
        transition: all 0.3s;
      }
      .menu-item:hover {
        border-color: #e94560;
        transform: translateY(-3px);
      }
      .item-emoji {
        font-size: 2em;
        margin-bottom: 10px;
      }
      .item-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .item-name {
        font-size: 1.2em;
        font-weight: 700;
      }
      .item-price {
        font-size: 1.3em;
        color: #4ecca3;
        font-weight: 800;
      }
      .item-desc {
        color: #aaa;
        font-size: 0.9em;
        margin-bottom: 15px;
        line-height: 1.4;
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
      }
      .btn-primary:hover {
        transform: scale(1.03);
        box-shadow: 0 4px 15px rgba(233, 69, 96, 0.4);
      }
    `,
  ],
})
export class MenuCardapioComponent {
  menuService = inject(MenuService);
  cartService = inject(CartService);
  router = inject(Router);

  selectedCategory = "all"; // ✅ String normal, sem ()

  filteredItems = () =>
    this.menuService.getItemsByCategory(this.selectedCategory);

  addToCart(item: any): void {
    this.cartService.addItemFromMenu(item);
  }
}
