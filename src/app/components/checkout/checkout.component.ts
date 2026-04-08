import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="checkout-page animate-fade">
      <h2 class="section-title">📦 Finalizar Pedido</h2>
      
      @if (cartService.itemsList().length === 0) {
        <div class="empty-cart">
          <div class="empty-emoji">📦</div>
          <h3>Carrinho vazio!</h3>
          <p>Adicione itens antes de finalizar o pedido.</p>
          <button class="btn btn-success" (click)="router.navigate(['/menu'])">📋 Ver Cardápio</button>
        </div>
      } @else {
        <div class="cart-section">
          <h3>📋 Resumo do Pedido</h3>
          @for (item of cartService.itemsList(); track item.id) {
            <div class="cart-item">
              <span>{{ item.emoji }} {{ item.name }} x{{ item.qty }}</span>
              <span class="cart-item-price">{{ item.price * item.qty | currency:'BRL':'symbol':'1.2-2' }}</span>
            </div>
          }
          <div class="cart-total">
            <span>Total:</span>
            <span class="total-value">{{ cartService.totalPrice() | currency:'BRL':'symbol':'1.2-2' }}</span>
          </div>
        </div>

        <form class="order-form" (ngSubmit)="submitOrder()">
          <h3>👤 Dados para Entrega</h3>
          <div class="form-group">
            <label>Nome Completo *</label>
            <input type="text" [(ngModel)]="customer.name" name="name" placeholder="Seu nome" required />
          </div>
          <div class="form-group">
            <label>Telefone / WhatsApp *</label>
            <input type="tel" [(ngModel)]="customer.phone" name="phone" placeholder="(11) 99999-9999" required />
          </div>
          <div class="form-group">
            <label>Endereço de Entrega *</label>
            <textarea [(ngModel)]="customer.address" name="address" placeholder="Rua, número, bairro..." required></textarea>
          </div>
          <div class="form-group">
            <label>Forma de Pagamento *</label>
            <select [(ngModel)]="customer.paymentMethod" name="payment" required>
              <option value="pix">💠 PIX</option>
              <option value="credit">💳 Cartão de Crédito</option>
              <option value="debit">💳 Cartão de Débito</option>
              <option value="cash">💵 Dinheiro</option>
            </select>
          </div>
          <div class="form-group">
            <label>Observações</label>
            <textarea [(ngModel)]="customer.observations" name="observations" placeholder="Sem cebola, ponto da carne..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-large">✅ Confirmar Pedido</button>
        </form>
      }
    </section>
  `,
  styles: [`
    .section-title { font-size: 1.8em; margin: 30px 0 20px; padding-bottom: 10px; border-bottom: 3px solid #e94560; }
    .empty-cart { text-align: center; padding: 60px 20px; }
    .empty-emoji { font-size: 4em; margin-bottom: 10px; }
    .cart-section, .order-form {
      background: linear-gradient(145deg, #16213e, #0f3460);
      border-radius: 20px; padding: 25px; margin-bottom: 20px;
    }
    .cart-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #2a2a4a; }
    .cart-item-price { color: #4ecca3; font-weight: 700; }
    .cart-total { display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 2px solid #e94560; font-size: 1.4em; font-weight: 800; }
    .total-value { color: #4ecca3; }
    .form-group { margin-bottom: 15px; }
    .form-group label { display: block; margin-bottom: 6px; font-weight: 600; color: #ccc; }
    .form-group input, .form-group textarea, .form-group select {
      width: 100%; padding: 12px 16px; border: 2px solid #2a2a4a;
      border-radius: 12px; background: #1a1a2e; color: #fff; font-size: 1em;
    }
    .form-group textarea { resize: vertical; min-height: 80px; }
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus { outline: none; border-color: #e94560; }
    .btn { padding: 10px 20px; border: none; border-radius: 12px; cursor: pointer; font-weight: 700; transition: all 0.3s; }
    .btn-primary { background: linear-gradient(135deg, #e94560, #c23152); color: white; width: 100%; padding: 14px; font-size: 1.1em; }
    .btn-success { background: linear-gradient(135deg, #4ecca3, #36b08a); color: #1a1a2e; }
  `]
})
export class CheckoutComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);

  customer = {
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'pix',
    observations: ''
  };

  submitOrder(): void {
    if (!this.customer.name || !this.customer.phone || !this.customer.address) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }
    this.orderService.createOrder(
      this.cartService.itemsList(),
      this.customer,
      this.cartService.totalPrice()
    );
    this.cartService.clearCart();
    this.router.navigate(['/orders']);
  }
}
