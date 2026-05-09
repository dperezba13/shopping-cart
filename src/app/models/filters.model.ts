export interface ProductFilters {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
}

export const DEFAULT_FILTERS: ProductFilters = {
  search: '',
  category: '',
  minPrice: 0,
  maxPrice: 0,
};
