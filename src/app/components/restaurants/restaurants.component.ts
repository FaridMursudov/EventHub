import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../common/pagination/pagination.component';
import { DropdownComponent } from '../common/dropdown/dropdown.component';
import { RouterLink } from '@angular/router';
import { DropdownItem } from '../../models/dropdown-item.model';
import { CardDetails, MainItemCardComponent } from '../common/main-item-card/main-item-card.component';

declare var bootstrap: any;

@Component({
  selector: 'app-restaurants',
  standalone: true,
  imports: [CommonModule, PaginationComponent, DropdownComponent, MainItemCardComponent],
  templateUrl: './restaurants.component.html',
  styleUrl: './restaurants.component.scss'
})
export class RestaurantsComponent implements AfterViewInit {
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
  //   },
  //   {
  //     id: 4,
  //     name: 'Gülüstan Sarayı',
  //     location: 'Bakı, Şəhidlər Xiyabanı yaxınlığı',
  //     price: '$$$$$',
  //     rating: 5.0,
  //     badge: 'Premium',
  //     image: '/assets/images/restaurant1.png',
  //     halls: [
  //       { name: 'Boyuk Zal', capacity: '600' },
  //       { name: 'Kichik Zal', capacity: '300' }
  //     ]
  //   },
  //   {
  //     id: 5,
  //     name: 'Böyük Saray',
  //     location: 'Bakı, Sabunçu r-nu',
  //     price: '$$$$',
  //     rating: 4.6,
  //     badge: '',
  //     image: '/assets/images/restaurant2.png',
  //     halls: [
  //       { name: 'Zal 1', capacity: '500' },
  //       { name: 'Zal 2', capacity: '250' }
  //     ]
  //   },
  //   {
  //     id: 6,
  //     name: 'Buta Palace',
  //     location: 'Bakı, Suraxanı r-nu',
  //     price: '$$$$$',
  //     rating: 4.9,
  //     badge: 'Premium',
  //     image: '/assets/images/restaurant3.png',
  //     halls: [
  //       { name: 'Buta Hall', capacity: '1000' }
  //     ]
  //   },
  //   {
  //     id: 7,
  //     name: 'Ağ Saray',
  //     location: 'Bakı, Binəqədi r-nu',
  //     price: '$$$',
  //     rating: 4.5,
  //     badge: '',
  //     image: '/assets/images/restaurant1.png',
  //     halls: [
  //       { name: 'Zal 1', capacity: '350' },
  //       { name: 'Zal 2', capacity: '150' }
  //     ]
  //   },
  //   {
  //     id: 8,
  //     name: 'Monte Carlo',
  //     location: 'Bakı, Səbail r-nu',
  //     price: '$$$$',
  //     rating: 4.8,
  //     badge: '',
  //     image: '/assets/images/restaurant2.png',
  //     halls: [
  //       { name: 'Panorama Hall', capacity: '400' }
  //     ]
  //   },
  //   {
  //     id: 9,
  //     name: 'Avenue Restoran',
  //     location: 'Bakı, Heydər Əliyev pros.',
  //     price: '$$$',
  //     rating: 4.7,
  //     badge: '',
  //     image: '/assets/images/restaurant3.png',
  //     halls: [
  //       { name: 'Main Hall', capacity: '300' },
  //       { name: 'Terrace', capacity: '100' }
  //     ]
  //   }
  // ];

  // Filter Options


