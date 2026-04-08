import { Injectable, signal } from '@angular/core';
import { Combo } from '../models/combo.model';

@Injectable({ providedIn: 'root' })
export class ComboService {
  private readonly _combos = signal<Combo[]>([
    { id: 'combo1', name: '🌟 Combo Smash Duplo', items: [{ name: '2x Smash Clássico' }, { name: 'Batata Frita Grande' }, { name: '2x Refrigerante 500ml' }], originalPrice: 76.70, discount: 18.00, price: 58.70, image: 'assets/img/combos/combo-smash-duplo.jpg', savings: 18.00 },
    { id: 'combo2', name: '👑 Combo Bacon Supreme', items: [{ name: 'Bacon Supreme' }, { name: 'Batata Cheddar & Bacon' }, { name: 'Milkshake Clássico' }], originalPrice: 68.70, discount: 15.00, price: 53.70, image: 'assets/img/combos/combo-bacon-supreme.jpg', savings: 15.00 },
    { id: 'combo3', name: '🎉 Combo Família', items: [{ name: '4x Hambúrgueres à escolha' }, { name: '2x Batata Frita Grande' }, { name: '4x Refrigerante 500ml' }, { name: '1x Onion Rings' }], originalPrice: 175.50, discount: 45.00, price: 130.50, image: 'assets/img/combos/combo-familia.jpg', savings: 45.00 },
    { id: 'combo4', name: '💪 Combo Fitness', items: [{ name: 'Veggie Green' }, { name: 'Salada Caesar' }, { name: 'Suco Natural 400ml' }], originalPrice: 64.70, discount: 14.00, price: 50.70, image: 'assets/img/combos/combo-fitness.jpg', savings: 14.00 },
    { id: 'combo5', name: '🍫 Combo Doce Tentação', items: [{ name: 'Chicken Crispy' }, { name: 'Nuggets (8 un)' }, { name: 'Brownie com Sorvete' }, { name: 'Milkshake Premium' }], originalPrice: 82.60, discount: 20.00, price: 62.60, image: 'assets/img/combos/combo-doce-tentacao.jpg', savings: 20.00 },
    { id: 'combo6', name: '🏆 Combo Premium Wagyu', items: [{ name: 'Truffle Deluxe' }, { name: 'Mac & Cheese Bites' }, { name: 'Milkshake Premium' }, { name: 'Petit Gâteau' }], originalPrice: 120.60, discount: 28.00, price: 92.60, image: 'assets/img/combos/combo-premium-wagyu.jpg', savings: 28.00 },
    { id: 'combo7', name: '🌙 Combo Noite Especial', items: [{ name: 'Double Trouble' }, { name: 'Onion Rings' }, { name: '2x Chá Gelado Artesanal' }, { name: 'Churros (4 un)' }], originalPrice: 101.40, discount: 25.00, price: 76.40, image: 'assets/img/combos/combo-noite-especial.jpg', savings: 25.00 },
    { id: 'combo8', name: '🐟 Combo Pescado', items: [{ name: 'Fish & Chips Burger' }, { name: 'Batata Frita Clássica' }, { name: 'Suco Natural 400ml' }], originalPrice: 56.70, discount: 12.00, price: 44.70, image: 'assets/img/combos/combo-pescado.jpg', savings: 12.00 },
    { id: 'combo9', name: '🎊 Combo Happy Hour', items: [{ name: '2x Smash Clássico' }, { name: 'Nuggets (8 un)' }, { name: '2x Refrigerante 500ml' }, { name: 'Sundae Especial' }], originalPrice: 96.40, discount: 22.00, price: 74.40, image: 'assets/img/combos/combo-happy-hour.jpg', savings: 22.00 },
    { id: 'combo10', name: '🔥 Combo BBQ Monster', items: [{ name: 'BBQ Monster' }, { name: 'Onion Rings' }, { name: 'Batata Cheddar & Bacon' }, { name: 'Milkshake Premium' }], originalPrice: 105.60, discount: 26.00, price: 79.60, image: 'assets/img/combos/combo-bbq-monster.jpg', savings: 26.00 }
  ]);

  readonly combos = this._combos.asReadonly();

  getComboById(id: string): Combo | undefined {
    return this._combos().find(c => c.id === id);
  }

  getSavingsPercentage(combo: Combo): number {
    return Math.round((combo.savings / combo.originalPrice) * 100);
  }
}