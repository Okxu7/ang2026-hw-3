// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-city-weather-list',
//   imports: [],
//   templateUrl: './city-weather-list.html',
//   styleUrl: './city-weather-list.css',
// })
// export class CityWeatherList {

// }

import { Component, signal } from '@angular/core';
import { cities } from '../data/weather-list'; // перевірте точну назву експорту

@Component({
  selector: 'app-city-weather-list',
  imports: [],
  templateUrl: './city-weather-list.html',
  styleUrl: './city-weather-list.css',
})
export class CityWeatherList {
    weatherList = signal(cities);
 
// weatherList = signal<typeof cities>([]);  виводим повідомлення про пустий список
}

