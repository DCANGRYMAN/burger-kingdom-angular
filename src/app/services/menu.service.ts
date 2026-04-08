import { Injectable, signal } from '@angular/core';
import { MenuItem, Category } from '../models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly categories = signal<Category[]>([
    { id: 'burgers', name: 'Hambúrgueres', emoji: '🍔' },
    { id: 'sides', name: 'Acompanhamentos', emoji: '🍟' },
    { id: 'drinks', name: 'Bebidas', emoji: '🥤' },
    { id: 'desserts', name: 'Sobremesas', emoji: '🍰' },
    { id: 'sauces', name: 'Molhos Especiais', emoji: '🧄' },
  ]);

  private readonly items = signal<MenuItem[]>([
    { id: 1, name: 'Smash Clássico', description: 'Pão brioche, 2x smash 90g, queijo cheddar, cebola caramelizada, picles', price: 28.90, category: 'burgers', emoji: '🍔' },
    { id: 2, name: 'Bacon Supreme', description: 'Pão australiano, burger 180g, bacon crocante, cheddar, molho barbecue', price: 34.90, category: 'burgers', emoji: '🥓' },
    { id: 3, name: 'Double Trouble', description: 'Pão brioche, 2x burger 150g, duplo cheddar, cebola crispy, molho especial', price: 42.90, category: 'burgers', emoji: '🍔' },
    { id: 4, name: 'Chicken Crispy', description: 'Pão de gergelim, frango empanado crocante, maionese de ervas, alface, tomate', price: 29.90, category: 'burgers', emoji: '🐔' },
    { id: 5, name: 'Veggie Green', description: 'Pão integral, burger de grão-de-bico, rúcula, tomate seco, cream cheese', price: 31.90, category: 'burgers', emoji: '🌱' },
    { id: 6, name: 'BBQ Monster', description: 'Pão pretzel, 2x burger 200g, onion rings, bacon, cheddar, molho BBQ defumado', price: 49.90, category: 'burgers', emoji: '👹' },
    { id: 7, name: 'Fish & Chips Burger', description: 'Pão brioche, peixe empanado, tártaro artesanal, alface, tomate', price: 32.90, category: 'burgers', emoji: '🐟' },
    { id: 8, name: 'Truffle Deluxe', description: 'Pão brioche trufado, burger wagyu 180g, queijo brie, cogumelos, aioli trufado', price: 59.90, category: 'burgers', emoji: '🍄' },
    { id: 9, name: 'Batata Frita Clássica', description: 'Porção generosa de batatas fritas crocantes com sal e orégano', price: 14.90, category: 'sides', emoji: '🍟' },
    { id: 10, name: 'Onion Rings', description: 'Anéis de cebola empanados com molho ranch', price: 16.90, category: 'sides', emoji: '🧅' },
    { id: 11, name: 'Nuggets (8 un)', description: 'Nuggets artesanais de peito de frango com molho à escolha', price: 18.90, category: 'sides', emoji: '🍗' },
    { id: 12, name: 'Batata Cheddar & Bacon', description: 'Batata frita coberta com cheddar derretido e bacon crocante', price: 22.90, category: 'sides', emoji: '🧀' },
    { id: 13, name: 'Salada Caesar', description: 'Alface romana, croutons, parmesão, molho caesar artesanal', price: 19.90, category: 'sides', emoji: '🥗' },
    { id: 14, name: 'Mac & Cheese Bites', description: 'Bolinhos de macarrão com queijo empanados, molho marinara', price: 21.90, category: 'sides', emoji: '🧈' },
    { id: 15, name: 'Refrigerante 500ml', description: 'Coca-Cola, Guaraná, Fanta ou Sprite', price: 8.90, category: 'drinks', emoji: '🥤' },
    { id: 16, name: 'Milkshake Clássico', description: 'Chocolate, Morango, Baunilha ou Ovomaltine - 400ml', price: 16.90, category: 'drinks', emoji: '🥛' },
    { id: 17, name: 'Suco Natural 400ml', description: 'Laranja, Limão, Maracujá ou Abacaxi com Hortelã', price: 12.90, category: 'drinks', emoji: '🧃' },
    { id: 18, name: 'Milkshake Premium', description: 'Nutella, KitKat, Oreo ou Paçoca - 500ml', price: 22.90, category: 'drinks', emoji: '🍫' },
    { id: 19, name: 'Água Mineral 500ml', description: 'Com ou sem gás', price: 4.90, category: 'drinks', emoji: '💧' },
    { id: 20, name: 'Chá Gelado Artesanal', description: 'Pêssego, Frutas Vermelhas ou Limão Siciliano - 500ml', price: 10.90, category: 'drinks', emoji: '🍵' },
    { id: 21, name: 'Brownie com Sorvete', description: 'Brownie de chocolate belga com sorvete de baunilha e calda quente', price: 18.90, category: 'desserts', emoji: '🍫' },
    { id: 22, name: 'Churros (4 un)', description: 'Churros recheados com doce de leite e cobertura de chocolate', price: 14.90, category: 'desserts', emoji: '🥖' },
    { id: 23, name: 'Petit Gâteau', description: 'Bolo de chocolate com centro derretido, sorvete de creme', price: 22.90, category: 'desserts', emoji: '🎂' },
    { id: 24, name: 'Sundae Especial', description: 'Sorvete de baunilha, calda de caramelo, chantilly, amendoim', price: 15.90, category: 'desserts', emoji: '🍨' },
    { id: 25, name: 'Molho Especial da Casa', description: 'Blend secreto de maionese, ketchup, mostarda e especiarias', price: 4.90, category: 'sauces', emoji: '🧄' },
    { id: 26, name: 'Molho BBQ Defumado', description: 'Barbecue artesanal com toque defumado', price: 4.90, category: 'sauces', emoji: '🔥' },
    { id: 27, name: 'Molho Ranch Artesanal', description: 'Ranch cremoso com ervas frescas', price: 4.90, category: 'sauces', emoji: '🌿' },
    { id: 28, name: 'Molho Trufado', description: 'Maionese trufada com parmesão', price: 6.90, category: 'sauces', emoji: '🍄' },
  ]);

  categories = this.categories.asReadonly();
  items = this.items.asReadonly();

  getItemsByCategory(categoryId: string): MenuItem[] {
    if (categoryId === 'all') return this.items();
    return this.items().filter(item => item.category === categoryId);
  }

  getItemById(id: number): MenuItem | undefined {
    return this.items().find(item => item.id === id);
  }
}
