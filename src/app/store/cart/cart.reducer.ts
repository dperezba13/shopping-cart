import { createReducer, on } from '@ngrx/store';
import { CartActions } from './cart.actions';
import { CartItem } from '../../models/cart.model';

export interface CartState {
  items: CartItem[];
}

export const initialState: CartState = {
  items: [],
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addItem, (state, { product }) => {
    const existing = state.items.find((i) => i.product.id === product.id);
    if (existing) {
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      };
    }
    return {
      ...state,
      items: [...state.items, { product, quantity: 1 }],
    };
  }),
  on(CartActions.removeItem, (state, { productId }) => ({
    ...state,
    items: state.items.filter((i) => i.product.id !== productId),
  })),
  on(CartActions.updateQuantity, (state, { productId, quantity }) => ({
    ...state,
    items: quantity <= 0
      ? state.items.filter((i) => i.product.id !== productId)
      : state.items.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        ),
  })),
  on(CartActions.clearCart, (state) => ({
    ...state,
    items: [],
  }))
);
