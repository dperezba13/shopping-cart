import { ChangeDetectionStrategy, Component, EventEmitter, inject, OnDestroy, Output } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subject, Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { selectProductCategories } from '../../store/product/product.selectors';
import { ProductFilters, DEFAULT_FILTERS } from '../../models/filters.model';

@Component({
  selector: 'app-product-filters',
  standalone: true,
  imports: [AsyncPipe, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="filters" role="search" aria-label="Product filters">
      <input
        type="text"
        placeholder="Search products..."
        [ngModel]="searchTerm"
        (ngModelChange)="onSearchChange($event)"
        class="filter-input search-input"
        aria-label="Search products"
      />
      <select
        [ngModel]="filters.category"
        (ngModelChange)="onCategoryChange($event)"
        class="filter-input"
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        @for (cat of categories$ | async; track cat) {
          <option [value]="cat">{{ cat }}</option>
        }
      </select>
      <div class="price-range">
        <input
          type="number"
          placeholder="Min $"
          [ngModel]="filters.minPrice || ''"
          (ngModelChange)="onMinPriceChange($event)"
          class="filter-input price-input"
          aria-label="Minimum price"
        />
        <span aria-hidden="true">—</span>
        <input
          type="number"
          placeholder="Max $"
          [ngModel]="filters.maxPrice || ''"
          (ngModelChange)="onMaxPriceChange($event)"
          class="filter-input price-input"
          aria-label="Maximum price"
        />
      </div>
      @if (hasActiveFilters) {
        <button class="clear-btn" (click)="clearFilters()">Clear</button>
      }
    </div>
  `,
  styles: [`
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      padding: var(--space-4);
      background: var(--color-surface);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-md);
      margin-bottom: var(--space-6);
      align-items: center;
    }
    .filter-input {
      padding: 10px 14px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-default);
      font-size: var(--text-label-md);
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      background: var(--color-surface);
      color: var(--color-text-primary);
      min-height: 42px;
    }
    .filter-input:focus {
      border-color: var(--color-primary);
      box-shadow: 0 0 0 2px rgba(0, 74, 198, 0.15);
    }
    .filter-input::placeholder {
      color: var(--color-text-secondary);
    }
    .search-input {
      flex: 1;
      min-width: 200px;
    }
    .price-range {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    .price-input {
      width: 100px;
    }
    .price-input::-webkit-inner-spin-button,
    .price-input::-webkit-outer-spin-button {
      -webkit-appearance: none;
    }
    .price-input[type='number'] {
      -moz-appearance: textfield;
    }
    .clear-btn {
      padding: 10px 20px;
      background: var(--color-primary);
      color: var(--on-primary);
      border: none;
      border-radius: var(--radius-default);
      cursor: pointer;
      font-weight: 600;
      font-size: var(--text-label-md);
      min-height: 42px;
      transition: background 0.2s;
    }
    .clear-btn:hover {
      background: var(--color-primary-hover);
    }

    @media (max-width: 768px) {
      .filters {
        flex-direction: column;
        align-items: stretch;
      }
      .search-input {
        min-width: auto;
      }
    }
  `],
})
export class ProductFiltersComponent implements OnDestroy {
  @Output() filterChange = new EventEmitter<ProductFilters>();

  private store = inject(Store);
  private searchSubject = new Subject<string>();
  private searchSub: Subscription;

  categories$ = this.store.select(selectProductCategories);

  filters: ProductFilters = { ...DEFAULT_FILTERS };
  searchTerm = '';
  hasActiveFilters = false;

  constructor() {
    this.searchSub = this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
    ).subscribe((term) => {
      this.filters.search = term;
      this.emitFilters();
    });
  }

  ngOnDestroy(): void {
    this.searchSub.unsubscribe();
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.searchSubject.next(value);
  }

  onCategoryChange(category: string): void {
    this.filters.category = category;
    this.emitFilters();
  }

  onMinPriceChange(value: any): void {
    this.filters.minPrice = Number(value) || 0;
    this.emitFilters();
  }

  onMaxPriceChange(value: any): void {
    this.filters.maxPrice = Number(value) || 0;
    this.emitFilters();
  }

  clearFilters(): void {
    this.filters = { ...DEFAULT_FILTERS };
    this.searchTerm = '';
    this.hasActiveFilters = false;
    this.emitFilters();
  }

  private emitFilters(): void {
    this.hasActiveFilters = !!(this.filters.search || this.filters.category || this.filters.minPrice || this.filters.maxPrice);
    this.filterChange.emit({ ...this.filters });
  }
}
