import { ChangeDetectionStrategy, Component, inject, OnInit, OnDestroy } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { ProductActions } from '../../store/product/product.actions';
import { selectAllProducts, selectProductsLoading, selectProductError } from '../../store/product/product.selectors';
import { CartActions } from '../../store/cart/cart.actions';
import { ProductFiltersComponent } from '../product-filters/product-filters.component';
import { Product } from '../../models/product.model';
import { ProductFilters } from '../../models/filters.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink, ProductFiltersComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="product-list-page">
      <app-product-filters (filterChange)="onFilterChange($event)"></app-product-filters>

      @if (error$ | async; as error) {
        <div class="error-state" role="alert">
          <p>{{ error }}</p>
          <button class="retry-btn" (click)="retry()">Retry</button>
        </div>
      }

      @if (loading$ | async) {
        <div class="product-grid" aria-label="Loading products">
          @for (_ of skeletonItems; track _) {
            <div class="product-card skeleton">
              <div class="skeleton-image"></div>
              <div class="skeleton-body">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line medium"></div>
                <div class="skeleton-line long"></div>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="product-grid">
          @for (product of filteredProducts; track product.id) {
            <div class="product-card">
              <div class="product-image">
                <img [src]="product.image" [alt]="product.name" loading="lazy" (error)="onImageError($event)" />
              </div>
              <div class="product-info">
                <span class="product-category">{{ product.category }}</span>
                <a [routerLink]="['/product', product.id]" class="product-name">{{ product.name }}</a>
                <div class="product-rating">&#9733; {{ product.rating }}</div>
                <div class="product-price">{{ product.price | currency }}</div>
                <button class="add-btn" (click)="addToCart(product)">
                  Add to Cart
                </button>
              </div>
            </div>
          } @empty {
            <div class="empty-state">
              <div class="empty-icon">&#128270;</div>
              <h3>No products found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .product-list-page {
      max-width: var(--max-width);
      margin: 0 auto;
      padding: var(--space-6);
    }

    .error-state {
      text-align: center;
      padding: var(--space-8);
      background: var(--error-container);
      border-radius: var(--radius-md);
      color: var(--error);
      margin-bottom: var(--space-6);
    }
    .retry-btn {
      margin-top: 12px;
      padding: 10px 24px;
      background: var(--color-primary);
      color: var(--on-primary);
      border: none;
      border-radius: var(--radius-default);
      font-weight: 600;
      font-size: var(--text-label-md);
      min-height: 42px;
      transition: background 0.2s;
    }
    .retry-btn:hover {
      background: var(--color-primary-hover);
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: var(--space-6);
    }

    .product-card {
      background: var(--color-surface);
      border-radius: var(--radius-md);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      transition: transform 0.2s;
      display: flex;
      flex-direction: column;
    }
    .product-card:hover {
      transform: translateY(-2px);
    }

    .product-image {
      height: 220px;
      overflow: hidden;
      background: var(--surface-container-low);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      transition: transform 0.3s;
    }
    .product-card:hover .product-image img {
      transform: scale(1.04);
    }

    .product-info {
      padding: var(--space-4);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      flex: 1;
    }
    .product-category {
      font-size: var(--text-label-sm);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-secondary);
      font-weight: 500;
    }
    .product-name {
      font-size: var(--text-body-md);
      font-weight: 600;
      color: var(--color-text-primary);
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .product-name:hover {
      color: var(--color-primary);
    }
    .product-rating {
      color: var(--color-star);
      font-size: var(--text-label-md);
      font-weight: 500;
    }
    .product-price {
      font-size: var(--text-headline-sm);
      font-weight: 700;
      color: var(--color-text-primary);
    }
    .add-btn {
      margin-top: auto;
      padding: 12px;
      background: var(--color-primary);
      color: var(--on-primary);
      border: none;
      border-radius: var(--radius-default);
      font-weight: 600;
      font-size: var(--text-label-md);
      min-height: 44px;
      transition: background 0.2s;
    }
    .add-btn:hover {
      background: var(--color-primary-hover);
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: var(--space-12) var(--space-6);
    }
    .empty-icon {
      font-size: 3rem;
      margin-bottom: var(--space-2);
    }
    .empty-state h3 {
      font-size: var(--text-headline-sm);
      color: var(--color-text-primary);
      margin-bottom: var(--space-2);
    }
    .empty-state p {
      color: var(--color-text-secondary);
      font-size: var(--text-body-md);
    }

    .product-card.skeleton {
      pointer-events: none;
    }
    .skeleton-image {
      height: 220px;
      background: linear-gradient(90deg, var(--surface-container-low) 25%, var(--surface-container) 50%, var(--surface-container-low) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .skeleton-body {
      padding: var(--space-4);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    .skeleton-line {
      height: 14px;
      background: linear-gradient(90deg, var(--surface-container-low) 25%, var(--surface-container) 50%, var(--surface-container-low) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
    }
    .skeleton-line.short { width: 30%; }
    .skeleton-line.medium { width: 65%; }
    .skeleton-line.long { width: 100%; }

    @media (max-width: 768px) {
      .product-list-page {
        padding: var(--space-4);
      }
      .product-grid {
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .product-image {
        height: 160px;
      }
    }
  `],
})
export class ProductListComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private destroy$ = new Subject<void>();

  loading$ = this.store.select(selectProductsLoading);
  error$ = this.store.select(selectProductError);

  filteredProducts: Product[] = [];
  private allProducts: Product[] = [];

  skeletonItems = Array(6);

  ngOnInit(): void {
    this.store.dispatch(ProductActions.loadProducts());
    this.store.select(selectAllProducts).pipe(
      takeUntil(this.destroy$),
    ).subscribe((products) => {
      this.allProducts = products;
      this.applyFilters({ search: '', category: '', minPrice: 0, maxPrice: 0 });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onFilterChange(filters: ProductFilters): void {
    this.applyFilters(filters);
  }

  private applyFilters(filters: ProductFilters): void {
    this.filteredProducts = this.allProducts.filter((p) => {
      const matchesSearch =
        !filters.search ||
        p.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory =
        !filters.category || p.category === filters.category;
      const matchesMinPrice = !filters.minPrice || p.price >= filters.minPrice;
      const matchesMaxPrice = !filters.maxPrice || p.price <= filters.maxPrice;
      return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
    });
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addItem({ product }));
  }

  retry(): void {
    this.store.dispatch(ProductActions.loadProducts());
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/400x300?text=No+Image';
  }
}
