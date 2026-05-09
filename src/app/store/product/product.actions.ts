import { createActionGroup, props, emptyProps } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const ProductActions = createActionGroup({
  source: 'Product',
  events: {
    'Load Products': emptyProps(),
    'Load Products Success': props<{ products: Product[] }>(),
    'Load Products Failure': props<{ error: string }>(),
    'Select Product': props<{ productId: number }>(),
    'Clear Selected Product': emptyProps(),
  },
});
