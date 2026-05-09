import { createActionGroup, props, emptyProps } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const CartActions = createActionGroup({
  source: 'Cart',
  events: {
    'Add Item': props<{ product: Product }>(),
    'Remove Item': props<{ productId: number }>(),
    'Update Quantity': props<{ productId: number; quantity: number }>(),
    'Clear Cart': emptyProps(),
  },
});
