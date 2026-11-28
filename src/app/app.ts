// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('practice-2');
// }


import { Component } from '@angular/core';
import { WeatherCard } from './weather-card/weather-card';
import { CityWeatherList} from './city-weather-list/city-weather-list';  
import { ProductCatalog } from './product-catalog/product-catalog';


@Component({
  selector: 'app-root',
  imports: [WeatherCard, CityWeatherList, ProductCatalog ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
