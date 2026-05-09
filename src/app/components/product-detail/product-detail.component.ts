import { ChangeDetectionStrategy, Component, inject, OnInit, OnDestroy } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { ProductActions } from '../../store/product/product.actions';
import {
  selectSelectedProduct,
  selectProductsLoading,
  selectProductError,
} from '../../store/product/product.selectors';
import { selectCartItemById } from '../../store/cart/cart.selectors';
import { CartActions } from '../../store/cart/cart.actions';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="detail-page">
      <a routerLink="/" class="back-link">&larr; Back to Products</a>

      @if (error$ | async; as error) {
        <div class="error-state" role="alert">
          <p>{{ error }}</p>
          <a routerLink="/" class="retry-link">Go back to products</a>
        </div>
      }

      @if (loading$ | async) {
        <div class="loading-skeleton">
          <div class="skeleton-image"></div>
          <div class="skeleton-info">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line long"></div>
            <div class="skeleton-line medium"></div>
            <div class="skeleton-line long"></div>
          </div>
        </div>
      }

      @if (product$ | async; as product) {
        <div class="product-detail">
          <div class="product-image">
            <img [src]="product.image" [alt]="product.name" (error)="onImageError($event)" />
          </div>
          <div class="product-info">
            <span class="product-category">{{ product.category }}</span>
            <h1>{{ product.name }}</h1>
            <div class="product-rating">&#9733; {{ product.rating }} / 5</div>
            <p class="product-description">{{ product.description }}</p>
            <div class="product-price">{{ product.price | currency }}</div>

            <div class="actions">
              @if (cartItem$ | async; as cartItem) {
                <div class="quantity-controls">
                  <button (click)="decrementQuantity(product.id)" aria-label="Decrease quantity">−</button>
                  <span>{{ cartItem.quantity }}</span>
                  <button (click)="incrementQuantity(product)" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-btn" (click)="removeFromCart(product.id)">
                  Remove from Cart
                </button>
              } @else {
                <button class="add-btn" (click)="addToCart(product)">
                  Add to Cart
                </button>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .detail-page {
      max-width: var(--max-width);
      margin: 0 auto;
      padding: var(--space-6);
    }
    .back-link {
      display: inline-block;
      margin-bottom: var(--space-6);
      color: var(--color-primary);
      font-weight: 600;
      font-size: var(--text-label-md);
    }
    .back-link:hover {
      opacity: 0.8;
    }

    .error-state {
      text-align: center;
      padding: var(--space-8);
      background: var(--error-container);
      border-radius: var(--radius-md);
      color: var(--error);
    }
    .retry-link {
      display: inline-block;
      margin-top: 12px;
      color: var(--color-primary);
      font-weight: 600;
    }

    .loading-skeleton {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-12);
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      padding: var(--space-8);
    }
    .skeleton-image {
      height: 350px;
      background: linear-gradient(90deg, var(--surface-container-low) 25%, var(--surface-container) 50%, var(--surface-container-low) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: var(--radius-default);
    }
    .skeleton-info {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    .skeleton-line {
      height: 20px;
      background: linear-gradient(90deg, var(--surface-container-low) 25%, var(--surface-container) 50%, var(--surface-container-low) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
    }
    .skeleton-line.short { width: 30%; }
    .skeleton-line.medium { width: 60%; }
    .skeleton-line.long { width: 100%; }

    .product-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-12);
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      padding: var(--space-8);
      box-shadow: var(--shadow-md);
    }
    .product-image {
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--surface-container-low);
      border-radius: var(--radius-default);
      padding: var(--space-8);
      min-height: 300px;
    }
    .product-image img {
      max-width: 100%;
      max-height: 350px;
      object-fit: contain;
      transition: transform 0.3s;
    }
    .product-image img:hover {
      transform: scale(1.04);
    }
    .product-info {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .product-info {
    }
    .product-category {
      font-size: var(--text-label-sm);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-secondary);
      font-weight: 500;
    }
    .product-info h1 {
      font-size: var(--text-headline-md);
      font-weight: 600;
      color: var(--color-text-primary);
      letter-spacing: -0.01em;
      margin: 0;
    }
    .product-rating {
      color: var(--color-star);
      font-size: var(--text-label-md);
      font-weight: 500;
    }
    .product-description {
      color: var(--color-text-secondary);
      line-height: 1.6;
      font-size: var(--text-body-md);
    }
    .product-price {
      font-size: var(--text-display-lg);
      font-weight: 700;
      color: var(--color-text-primary);
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: var(--space-4);
    }
    .add-btn, .remove-btn {
      padding: 14px;
      border: none;
      border-radius: var(--radius-default);
      font-weight: 600;
      font-size: var(--text-label-md);
      min-height: 48px;
      transition: background 0.2s;
    }
    .add-btn {
      background: var(--color-primary);
      color: var(--on-primary);
    }
    .add-btn:hover {
      background: var(--color-primary-hover);
    }
    .remove-btn {
      background: var(--error-container);
      color: var(--error);
    }
    .remove-btn:hover {
      background: #ffcdd2;
    }
    .quantity-controls {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }
    .quantity-controls button {
      width: 40px;
      height: 40px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      background: var(--color-surface);
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .quantity-controls button:hover {
      background: var(--surface-container-low);
    }
    .quantity-controls span {
      font-size: var(--text-headline-sm);
      font-weight: 600;
      min-width: 24px;
      text-align: center;
    }

    @media (max-width: 768px) {
      .detail-page {
        padding: var(--space-4);
      }
      .product-detail, .loading-skeleton {
        grid-template-columns: 1fr;
        gap: var(--space-6);
      }
    }
  `],
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private destroy$ = new Subject<void>();

  product$ = this.store.select(selectSelectedProduct);
  loading$ = this.store.select(selectProductsLoading);
  error$ = this.store.select(selectProductError);
  cartItem$ = this.store.select(selectCartItemById(0));

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntil(this.destroy$),
    ).subscribe((params) => {
      const productId = Number(params.get('id'));
      this.store.dispatch(ProductActions.selectProduct({ productId }));
      this.cartItem$ = this.store.select(selectCartItemById(productId));
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.store.dispatch(ProductActions.clearSelectedProduct());
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addItem({ product }));
  }

  removeFromCart(productId: number): void {
    this.store.dispatch(CartActions.removeItem({ productId }));
  }

  incrementQuantity(product: Product): void {
    this.store.dispatch(CartActions.addItem({ product }));
  }

  decrementQuantity(productId: number): void {
    this.store.dispatch(CartActions.updateQuantity({ productId, quantity: 0 }));
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/500x400?text=No+Image';
  }
}
