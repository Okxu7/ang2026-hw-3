// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-product-card',
//   imports: [],
//   templateUrl: './product-card.html',
//   styleUrl: './product-card.css',
// })
// export class ProductCard {

// }
// -------------------------- Завдання1-------------------------------------------
// import { Component, computed, input } from '@angular/core';
// import { Product } from '../data/products';

// @Component({
//   selector: 'app-product-card',
//   imports: [],
//   templateUrl: './product-card.html',
//   styleUrl: './product-card.css',
// })
// export class ProductCard {
//   // Отримуємо об'єкт товару від ProductCatalog
//   product = input.required<Product>();

//   // Ціна з урахуванням знижки
//   finalPrice = computed(() => {
//     const p = this.product();
//     return p.hasDiscount ? Math.round(p.price * (1 - p.discount)) : p.price;
//   });

//   // Прибираємо 'public/' зі шляху до зображення
//   imageUrl = computed(() => this.product().imageFile.replace(/^public\//, ''));
// 

// ---------------------------Завдання2--------------------------------------

import { Component, computed, input, output } from '@angular/core'; // 🆕 ЗАДАЧА 2: додали output
import { Product } from '../data/products';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<Product>();

  // 🆕 ЗАДАЧА 2: оголосили вихідну подію, яка передає об'єкт Product
  addedToCart = output<Product>();

  finalPrice = computed(() => {
    const p = this.product();
    return p.hasDiscount ? Math.round(p.price * (1 - p.discount)) : p.price;
  });

  imageUrl = computed(() => this.product().imageFile.replace(/^public\//, ''));

  // 🆕 ЗАДАЧА 2: метод для кнопки «Купити» — відправляє товар батьківському компоненту
  onBuy() {
    this.addedToCart.emit(this.product());
  }
}
