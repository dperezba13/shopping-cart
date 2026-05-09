import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ProductActions } from './product.actions';
import { Product } from '../../models/product.model';

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio.', price: 299.99, category: 'Electronics', image: 'https://picsum.photos/seed/headphones/400/300', rating: 4.5 },
  { id: 2, name: 'Running Shoes', description: 'Lightweight and comfortable running shoes with responsive cushioning for your daily run.', price: 129.99, category: 'Sports', image: 'https://picsum.photos/seed/shoes/400/300', rating: 4.2 },
  { id: 3, name: 'Coffee Maker', description: 'Programmable 12-cup coffee maker with thermal carafe and brew strength selector.', price: 89.99, category: 'Home', image: 'https://picsum.photos/seed/coffee/400/300', rating: 4.7 },
  { id: 4, name: 'Smart Watch', description: 'Fitness tracking smartwatch with heart rate monitor, GPS, and 7-day battery life.', price: 249.99, category: 'Electronics', image: 'https://picsum.photos/seed/watch/400/300', rating: 4.3 },
  { id: 5, name: 'Yoga Mat', description: 'Eco-friendly non-slip yoga mat with alignment lines, 6mm thick for comfort.', price: 39.99, category: 'Sports', image: 'https://picsum.photos/seed/yoga/400/300', rating: 4.8 },
  { id: 6, name: 'Desk Lamp', description: 'LED desk lamp with adjustable brightness, color temperature, and USB charging port.', price: 59.99, category: 'Home', image: 'https://picsum.photos/seed/lamp/400/300', rating: 4.1 },
  { id: 7, name: 'Backpack', description: 'Water-resistant 25L backpack with padded laptop compartment and ergonomic straps.', price: 79.99, category: 'Sports', image: 'https://picsum.photos/seed/backpack/400/300', rating: 4.4 },
  { id: 8, name: 'Bluetooth Speaker', description: 'Portable waterproof bluetooth speaker with 360-degree sound and 12-hour playtime.', price: 149.99, category: 'Electronics', image: 'https://picsum.photos/seed/speaker/400/300', rating: 4.6 },
  { id: 9, name: 'Cookware Set', description: '10-piece non-stick cookware set with tempered glass lids and stay-cool handles.', price: 199.99, category: 'Home', image: 'https://picsum.photos/seed/cookware/400/300', rating: 4.3 },
  { id: 10, name: 'Sunglasses', description: 'Polarized UV400 protection aviator sunglasses with lightweight titanium frame.', price: 169.99, category: 'Fashion', image: 'https://picsum.photos/seed/sunglasses/400/300', rating: 4.0 },
  { id: 11, name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with Cherry MX switches and aluminum frame.', price: 159.99, category: 'Electronics', image: 'https://picsum.photos/seed/keyboard/400/300', rating: 4.5 },
  { id: 12, name: 'Plant Pot Set', description: 'Set of 3 ceramic plant pots with drainage holes and bamboo trays.', price: 34.99, category: 'Home', image: 'https://picsum.photos/seed/plant/400/300', rating: 4.2 },
];

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      switchMap(() => of(ProductActions.loadProductsSuccess({ products: MOCK_PRODUCTS })))
    )
  );
}
