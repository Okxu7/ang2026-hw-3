// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-weather-card',
//   imports: [],
//   templateUrl: './weather-card.html',
//   styleUrl: './weather-card.css',
// })
// export class WeatherCard {

// }
import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { weather as weatherData } from '../data/weather';

@Component({
  selector: 'app-weather-card',
  imports: [DatePipe],
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.css',
})
export class WeatherCard {
  weather = signal(weatherData); 
}