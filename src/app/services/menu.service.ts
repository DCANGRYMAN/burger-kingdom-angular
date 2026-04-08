import { Injectable, signal } from '@angular/core';
import { MenuItem, Category } from '../models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly _categories = signal<Category[]>([
    { id: 'burgers', name: 'Hambúrgueres', icon: '🍔' },
    { id: 'sides', name: 'Acompanhamentos', icon: '🍟' },
    { id: 'drinks', name: 'Bebidas', icon: '🥤' },
    { id: 'desserts', name: 'Sobremesas', icon: '🍰' },
    { id: 'sauces', name: 'Molhos Especiais', icon: '🧄' },
  ]);

  private readonly _items = signal<MenuItem[]>([
    { id: 1, name: 'Smash Clássico', description: 'Pão brioche, 2x smash 90g, cheddar, cebola caramelizada, picles', price: 28.90, category: 'burgers', image: 'assets/img/burgers/smash-classico.jpg' },
    { id: 2, name: 'Bacon Supreme', description: 'Pão australiano, burger 180g, bacon crocante, cheddar, molho BBQ', price: 34.90, category: 'burgers', image: 'assets/img/burgers/bacon-supreme.jpg' },
    { id: 3, name: 'Double Trouble', description: 'Pão brioche, 2x burger 150g, duplo cheddar, cebola crispy, molho especial', price: 42.90, category: 'burgers', image: 'assets/img/burgers/double-trouble.jpg' },
    { id: 4, name: 'Chicken Crispy', description: 'Pão gergelim, frango empanado, maionese de ervas, alface, tomate', price: 29.90, category: 'burgers', image: 'assets/img/burgers/chicken-crispy.jpg' },
    { id: 5, name: 'Veggie Green', description: 'Pão integral, burger de grão-de-bico, rúcula, tomate seco, cream cheese', price: 31.90, category: 'burgers', image: 'assets/img/burgers/veggie-green.jpg' },
    { id: 6, name: 'BBQ Monster', description: 'Pão pretzel, 2x burger 200g, onion rings, bacon, cheddar, molho BBQ', price: 49.90, category: 'burgers', image: 'assets/img/burgers/bbq-monster.jpg' },
    { id: 7, name: 'Fish & Chips Burger', description: 'Pão brioche, peixe empanado, tártaro artesanal, alface, tomate', price: 32.90, category: 'burgers', image: 'assets/img/burgers/fish-chips.jpg' },
    { id: 8, name: 'Truffle Deluxe', description: 'Pão trufado, wagyu 180g, brie, cogumelos, aioli trufado', price: 59.90, category: 'burgers', image: 'assets/img/burgers/truffle-deluxe.jpg' },
    { id: 9, name: 'Batata Frita Clássica', description: 'Porção generosa crocante com sal e orégano', price: 14.90, category: 'sides', image: 'assets/img/sides/batata-frita.jpg' },
    { id: 10, name: 'Onion Rings', description: 'Anéis de cebola empanados com molho ranch', price: 16.90, category: 'sides', image: 'assets/img/sides/onion-rings.jpg' },
    { id: 11, name: 'Nuggets (8 un)', description: 'Nuggets artesanais de peito de frango', price: 18.90, category: 'sides', image: 'assets/img/sides/nuggets.jpg' },
    { id: 12, name: 'Batata Cheddar & Bacon', description: 'Batata coberta com cheddar derretido e bacon', price: 22.90, category: 'sides', image: 'assets/img/sides/cheddar-bacon.jpg' },
    { id: 13, name: 'Salada Caesar', description: 'Alface romana, croutons, parmesão, molho caesar', price: 19.90, category: 'sides', image: 'assets/img/sides/salada-caesar.jpg' },
    { id: 14, name: 'Mac & Cheese Bites', description: 'Bolinhos de macarrão com queijo empanados', price: 21.90, category: 'sides', image: 'assets/img/sides/mac-cheese-bites.jpg' },
    { id: 15, name: 'Refrigerante 500ml', description: 'Coca, Guaraná, Fanta ou Sprite', price: 8.90, category: 'drinks', image: 'assets/img/drinks/refrigerante.jpg' },
    { id: 16, name: 'Milkshake Clássico', description: 'Chocolate, Morango, Baunilha ou Ovomaltine', price: 16.90, category: 'drinks', image: 'assets/img/drinks/milkshake-classico.jpg' },
    { id: 17, name: 'Suco Natural 400ml', description: 'Laranja, Limão, Maracujá ou Abacaxi', price: 12.90, category: 'drinks', image: 'assets/img/drinks/suco-natural.jpg' },
    { id: 18, name: 'Milkshake Premium', description: 'Nutella, KitKat, Oreo ou Paçoca', price: 22.90, category: 'drinks', image: 'assets/img/drinks/milkshake-premium.jpg' },
    { id: 19, name: 'Água Mineral 500ml', description: 'Com ou sem gás', price: 4.90, category: 'drinks', image: 'assets/img/drinks/agua-mineral.jpg' },
    { id: 20, name: 'Chá Gelado Artesanal', description: 'Pêssego, Frutas Vermelhas ou Limão Siciliano', price: 10.90, category: 'drinks', image: 'assets/img/drinks/cha-gelado.jpg' },
    { id: 21, name: 'Brownie com Sorvete', description: 'Chocolate belga com sorvete e calda quente', price: 18.90, category: 'desserts', image: 'assets/img/desserts/brownie-sorvete.jpg' },
    { id: 22, name: 'Churros (4 un)', description: 'Recheados com doce de leite e chocolate', price: 14.90, category: 'desserts', image: 'assets/img/desserts/churros.jpg' },
    { id: 23, name: 'Petit Gâteau', description: 'Bolo com centro derretido e sorvete de creme', price: 22.90, category: 'desserts', image: 'assets/img/desserts/petit-gateau.jpg' },
    { id: 24, name: 'Sundae Especial', description: 'Baunilha, calda caramelo, chantilly, amendoim', price: 15.90, category: 'desserts', image: 'assets/img/desserts/sundae.jpg' },
    { id: 25, name: 'Molho Especial da Casa', description: 'Blend secreto de maionese, ketchup, mostarda', price: 4.90, category: 'sauces', image: 'assets/img/sauces/molho-especial.jpg' },
    { id: 26, name: 'Molho BBQ Defumado', description: 'Barbecue artesanal defumado', price: 4.90, category: 'sauces', image: 'assets/img/sauces/molho-bbq.jpg' },
    { id: 27, name: 'Molho Ranch Artesanal', description: 'Ranch cremoso com ervas frescas', price: 4.90, category: 'sauces', image: 'assets/img/sauces/molho-ranch.jpg' },
    { id: 28, name: 'Molho Trufado', description: 'Maionese trufada com parmesão', price: 6.90, category: 'sauces', image: 'assets/img/sauces/molho-trufado.jpg' },
  ]);

  readonly categories = this._categories.asReadonly();
  readonly items = this._items.asReadonly();

  getItemsByCategory(categoryId: string): MenuItem[] {
    if (categoryId === 'all') return this._items();
    return this._items().filter(item => item.category === categoryId);
  }

  getItemById(id: number): MenuItem | undefined {
    return this._items().find(item => item.id === id);
  }
}