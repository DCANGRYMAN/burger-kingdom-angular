import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NavComponent } from './components/nav/nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, NavComponent],
  template: `
    <app-header></app-header>
    <div class="container">
      <app-nav></app-nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .container { max-width: 960px; margin: 0 auto; padding: 0 20px 40px; }
  `]
})
export class AppComponent {
  title = 'Burger KingDom';
}
