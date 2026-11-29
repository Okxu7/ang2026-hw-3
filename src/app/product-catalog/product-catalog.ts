// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-product-catalog',
//   imports: [],
//   templateUrl: './product-catalog.html',
//   styleUrl: './product-catalog.css',
// })
// export class ProductCatalog {

// }

// ---------------------------------------------

// import { Component, computed, signal } from '@angular/core';
// import { CATALOG, Category, Product } from '../data/products';

// @Component({
//   selector: 'app-product-catalog',
//   imports: [],
//   templateUrl: './product-catalog.html',
//   styleUrl: './product-catalog.css',
// })
// export class ProductCatalog {
//   products = signal<Product[]>(CATALOG);

//   categories: Category[] = ['Bags', 'Shoes', 'Electronics', 'Beauty', 'Groceries'];

//   // Спочатку вибрані всі категорії
//   selectedCategories = signal<Category[]>([...this.categories]);

//   // Максимальна ціна для слайдера
//   absoluteMaxPrice = Math.max(...CATALOG.map((p) => p.price), 0);

//   minPrice = signal<number>(0);
//   maxPrice = signal<number>(this.absoluteMaxPrice);

//   // Фінальна ціна з урахуванням hasDiscount та дробового discount (наприклад, 0.25)
//   getFinalPrice(product: Product): number {
//     if (!product.hasDiscount) {
//       return product.price;
//     }
//     return Math.round(product.price * (1 - product.discount));
//   }

//   // Прибираємо 'public/' зі шляху, щоб Angular коректно відкрив картинку з public/images/
//   getImageUrl(imageFile: string): string {
//     return imageFile.replace(/^public\//, '');
//   }

//   // Відфільтрований каталог
//   filteredProducts = computed(() => {
//     const activeCategories = this.selectedCategories();
//     const min = this.minPrice();
//     const max = this.maxPrice();

//     return this.products().filter((product) => {
//       const finalPrice = this.getFinalPrice(product);
//       const matchesCategory = activeCategories.includes(product.category);
//       const matchesPrice = finalPrice >= min && finalPrice <= max;

//       return matchesCategory && matchesPrice;
//     });
//   });

//   toggleCategory(category: Category, event: Event) {
//     const isChecked = (event.target as HTMLInputElement).checked;

//     this.selectedCategories.update((current) =>
//       isChecked
//         ? [...current, category]
//         : current.filter((c) => c !== category)
//     );
//   }

//   onMinPriceChange(event: Event) {
//     this.minPrice.set(Number((event.target as HTMLInputElement).value));
//   }

//   onMaxPriceChange(event: Event) {
//     this.maxPrice.set(Number((event.target as HTMLInputElement).value));
//   }
// }

// ------------------------------

// import { Component, computed, signal } from '@angular/core';
// import { CATALOG, Category, Product } from '../data/products';
// import { ProductCard } from '../product-card/product-card';

// @Component({
//   selector: 'app-product-catalog',
//   imports: [ProductCard], // підключаємо новий компонент
//   templateUrl: './product-catalog.html',
//   styleUrl: './product-catalog.css',
// })

// export class ProductCatalog {
//   products = signal<Product[]>(CATALOG);  
//  //products — назва сигналу в класі ProductCatalog, який зберігає весь список товарів.

// // = signal(...) — створює реактивний сигнал Angular.

// // <Product[]> — тип даних для TypeScript: усередині сигналу лежить саме масив ([]) об'єктів за шаблоном інтерфейсу Product.

// // (CATALOG) — початкові дані, імпортовані з файлу src/app/data/products.ts.

//   categories: Category[] = ['Bags', 'Shoes', 'Electronics', 'Beauty', 'Groceries'];

//   // Спочатку вибрані всі категорії
//   selectedCategories = signal<Category[]>([...this.categories]);

//   // Максимальна ціна для слайдера
//   absoluteMaxPrice = Math.max(...CATALOG.map((p) => p.price), 0);

//   minPrice = signal<number>(0);
//   maxPrice = signal<number>(this.absoluteMaxPrice);

//   // Фінальна ціна з урахуванням hasDiscount та дробового discount (наприклад, 0.25)
//   getFinalPrice(product: Product): number {
//     if (!product.hasDiscount) {
//       return product.price;
//     }
//     return Math.round(product.price * (1 - product.discount));
//   }

//   // Прибираємо 'public/' зі шляху, щоб Angular коректно відкрив картинку з public/images/
//   getImageUrl(imageFile: string): string {
//     return imageFile.replace(/^public\//, '');
//   }

