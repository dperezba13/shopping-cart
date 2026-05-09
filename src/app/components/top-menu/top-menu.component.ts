import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectCartTotalItems, selectCartTotalPrice } from '../../store/cart/cart.selectors';

@Component({
  selector: 'app-top-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="top-menu">
      <a routerLink="/" class="logo" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
        ShopCart
      </a>
      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Products</a>
        <a routerLink="/cart" routerLinkActive="active" class="cart-link">
          Cart
          @if ((cartTotalItems$ | async); as count) {
            <span class="cart-badge" [class.has-items]="count > 0">{{ count }}</span>
          }
        </a>
      </div>
      <div class="cart-total">{{ cartTotalPrice$ | async | currency }}</div>
    </nav>
  `,
  styles: [`
    .top-menu {
      display: flex;
      align-items: center;
      padding: 0 var(--space-6);
      height: 60px;
      background: var(--color-surface);
      color: var(--color-text-primary);
      border-bottom: 1px solid var(--color-border);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .logo {
      font-size: var(--text-headline-sm);
      font-weight: 700;
      color: var(--color-primary);
      margin-right: var(--space-8);
      letter-spacing: -0.01em;
    }
    .nav-links {
      display: flex;
      gap: var(--space-1);
      align-items: center;
    }
    .nav-links a {
      color: var(--color-text-secondary);
      font-size: var(--text-label-md);
      font-weight: 500;
      padding: var(--space-2) var(--space-4);
      border-radius: var(--radius-default);
      transition: background 0.15s, color 0.15s;
    }
    .nav-links a.active, .nav-links a:hover {
      background: var(--surface-container-low);
      color: var(--color-text-primary);
    }
    .cart-link {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    .cart-badge {
      background: var(--error-container);
      color: var(--error);
      border-radius: var(--radius-full);
      padding: 1px 7px;
      font-size: var(--text-label-sm);
      font-weight: 700;
      min-width: 20px;
      text-align: center;
    }
    .cart-total {
      margin-left: auto;
      font-weight: 600;
      font-size: var(--text-label-md);
      color: var(--color-text-primary);
    }

    @media (max-width: 768px) {
      .top-menu {
        padding: 0 var(--space-4);
      }
      .logo {
        font-size: var(--text-headline-sm);
        margin-right: var(--space-4);
      }
      .nav-links a {
        padding: var(--space-1) var(--space-2);
      }
    }
  `],
})
export class TopMenuComponent {
  private store = inject(Store);

  cartTotalItems$ = this.store.select(selectCartTotalItems);
  cartTotalPrice$ = this.store.select(selectCartTotalPrice);
}
