import { Component } from '@angular/core';
import { RestaurantSectionComponent } from './restaurant-section/restaurant-section.component';
import { BridalSectionComponent } from './bridal-section/bridal-section.component';
import { WeddingCarsSectionComponent } from './wedding-cars-section/wedding-cars-section.component';

@Component({
  selector: 'app-home-page',
  imports: [RestaurantSectionComponent, BridalSectionComponent, WeddingCarsSectionComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
