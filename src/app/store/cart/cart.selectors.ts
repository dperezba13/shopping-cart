import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from './cart.reducer';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(
  selectCartState,
  (state) => state.items
);

export const selectCartTotalItems = createSelector(
  selectCartItems,
  (items) => items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotalPrice = createSelector(
  selectCartItems,
  (items) => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

export const selectCartItemById = (productId: number) =>
  createSelector(selectCartItems, (items) =>
    items.find((i) => i.product.id === productId)
  );
