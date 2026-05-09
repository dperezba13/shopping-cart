import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from './product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('product');

export const selectAllProducts = createSelector(
  selectProductState,
  (state) => state.products
);

export const selectProductsLoading = createSelector(
  selectProductState,
  (state) => state.loading
);

export const selectSelectedProductId = createSelector(
  selectProductState,
  (state) => state.selectedProductId
);

export const selectSelectedProduct = createSelector(
  selectAllProducts,
  selectSelectedProductId,
  (products, selectedId) =>
    selectedId ? products.find((p) => p.id === selectedId) ?? null : null
);

export const selectProductCategories = createSelector(
  selectAllProducts,
  (products) => [...new Set(products.map((p) => p.category))]
);

export const selectProductError = createSelector(
  selectProductState,
  (state) => state.error
);
