import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardDetails, MainItemCardComponent } from '../../common/main-item-card/main-item-card.component';

@Component({
  selector: 'app-restaurant-section',
  standalone: true,
  imports: [CommonModule, RouterLink, MainItemCardComponent],
  templateUrl: './restaurant-section.component.html',
  styleUrl: './restaurant-section.component.scss'
})
export class RestaurantSectionComponent {
  // restaurants = [
  //   {
  //     id: 1,
  //     name: 'Sərin Restoran',
  //     location: 'Bakı, Mərdəkan yolu',
  //     price: '$$$',
  //     rating: 4.8,
  //     badge: 'Premium',
  //     image: '/assets/images/restaurant1.png',
  //     halls: [
  //       { name: 'Boyuk Zal', capacity: '500' },
  //       { name: 'Kichik Zal', capacity: '200' },
  //       { name: 'VIP Zal', capacity: '100' }
  //     ]
  //   },
  //   {
  //     id: 2,
  //     name: 'Xarı Bülbül',
  //     location: 'Bakı, Xətai r-nu',
  //     price: '$$$$',
  //     rating: 4.9,
  //     badge: '',
  //     image: '/assets/images/restaurant2.png',
  //     halls: [
  //       { name: 'Zal 1', capacity: '300' },
  //       { name: 'Zal 2', capacity: '150' }
  //     ]
  //   },
  //   {
  //     id: 3,
  //     name: 'Mirvari Restoran',
  //     location: 'Bakı, Dənizkənarı Bulvar',
  //     price: '$$$',
  //     rating: 4.7,
  //     badge: 'Yeni',
  //     image: '/assets/images/restaurant3.png',
  //     halls: [
  //       { name: 'Esas Zal', capacity: '400' }
  //     ]
  //   }
  // ];

  restaurants: Partial<CardDetails>[] = [
    {
      id: 1,
      name: 'Sərin Restoran',
      address: 'Bakı, Mərdəkan yolu',
      rating: 4.8,
      metaInfo: '3 Zal',
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/restaurant1.png',
      routerLink: ['/restaurants', '1']
      // halls: [
      //   { name: 'Boyuk Zal', capacity: '500' },
      //   { name: 'Kichik Zal', capacity: '200' },
      //   { name: 'VIP Zal', capacity: '100' }
      // ]
    },
    {
      id: 2,
      name: 'Xarı Bülbül',
      address: 'Bakı, Xətai r-nu',
      rating: 4.9,
      metaInfo: '2 Zal',
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/restaurant2.png',
      routerLink: ['/restaurants', '2'],
      // halls: [
      //   { name: 'Zal 1', capacity: '300' },
      //   { name: 'Zal 2', capacity: '150' }
      // ]
    },
    {
      id: 3,
      name: 'Mirvari Restoran',
      address: 'Bakı, Dənizkənarı Bulvar',
      rating: 4.7,
      metaInfo: '1 Zal',
      badge: {
        label: 'Yeni',
        icon: 'bi me-1 bi-stars'
      },
      imageUrl: '/assets/images/restaurant3.png',
      routerLink: ['/restaurants', '3']
    },
    {
      id: 4,
      name: 'Xarı Bülbül',
      address: 'Bakı, Xətai r-nu',
      rating: 4.7,
      metaInfo: '5 Zal',
      badge: {
        label: 'Yeni',
        icon: 'bi me-1 bi-stars'
      },
      imageUrl: '/assets/images/restaurant3.png',
      routerLink: ['/restaurants', '4']
    }
  ];
}
