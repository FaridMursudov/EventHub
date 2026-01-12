import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../common/pagination/pagination.component';
import { DropdownComponent } from '../common/dropdown/dropdown.component';
import { DropdownItem } from '../../models/dropdown-item.model';
import { CardDetails, MainItemCardComponent } from '../common/main-item-card/main-item-card.component';

declare var bootstrap: any;

@Component({
  selector: 'app-bridals',
  standalone: true,
  imports: [CommonModule, PaginationComponent, DropdownComponent, MainItemCardComponent],
  templateUrl: './bridal-stores.component.html',
  styleUrl: './bridal-stores.component.scss'
})
export class BridalStoresComponent implements AfterViewInit {

  bridals: Partial<CardDetails>[] = [
    {
      id: 1,
      name: 'Salam',
      address: 'Bakı, Nizami küç.',
      // price: '$$$$',
      rating: 4.9,
      // badge: 'Premium',
      imageUrl: '/assets/images/bridal1.png',
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      routerLink: ['/bridal-stores', 1],
    },
    {
      id: 2,
      name: 'Eleqant Gəlinlik',
      address: 'Bakı, Nərimanov r-nu',
      rating: 4.7,
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', 2]
    },
    {
      id: 3,
      name: 'Princess Boutique',
      address: 'Bakı, Səbail r-nu',
      rating: 5.0,
      badge: {
        label: 'Premium',
        icon: 'bi me-1 bi-gem'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', 3]
    },
    {
      id: 4,
      name: 'Sədəf Gəlinlik',
      address: 'Bakı, Yasamal r-nu',
      rating: 4.6,
      badge: {
        icon: 'bi bi-gem',
        label: 'Premium'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', 4]
    },
    {
      id: 5,
      name: 'White Dream Salon',
      address: 'Bakı, Xətai r-nu',
      rating: 4.8,
      badge: {
        icon: 'bi bi-gem',
        label: 'Premium'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', 5]
    },
    {
      id: 6,
      name: 'Mirvari Gəlinlik',
      address: 'Bakı, Binəqədi r-nu',
      rating: 4.5,
      badge: {
        icon: 'bi bi-stars',
        label: 'Yeni'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', 6]
    },
    {
      id: 7,
      name: 'Royal Bridal',
      address: 'Bakı, 28 May',
      rating: 4.9,
      badge: {
        icon: 'bi bi-stars',
        label: 'Yeni'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', 7]
    },
    {
      id: 8,
      name: 'Ay işığı Salon',
      address: 'Bakı, Gənclik',
      rating: 4.7,
      badge: {
        icon: 'bi bi-stars',
        label: 'Yeni'
      },
      imageUrl: '/assets/images/bridal2.png',
      routerLink: ['/bridal-stores', 8]
    },
    {
      id: 9,
      name: 'Ledi Gəlinlik',
      address: 'Bakı, Azadlıq pros.',
      rating: 4.4,
      badge: {
        icon: 'bi bi-stars',
        label: 'Yeni'
      },
      imageUrl: '/assets/images/bridal1.png',
      routerLink: ['/bridal-stores', 9]
    }
  ];


  // bridals = [
  //   {
  //     id: 1,
  //     name: 'Grace Bridal Store',
  //     location: 'Bakı, Nizami küç.',
  //     price: '$$$$',
  //     rating: 4.9,
  //     badge: 'Premium',
  //     image: '/assets/images/bridal1.png'
  //   },
  //   {
  //     id: 2,
  //     name: 'Eleqant Gəlinlik',
  //     location: 'Bakı, Nərimanov r-nu',
  //     price: '$$$',
  //     rating: 4.7,
  //     badge: '',
  //     image: '/assets/images/bridal2.png'
  //   },
  //   {
  //     id: 3,
  //     name: 'Princess Boutique',
  //     location: 'Bakı, Səbail r-nu',
  //     price: '$$$$$',
  //     rating: 5.0,
  //     badge: 'Premium',
  //     image: '/assets/images/bridal1.png'
  //   },
  //   {
  //     id: 4,
  //     name: 'Sədəf Gəlinlik',
  //     location: 'Bakı, Yasamal r-nu',
  //     price: '$$',
  //     rating: 4.6,
  //     badge: '',
  //     image: '/assets/images/bridal2.png'
  //   },
  //   {
  //     id: 5,
  //     name: 'White Dream Salon',
  //     location: 'Bakı, Xətai r-nu',
  //     price: '$$$$',
  //     rating: 4.8,
  //     badge: 'Yeni',
  //     image: '/assets/images/bridal1.png'
  //   },
  //   {
  //     id: 6,
  //     name: 'Mirvari Gəlinlik',
  //     location: 'Bakı, Binəqədi r-nu',
  //     price: '$$$',
  //     rating: 4.5,
  //     badge: '',
  //     image: '/assets/images/bridal2.png'
  //   },
  //   {
  //     id: 7,
  //     name: 'Royal Bridal',
  //     location: 'Bakı, 28 May',
  //     price: '$$$$$',
  //     rating: 4.9,
  //     badge: 'Premium',
  //     image: '/assets/images/bridal1.png'
  //   },
  //   {
  //     id: 8,
  //     name: 'Ay işığı Salon',
  //     location: 'Bakı, Gənclik',
  //     price: '$$$',
  //     rating: 4.7,
  //     badge: '',
  //     image: '/assets/images/bridal2.png'
  //   },
  //   {
  //     id: 9,
  //     name: 'Ledi Gəlinlik',
  //     location: 'Bakı, Azadlıq pros.',
  //     price: '$$',
  //     rating: 4.4,
  //     badge: '',
  //     image: '/assets/images/bridal1.png'
  //   }
  // ];

  // Filter Options

  locationOptions: DropdownItem[] = [
    { key: 0, displayName: 'Bütün Bakı' },
    { key: 1, displayName: 'Nizami küç.' },
    { key: 2, displayName: 'Nərimanov r-nu' },
    { key: 3, displayName: 'Səbail r-nu' },
    { key: 4, displayName: 'Xətai r-nu' }
  ];

  styleOptions: DropdownItem[] = [
    { key: 0, displayName: 'Bütün Üslublar' },
    { key: 1, displayName: 'Ball Gown' },
    { key: 2, displayName: 'Mermaid' },
    { key: 3, displayName: 'A-Line' },
    { key: 4, displayName: 'Boho' }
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
  selectedStyleKey: number = 0;
  selectedPriceKey: number = 0;

  get carouselBridals() {
    return this.bridals.slice(0, 5);
  }

  onLocationChange(item: DropdownItem) {
    this.selectedLocationKey = item.key as number;
  }

  onStyleChange(item: DropdownItem) {
    this.selectedStyleKey = item.key as number;
  }

  onPriceChange(item: DropdownItem) {
    this.selectedPriceKey = item.key as number;
  }

  ngAfterViewInit() {
    const carouselEl = document.querySelector('#bridalsCarousel');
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