  // restaurants: Partial<CardDetails>[] = [
  //   {
  //     id: 1,
  //     name: 'Sərin Restoran',
  //     address: 'Bakı, Mərdəkan yolu',
  //     // price: '$$$',
  //     rating: 4.8,
  //     badge: {
  //       icon: 'bi me-1 bi-gem',
  //       label: 'Premium'
  //     },
  //     metaInfo: '3 Zal',
  //     routerLink: ['/restaurants', 1],
  //     // badge: 'Premium',
  //     imageUrl: '/assets/images/restaurant1.png',
  //     // halls: [
  //     //   { name: 'Boyuk Zal', capacity: '500' },
  //     //   { name: 'Kichik Zal', capacity: '200' },
  //     //   { name: 'VIP Zal', capacity: '100' }
  //     // ]
  //   },
  //   {
  //     id: 2,
  //     name: 'Xarı Bülbül',
  //     address: 'Bakı, Xətai r-nu',
  //     // price: '$$$$',
  //     rating: 4.9,
  //     badge: {
  //       icon: 'bi me-1 bi-stars',
  //       label: 'Yeni'
  //     },
  //     imageUrl: '/assets/images/restaurant2.png',
  //     metaInfo: '2 Zal',
  //     routerLink: ['/restaurants', 2],
  //     // halls: [
  //     //   { name: 'Zal 1', capacity: '300' },
  //     //   { name: 'Zal 2', capacity: '150' }
  //     // ]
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
  //   },
  //   {
  //     id: 4,
  //     name: 'Gülüstan Sarayı',
  //     location: 'Bakı, Şəhidlər Xiyabanı yaxınlığı',
  //     price: '$$$$$',
  //     rating: 5.0,
  //     badge: 'Premium',
  //     image: '/assets/images/restaurant1.png',
  //     halls: [
  //       { name: 'Boyuk Zal', capacity: '600' },
  //       { name: 'Kichik Zal', capacity: '300' }
  //     ]
  //   },
  //   {
  //     id: 5,
  //     name: 'Böyük Saray',
  //     location: 'Bakı, Sabunçu r-nu',
  //     price: '$$$$',
  //     rating: 4.6,
  //     badge: '',
  //     image: '/assets/images/restaurant2.png',
  //     halls: [
  //       { name: 'Zal 1', capacity: '500' },
  //       { name: 'Zal 2', capacity: '250' }
  //     ]
  //   },
  //   {
  //     id: 6,
  //     name: 'Buta Palace',
  //     location: 'Bakı, Suraxanı r-nu',
  //     price: '$$$$$',
  //     rating: 4.9,
  //     badge: 'Premium',
  //     image: '/assets/images/restaurant3.png',
  //     halls: [
  //       { name: 'Buta Hall', capacity: '1000' }
  //     ]
  //   },
  //   {
  //     id: 7,
  //     name: 'Ağ Saray',
  //     location: 'Bakı, Binəqədi r-nu',
  //     price: '$$$',
  //     rating: 4.5,
  //     badge: '',
  //     image: '/assets/images/restaurant1.png',
  //     halls: [
  //       { name: 'Zal 1', capacity: '350' },
  //       { name: 'Zal 2', capacity: '150' }
  //     ]
  //   },
  //   {
  //     id: 8,
  //     name: 'Monte Carlo',
  //     location: 'Bakı, Səbail r-nu',
  //     price: '$$$$',
  //     rating: 4.8,
  //     badge: '',
  //     image: '/assets/images/restaurant2.png',
  //     halls: [
  //       { name: 'Panorama Hall', capacity: '400' }
  //     ]
  //   },
  //   {
  //     id: 9,
  //     name: 'Avenue Restoran',
  //     location: 'Bakı, Heydər Əliyev pros.',
  //     price: '$$$',
  //     rating: 4.7,
  //     badge: '',
  //     image: '/assets/images/restaurant3.png',
  //     halls: [
  //       { name: 'Main Hall', capacity: '300' },
  //       { name: 'Terrace', capacity: '100' }
  //     ]
  //   }
  // ];