//   // Відфільтрований каталог
//   filteredProducts = computed(() => {
//     const activeCategories = this.selectedCategories();
//     const min = this.minPrice();
//     const max = this.maxPrice();

//     return this.products().filter((product) => {
//       const finalPrice = this.getFinalPrice(product);
//       const matchesCategory = activeCategories.includes(product.category);
//       const matchesPrice = finalPrice >= min && finalPrice <= max;

//       return matchesCategory && matchesPrice;
//     });
//   });

//   toggleCategory(category: Category, event: Event) {
//     const isChecked = (event.target as HTMLInputElement).checked;

//     this.selectedCategories.update((current) =>
//       isChecked
//         ? [...current, category]
//         : current.filter((c) => c !== category)
//     );
//   }

//   onMinPriceChange(event: Event) {
//     this.minPrice.set(Number((event.target as HTMLInputElement).value));
//   }

//   onMaxPriceChange(event: Event) {
//     this.maxPrice.set(Number((event.target as HTMLInputElement).value));
//   }
// }
// --------------------------------------------------------

import { Component, computed, signal } from '@angular/core';
import { CATALOG, Category, Product } from '../data/products';
import { ProductCard } from '../product-card/product-card';
import { SearchBar } from '../search-bar/search-bar'; // 🆕 ЗАДАЧА 3: імпортуємо SearchBar


// 🆕 ЗАДАЧА 2: описали структуру елемента кошика (сам товар + його кількість)
export interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-product-catalog',
  // imports: [ProductCard],         // 🆕 ЗАДАЧА 1 і 2

  imports: [ProductCard, SearchBar], // 🆕 ЗАДАЧА 3: додали SearchBar у imports
  templateUrl: './product-catalog.html',
  styleUrl: './product-catalog.css',
})
export class ProductCatalog {
  products = signal<Product[]>(CATALOG);
  categories: Category[] = ['Bags', 'Shoes', 'Electronics', 'Beauty', 'Groceries'];

  selectedCategories = signal<Category[]>([...this.categories]);
  absoluteMaxPrice = Math.max(...CATALOG.map((p) => p.price), 0);
  minPrice = signal<number>(0);
  maxPrice = signal<number>(this.absoluteMaxPrice);

  // 🆕 ЗАДАЧА 3: сигнал для збереження тексту з поля пошуку
  searchQuery = signal<string>('');

  // 🆕 ЗАДАЧА 2: сигнал-масив для збереження обраних товарів
  cart = signal<CartItem[]>([]);

  getFinalPrice(product: Product): number {
    if (!product.hasDiscount) {
      return product.price;
    }
    return Math.round(product.price * (1 - product.discount));
  }

  filteredProducts = computed(() => {
    const activeCategories = this.selectedCategories();
    const min = this.minPrice();
    const max = this.maxPrice();
const query = this.searchQuery().toLowerCase(); // 🆕 ЗАДАЧА 3


    return this.products().filter((product) => {
      const finalPrice = this.getFinalPrice(product);
      const matchesCategory = activeCategories.includes(product.category);
      const matchesPrice = finalPrice >= min && finalPrice <= max;

      // return matchesCategory && matchesPrice;      // 🆕 ЗАДАЧА 1 і 2
const matchesSearch = product.name.toLowerCase().includes(query); // 🆕 ЗАДАЧА 3

      return matchesCategory && matchesPrice && matchesSearch; // 🆕 ЗАДАЧА 3

    });
  });

  // 🆕 ЗАДАЧА 2: обробник події addedToCart із перевіркою на дублікати
  onAddToCart(product: Product) {
    this.cart.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);

      if (existing) {
        // Якщо товар вже є в кошику — збільшуємо quantity на 1
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Якщо товару ще немає — додаємо новий об'єкт із quantity: 1
      return [...items, { product, quantity: 1 }];
    });

    console.log('Кошик:', this.cart());
  }

// 🆕 ЗАДАЧА 3: обробник події search від SearchBar
  onSearch(query: string) {
    this.searchQuery.set(query);
  }



  toggleCategory(category: Category, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;

    this.selectedCategories.update((current) =>
      isChecked
        ? [...current, category]
        : current.filter((c) => c !== category)
    );
  }

  onMinPriceChange(event: Event) {
    this.minPrice.set(Number((event.target as HTMLInputElement).value));
  }

  onMaxPriceChange(event: Event) {
    this.maxPrice.set(Number((event.target as HTMLInputElement).value));
  }
}