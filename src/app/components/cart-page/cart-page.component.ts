import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotalItems, selectCartTotalPrice } from '../../store/cart/cart.selectors';
import { CartActions } from '../../store/cart/cart.actions';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cart-page">
      <div class="cart-header">
        <h1>Shopping Cart</h1>
        <a routerLink="/" class="continue-link">&larr; Continue Shopping</a>
      </div>

      @if ((items$ | async)?.length; as count) {
        <div class="cart-layout">
          <div class="cart-items">
            @for (item of items$ | async; track item.product.id) {
              <div class="cart-item">
                <img [src]="item.product.image" [alt]="item.product.name" class="item-image" (error)="onImageError($event)" />
                <div class="item-details">
                  <span class="item-category">{{ item.product.category }}</span>
                  <a [routerLink]="['/product', item.product.id]" class="item-name">{{ item.product.name }}</a>
                  <div class="item-price">{{ item.product.price | currency }}</div>
                </div>
                <div class="item-quantity">
                  <button class="qty-btn" (click)="decrement(item.product.id)" aria-label="Decrease quantity">−</button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button class="qty-btn" (click)="increment(item.product)" aria-label="Increase quantity">+</button>
                </div>
                <div class="item-subtotal">
                  <span class="subtotal-label">Subtotal</span>
                  <span class="subtotal-value">{{ item.product.price * item.quantity | currency }}</span>
                </div>
                <button class="remove-btn" (click)="remove(item.product.id)" aria-label="Remove item">&times;</button>
              </div>
            }

            <div class="cart-actions">
              <button class="clear-cart-btn" (click)="clearCart()">Clear Cart</button>
            </div>
          </div>

          <aside class="cart-summary">
            <h2>Order Summary</h2>
            <div class="summary-row">
              <span>Items</span>
              <span>{{ totalItems$ | async }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span class="free-shipping">Free</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row total">
              <span>Total</span>
              <span>{{ totalPrice$ | async | currency }}</span>
            </div>
            <button class="checkout-btn" (click)="checkout()">Checkout</button>
          </aside>
        </div>
      } @else {
        <div class="empty-cart">
          <div class="empty-icon">&#128722;</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any products yet.</p>
          <a routerLink="/" class="start-link">Start Shopping</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-page {
      max-width: var(--max-width);
      margin: 0 auto;
      padding: var(--space-6);
    }
    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-6);
      flex-wrap: wrap;
      gap: var(--space-4);
    }
    .cart-header h1 {
      font-size: var(--text-headline-md);
      font-weight: 600;
      color: var(--color-text-primary);
      letter-spacing: -0.01em;
    }
    .continue-link {
      color: var(--color-primary);
      font-weight: 600;
      font-size: var(--text-label-md);
    }
    .continue-link:hover {
      opacity: 0.8;
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: var(--space-6);
      align-items: start;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    .cart-item {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-4);
      background: var(--color-surface);
      border-radius: var(--radius-default);
      box-shadow: var(--shadow-md);
      transition: box-shadow 0.2s;
    }
    .cart-item:hover {
      box-shadow: var(--shadow-lg);
    }
    .item-image {
      width: 96px;
      height: 96px;
      object-fit: contain;
      border-radius: var(--radius-default);
      background: var(--surface-container-low);
      flex-shrink: 0;
    }
    .item-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .item-category {
      font-size: var(--text-label-sm);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-secondary);
      font-weight: 500;
    }
    .item-name {
      font-weight: 600;
      color: var(--color-text-primary);
      font-size: var(--text-body-md);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .item-name:hover {
      color: var(--color-primary);
    }
    .item-price {
      color: var(--color-text-secondary);
      font-size: var(--text-label-md);
    }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: var(--surface-container-low);
      padding: 4px;
      border-radius: var(--radius-full);
    }
    .qty-btn {
      width: 32px;
      height: 32px;
      border: none;
      border-radius: var(--radius-full);
      background: var(--color-surface);
      font-size: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
      color: var(--color-text-primary);
    }
    .qty-btn:hover {
      background: var(--surface-container);
    }
    .qty-value {
      font-weight: 600;
      font-size: var(--text-label-md);
      min-width: 20px;
      text-align: center;
      color: var(--color-text-primary);
    }
    .item-subtotal {
      text-align: right;
      min-width: 90px;
    }
    .subtotal-label {
      display: block;
      font-size: var(--text-label-sm);
      color: var(--color-text-secondary);
    }
    .subtotal-value {
      font-weight: 700;
      font-size: var(--text-body-md);
      color: var(--color-text-primary);
    }
    .remove-btn {
      background: none;
      border: none;
      font-size: 1.4rem;
      color: var(--color-text-secondary);
      padding: 4px 8px;
      border-radius: var(--radius-default);
      transition: color 0.2s, background 0.2s;
    }
    .remove-btn:hover {
      color: var(--error);
      background: var(--error-container);
    }

    .cart-actions {
      padding-top: var(--space-2);
    }
    .clear-cart-btn {
      padding: 10px 20px;
      background: transparent;
      color: var(--color-text-secondary);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-default);
      font-size: var(--text-label-md);
      font-weight: 500;
      min-height: 42px;
      transition: color 0.2s, border-color 0.2s;
    }
    .clear-cart-btn:hover {
      color: var(--error);
      border-color: var(--error);
    }

    .cart-summary {
      background: var(--color-surface);
      border-radius: var(--radius-md);
      padding: var(--space-6);
      box-shadow: var(--shadow-md);
      position: sticky;
      top: 84px;
    }
    .cart-summary h2 {
      font-size: var(--text-headline-sm);
      font-weight: 600;
      margin-bottom: var(--space-4);
      color: var(--color-text-primary);
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: var(--space-2) 0;
      font-size: var(--text-body-md);
      color: var(--color-text-primary);
    }
    .summary-row.total {
      font-size: var(--text-headline-sm);
      font-weight: 700;
    }
    .free-shipping {
      color: #2e7d32;
      font-weight: 600;
    }
    .summary-divider {
      height: 1px;
      background: var(--color-border);
      margin: var(--space-2) 0;
    }
    .checkout-btn {
      width: 100%;
      padding: 14px;
      background: var(--color-primary);
      color: var(--on-primary);
      border: none;
      border-radius: var(--radius-default);
      font-size: var(--text-body-md);
      font-weight: 700;
      min-height: 48px;
      margin-top: var(--space-4);
      transition: background 0.2s;
    }
    .checkout-btn:hover {
      background: var(--color-primary-hover);
    }

    .empty-cart {
      text-align: center;
      padding: var(--space-12) var(--space-6);
    }
    .empty-icon {
      font-size: 4rem;
      margin-bottom: var(--space-4);
    }
    .empty-cart h2 {
      font-size: var(--text-headline-md);
      font-weight: 600;
      color: var(--color-text-primary);
      margin-bottom: var(--space-2);
    }
    .empty-cart p {
      color: var(--color-text-secondary);
      font-size: var(--text-body-md);
      margin-bottom: var(--space-6);
    }
    .start-link {
      display: inline-block;
      padding: 14px 32px;
      background: var(--color-primary);
      color: var(--on-primary);
      border-radius: var(--radius-default);
      font-weight: 600;
      font-size: var(--text-label-md);
      min-height: 48px;
      line-height: 1;
      transition: background 0.2s;
    }
    .start-link:hover {
      background: var(--color-primary-hover);
    }

    @media (max-width: 768px) {
      .cart-page {
        padding: var(--space-4);
      }
      .cart-layout {
        grid-template-columns: 1fr;
      }
      .cart-item {
        flex-wrap: wrap;
        gap: 12px;
      }
      .item-image {
        width: 72px;
        height: 72px;
      }
      .item-subtotal {
        margin-left: auto;
      }
      .cart-summary {
        position: static;
      }
    }
  `],
})
export class CartPageComponent {
  private store = inject(Store);

  items$ = this.store.select(selectCartItems);
  totalItems$ = this.store.select(selectCartTotalItems);
  totalPrice$ = this.store.select(selectCartTotalPrice);

  increment(product: Product): void {
    this.store.dispatch(CartActions.addItem({ product }));
  }

  decrement(productId: number): void {
    this.store.dispatch(CartActions.updateQuantity({ productId, quantity: 0 }));
  }

  remove(productId: number): void {
    this.store.dispatch(CartActions.removeItem({ productId }));
  }

  clearCart(): void {
    this.store.dispatch(CartActions.clearCart());
  }

  checkout(): void {
    this.store.dispatch(CartActions.clearCart());
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/200?text=No+Image';
  }
}
