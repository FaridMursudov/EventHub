import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardDetails, MainItemCardComponent } from '../../common/main-item-card/main-item-card.component';
import { WeddingCar } from '../../../models/wedding-car.model';

@Component({
    selector: 'app-wedding-cars-section',
    standalone: true,
    imports: [CommonModule, RouterLink, MainItemCardComponent],
    templateUrl: './wedding-cars-section.component.html',
    styleUrl: './wedding-cars-section.component.scss'
})
export class WeddingCarsSectionComponent {
    weddingCars: WeddingCar[] = [
        {
            id: 1,
            name: 'Rolls-Royce Phantom',
            city: 'Bakı',
            imageUrl: '/assets/images/rolls.jpg', // Placeholder as requested
            rating: 4.9,
            isRetro: false,
            includesDecoration: true,
            badge: 'Premium'
        },
        {
            id: 2,
            name: 'Mercedes S-Class',
            city: 'Gəncə',
            imageUrl: '/assets/images/restaurant2.png', // Placeholder as requested
            rating: 4.8,
            isRetro: false,
            badge: 'Yeni'
        },
        {
            id: 3,
            name: 'Chaika M13',
            city: 'Sumqayıt',
            imageUrl: '/assets/images/restaurant3.png', // Placeholder as requested
            rating: 4.7,
            isRetro: true
        },
        {
            id: 4,
            name: 'Lincoln Town Car',
            city: 'Bakı',
            imageUrl: '/assets/images/lincoln-town-car.jpg', // Placeholder as requested
            rating: 4.6,
            isRetro: true,
            badge: 'Premium'
        }
    ];

    getCarCardDetails(car: WeddingCar): Partial<CardDetails> {
        let metaInfo = '';
        let metaInfoIcon: string | undefined = undefined;

        if (car.includesDecoration) {
            metaInfo = 'Dekorasiya daxildir';
            metaInfoIcon = 'bi bi-flower3';
        }

        const badge = car.badge ? {
            label: car.badge,
            icon: car.badge === 'Premium' ? 'bi me-1 bi-gem' : 'bi me-1 bi-stars'
        } : undefined;

        const details: Partial<CardDetails> = {
            id: car.id,
            name: car.name,
            address: car.city, // User said address -> just city name
            rating: car.rating,
            imageUrl: car.imageUrl,
            metaInfo: metaInfo,
            metaInfoIcon: metaInfoIcon,
            routerLink: ['/wedding-cars', car.id], // Placeholder route
            badge: badge
        };

        return details;
    }
}
