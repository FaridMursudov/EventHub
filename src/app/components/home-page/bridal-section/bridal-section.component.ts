import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardDetails, MainItemCardComponent } from '../../common/main-item-card/main-item-card.component';

@Component({
  selector: 'app-bridal-section',
  imports: [RouterLink, CommonModule, MainItemCardComponent],
  templateUrl: './bridal-section.component.html',
  styleUrl: './bridal-section.component.scss'
})
export class BridalSectionComponent {
  bridals: Partial<CardDetails>[] = [
    {
      id: 1,
      name: 'Grace Bridal',
      address: 'Bakı, Nizami küç.',
      rating: 4.9,
      // metaInfo: 'Premium',
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', '1']
    },
    {
      id: 2,
      name: 'White Dream',
      address: 'Bakı, Nərimanov r-nu',
      rating: 5.0,
      // metaInfo: 'Premium',
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', '2']
    },
    {
      id: 3,
      name: 'Bella Sposa',
      address: 'Bakı, Azadlıq pros.',
      rating: 4.8,
      // metaInfo: 'Yeni',
      badge: {
        label: 'Yeni',
        icon: 'bi me-1 bi-stars'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', '3']
    },
    {
      id: 4,
      name: 'White Dream',
      address: 'Bakı, Nərimanov r-nu',
      rating: 4.8,
      // metaInfo: 'Premium',
      badge: {
        label: 'Yeni',
        icon: 'bi me-1 bi-stars'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', '4']
    }
  ];

  // bridals = [
  //   {
  //     id: 1,
  //     name: 'Grace Bridal',
  //     location: 'Bakı, Nizami küç.',
  //     price: '$$$',
  //     rating: 4.9,
  //     badge: 'Premium',
  //     image: '/assets/images/bridal1.png'
  //   },
  //   {
  //     id: 2,
  //     name: 'White Dream',
  //     location: 'Bakı, Nərimanov r-nu',
  //     price: '$$$$',
  //     rating: 5.0,
  //     badge: '',
  //     image: '/assets/images/bridal2.png'
  //   },
  //   {
  //     id: 3,
  //     name: 'Bella Sposa',
  //     location: 'Bakı, Azadlıq pros.',
  //     price: '$$$',
  //     rating: 4.8,
  //     badge: 'Yeni',
  //     image: '/assets/images/bridal1.png'
  //   }
  // ];
}
