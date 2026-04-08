import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <h1>🍔 Burger KingDom</h1>
      <p>Os melhores hambúrgueres artesanais da cidade!</p>
    </header>
  `,
  styles: [`
    .header {
      background: linear-gradient(135deg, #e94560, #c23152);
      padding: 30px;
      text-align: center;
      border-radius: 0 0 30px 30px;
      box-shadow: 0 8px 32px rgba(233,69,96,0.3);
    }
    h1 {
      font-size: 2.5em;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }
    p { opacity: 0.9; margin-top: 8px; font-size: 1.1em; }
  `]
})
export class HeaderComponent {}
