import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { MenuItem } from '../models/menu-item.model';
import { Combo } from '../models/combo.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>([]);

  itemsList = this.items.asReadonly();

  totalItems = computed(() =>
    this.items().reduce((sum, item) => sum + item.qty, 0)
  );

  totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + (item.price * item.qty), 0)
  );

  addItemFromMenu(menuItem: MenuItem): void {
    const existing = this.items().find(i => i.id === menuItem.id);
    if (existing) {
      existing.qty++;
      this.items.update(items => [...items]);
    } else {
      const newItem: CartItem = {
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        qty: 1,
        image: menuItem.image, // ✅ Corrigido
        isCombo: false
      };
      this.items.update(items => [...items, newItem]);
    }
  }

  addItemFromCombo(combo: Combo): void {
    const existing = this.items().find(i => i.id === combo.id);
    if (existing) {
      existing.qty++;
      this.items.update(items => [...items]);
    } else {
      const newItem: CartItem = {
        id: combo.id,
        name: combo.name,
        price: combo.price,
        qty: 1,
        image: combo.image, // ✅ Corrigido
        isCombo: true
      };
      this.items.update(items => [...items, newItem]);
    }
  }

  increaseQuantity(index: number): void {
    this.items.update(items => {
      const updated = [...items];
      updated[index].qty++;
      return updated;
    });
  }

  decreaseQuantity(index: number): void {
    this.items.update(items => {
      const updated = [...items];
      updated[index].qty--;
      if (updated[index].qty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      return updated;
    });
  }

  removeItem(index: number): void {
    this.items.update(items => items.filter((_, i) => i !== index));
  }

  clearCart(): void {
    this.items.set([]);
  }
}