  restaurants: Partial<CardDetails>[] = [
    {
      id: 1,
      name: 'Sərin Restoran',
      address: 'Bakı, Mərdəkan yolu',
      rating: 4.8,
      badge: {
        icon: 'bi me-1 bi-gem',
        label: 'Premium'
      },
      metaInfo: '3 Zal',
      routerLink: ['/restaurants', 1],
      imageUrl: '/assets/images/restaurant1.png'
    },
    {
      id: 2,
      name: 'Xarı Bülbül',
      address: 'Bakı, Xətai r-nu',
      rating: 4.9,
      badge: {
        icon: 'bi me-1 bi-stars',
        label: 'Yeni'
      },
      metaInfo: '2 Zal',
      routerLink: ['/restaurants', 2],
      imageUrl: '/assets/images/restaurant2.png'
    },
    {
      id: 3,
      name: 'Mirvari Restoran',
      address: 'Bakı, Dənizkənarı Bulvar',
      rating: 4.7,
      badge: {
        icon: 'bi me-1 bi-stars',
        label: 'Yeni'
      },
      metaInfo: '1 Zal',
      routerLink: ['/restaurants', 3],
      imageUrl: '/assets/images/restaurant3.png'
    },
    {
      id: 4,
      name: 'Gülüstan Sarayı',
      address: 'Bakı, Şəhidlər Xiyabanı yaxınlığı',
      rating: 5.0,
      badge: {
        icon: 'bi me-1 bi-gem',
        label: 'Premium'
      },
      metaInfo: '2 Zal',
      routerLink: ['/restaurants', 4],
      imageUrl: '/assets/images/restaurant1.png'
    },
    {
      id: 5,
      name: 'Böyük Saray',
      address: 'Bakı, Sabunçu r-nu',
      rating: 4.6,
      metaInfo: '2 Zal',
      routerLink: ['/restaurants', 5],
      imageUrl: '/assets/images/restaurant2.png'
    },
    {
      id: 6,
      name: 'Buta Palace',
      address: 'Bakı, Suraxanı r-nu',
      rating: 4.9,
      badge: {
        icon: 'bi me-1 bi-gem',
        label: 'Premium'
      },
      metaInfo: '1 Zal',
      routerLink: ['/restaurants', 6],
      imageUrl: '/assets/images/restaurant3.png'
    },
    {
      id: 7,
      name: 'Ağ Saray',
      address: 'Bakı, Binəqədi r-nu',
      rating: 4.5,
      metaInfo: '2 Zal',
      routerLink: ['/restaurants', 7],
      imageUrl: '/assets/images/restaurant1.png'
    },
    {
      id: 8,
      name: 'Monte Carlo',
      address: 'Bakı, Səbail r-nu',
      rating: 4.8,
      metaInfo: '1 Zal',
      routerLink: ['/restaurants', 8],
      imageUrl: '/assets/images/restaurant2.png'
    },
    {
      id: 9,
      name: 'Avenue Restoran',
      address: 'Bakı, Heydər Əliyev pros.',
      rating: 4.7,
      metaInfo: '2 Zal',
      routerLink: ['/restaurants', 9],
      imageUrl: '/assets/images/restaurant3.png'
    }
  ];


  locationOptions: DropdownItem[] = [
    { key: 0, displayName: 'Bütün Bakı' },
    { key: 1, displayName: 'Xətai r-nu' },
    { key: 2, displayName: 'Səbail r-nu' },
    { key: 3, displayName: 'Nərimanov r-nu' },
    { key: 4, displayName: 'Mərdəkan' }
  ];

  ratingOptions: DropdownItem[] = [
    { key: 0, displayName: 'Hamısı' },
    { key: 1, displayName: '5 ulduz' },
    { key: 2, displayName: '4+ ulduz' }
  ];

  priceOptions: DropdownItem[] = [
    { key: 0, displayName: 'Hamısı' },
    { key: 1, displayName: '$' },
    { key: 2, displayName: '$$' },
    { key: 3, displayName: '$$$' },
    { key: 4, displayName: '$$$$' }
  ];

  // Selected Keys
  selectedLocationKey: number = 0;
  selectedRatingKey: number = 0;
  selectedPriceKey: number = 0;

  get carouselRestaurants() {
    return this.restaurants.slice(0, 5);
  }

  onLocationChange(item: DropdownItem) {
    this.selectedLocationKey = item.key as number;
  }

  onRatingChange(item: DropdownItem) {
    this.selectedRatingKey = item.key as number;
  }

  onPriceChange(item: DropdownItem) {
    this.selectedPriceKey = item.key as number;
  }

  ngAfterViewInit() {
    const carouselEl = document.querySelector('#restaurantCarousel');
    if (carouselEl && typeof bootstrap !== 'undefined') {
      new bootstrap.Carousel(carouselEl, {
        interval: 3000,
        ride: 'carousel',
        wrap: true,
        pause: false
      });
    }
  }
}
