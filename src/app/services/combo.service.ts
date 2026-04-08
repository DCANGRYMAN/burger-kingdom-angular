import { Injectable, signal } from '@angular/core';
import { Combo } from '../models/combo.model';

@Injectable({ providedIn: 'root' })
export class ComboService {
  private readonly combos = signal<Combo[]>([
    { id: 'combo1', name: '🌟 Combo Smash Duplo', items: [
      { name: '2x Smash Clássico', emoji: '🍔' }, { name: 'Batata Frita Grande', emoji: '🍟' }, { name: '2x Refrigerante 500ml', emoji: '🥤' }
    ], originalPrice: 76.70, discount: 18.00, price: 58.70, emoji: '🌟', savings: 18.00 },
    { id: 'combo2', name: '👑 Combo Bacon Supreme', items: [
      { name: 'Bacon Supreme', emoji: '🥓' }, { name: 'Batata Cheddar & Bacon', emoji: '🧀' }, { name: 'Milkshake Clássico', emoji: '🥛' }
    ], originalPrice: 68.70, discount: 15.00, price: 53.70, emoji: '👑', savings: 15.00 },
    { id: 'combo3', name: '🎉 Combo Família (4 pessoas)', items: [
      { name: '4x Hambúrgueres à escolha', emoji: '🍔' }, { name: '2x Batata Frita Grande', emoji: '🍟' }, { name: '4x Refrigerante 500ml', emoji: '🥤' }, { name: '1x Onion Rings', emoji: '🧅' }
    ], originalPrice: 175.50, discount: 45.00, price: 130.50, emoji: '🎉', savings: 45.00 },
    { id: 'combo4', name: '💪 Combo Fitness', items: [
      { name: 'Veggie Green', emoji: '🌱' }, { name: 'Salada Caesar', emoji: '🥗' }, { name: 'Suco Natural 400ml', emoji: '🧃' }
    ], originalPrice: 64.70, discount: 14.00, price: 50.70, emoji: '💪', savings: 14.00 },
    { id: 'combo5', name: '🍫 Combo Doce Tentação', items: [
      { name: 'Chicken Crispy', emoji: '🐔' }, { name: 'Nuggets (8 un)', emoji: '🍗' }, { name: 'Brownie com Sorvete', emoji: '🍫' }, { name: 'Milkshake Premium', emoji: '🍫' }
    ], originalPrice: 82.60, discount: 20.00, price: 62.60, emoji: '🍫', savings: 20.00 },
    { id: 'combo6', name: '🏆 Combo Premium Wagyu', items: [
      { name: 'Truffle Deluxe', emoji: '🍄' }, { name: 'Mac & Cheese Bites', emoji: '🧈' }, { name: 'Milkshake Premium', emoji: '🍫' }, { name: 'Petit Gâteau', emoji: '🎂' }
    ], originalPrice: 120.60, discount: 28.00, price: 92.60, emoji: '🏆', savings: 28.00 },
    { id: 'combo7', name: '🌙 Combo Noite Especial', items: [
      { name: 'Double Trouble', emoji: '🍔' }, { name: 'Onion Rings', emoji: '🧅' }, { name: '2x Chá Gelado Artesanal', emoji: '🍵' }, { name: 'Churros (4 un)', emoji: '🥖' }
    ], originalPrice: 101.40, discount: 25.00, price: 76.40, emoji: '🌙', savings: 25.00 },
    { id: 'combo8', name: '🐟 Combo Pescado', items: [
      { name: 'Fish & Chips Burger', emoji: '🐟' }, { name: 'Batata Frita Clássica', emoji: '🍟' }, { name: 'Suco Natural 400ml', emoji: '🧃' }
    ], originalPrice: 56.70, discount: 12.00, price: 44.70, emoji: '🐟', savings: 12.00 },
    { id: 'combo9', name: '🎊 Combo Happy Hour', items: [
      { name: '2x Smash Clássico', emoji: '🍔' }, { name: 'Nuggets (8 un)', emoji: '🍗' }, { name: '2x Refrigerante 500ml', emoji: '🥤' }, { name: 'Sundae Especial', emoji: '🍨' }
    ], originalPrice: 96.40, discount: 22.00, price: 74.40, emoji: '🎊', savings: 22.00 },
    { id: 'combo10', name: '🔥 Combo BBQ Monster', items: [
      { name: 'BBQ Monster', emoji: '👹' }, { name: 'Onion Rings', emoji: '🧅' }, { name: 'Batata Cheddar & Bacon', emoji: '🧀' }, { name: 'Milkshake Premium', emoji: '🍫' }
    ], originalPrice: 105.60, discount: 26.00, price: 79.60, emoji: '🔥', savings: 26.00 },
  ]);

  combos = this.combos.asReadonly();

  getComboById(id: string): Combo | undefined {
    return this.combos().find(c => c.id === id);
  }

  getSavingsPercentage(combo: Combo): number {
    return Math.round((combo.savings / combo.originalPrice) * 100);
  }
}
