import { Routes } from '@angular/router';
import { MenuCardapioComponent } from './components/menu-cardapio/menu-cardapio.component';
import { ComboSectionComponent } from './components/combo-section/combo-section.component';
import { CarrinhoComponent } from './components/carrinho/carrinho.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { PedidosComponent } from './components/pedidos/pedidos.component';

export const routes: Routes = [
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: 'menu', component: MenuCardapioComponent },
  { path: 'combos', component: ComboSectionComponent },
  { path: 'cart', component: CarrinhoComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'orders', component: PedidosComponent },
  { path: '**', redirectTo: '/menu' }
];
