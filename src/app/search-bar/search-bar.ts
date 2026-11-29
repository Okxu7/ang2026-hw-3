// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-search-bar',
//   imports: [],
//   templateUrl: './search-bar.html',
//   styleUrl: './search-bar.css',
// })
// export class SearchBar {

// }


import { Component, OnDestroy, output, signal } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar implements OnDestroy {
  // Вихідна подія, яка передає введений текст у ProductCatalog
  search = output<string>();

  // Поточний текст у полі вводу
  query = signal('');

  // Зберігаємо таймер, щоб скидати його при кожному новому символі
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  // 1. Введення тексту + затримка 1 секунда (1000 мс)
  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);

    this.clearTimer();
    this.debounceTimer = setTimeout(() => {
      this.search.emit(this.query().trim());
    }, 1000);
  }

  // 2 і 3. Натискання Enter або клік на кнопку «Пошук»
  triggerSearch() {
    this.clearTimer(); // скасовуємо таймер, щоб подія не спрацювала двічі
    this.search.emit(this.query().trim());
  }

  private clearTimer() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }

  // Прибираємо таймер, якщо компонент знищується
  ngOnDestroy() {
    this.clearTimer();
  }
}