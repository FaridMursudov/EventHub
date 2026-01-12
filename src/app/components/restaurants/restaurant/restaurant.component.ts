import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Restaurant, Review, MenuItem, WeddingHall } from '../../../models/restaurant.model';

@Component({
    selector: 'app-restaurant-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './restaurant.component.html',
    styleUrl: './restaurant.component.scss'
})
export class RestaurantDetailComponent implements OnInit {
    restaurant: Restaurant | undefined;
    menuCategories: { name: string, items: MenuItem[] }[] = [];
    sanitizedMapUrl: SafeResourceUrl | undefined;
    galleryChunks: string[][] = [];
    hallChunks: WeddingHall[][] = [];

    // Lightbox
    isLightboxOpen = false;
    currentImageIndex = 0;
    currentLightboxImages: string[] = [];

    // Review Form
    newName: string = '';
    newRating: number = 0;
    newComment: string = '';
    hoverRating: number = 0;

    // Mock data for demonstration - in a real app, this would come from a service
    private allRestaurants: Restaurant[] = [
        {
            id: 1,
            name: 'Sərin Restoran',
            location: 'Bakı, Mərdəkan yolu',
            address: 'Bakı şəhəri, Mərdəkan şossesi 12',
            phone: '+994 50 123 45 67',
            email: 'info@serin.az',
            website: 'www.serin.az',
            description: 'Sərin Restoran illərin təcrübəsi ilə sizə unudulmaz toy mərasimləri təklif edir. Geniş ərazisi, təbiət qoynunda yerləşən zalları və dadlı mətbəxi ilə xidmətinizdəyik.',
            price: '$$$',
            rating: 4.8,
            badge: 'Məşhur',
            mainImage: '/assets/images/restaurant1.png',
            gallery: [
                '/assets/images/restaurant1.png',
                '/assets/images/restaurant2.png',
                '/assets/images/restaurant3.png',
                '/assets/images/restaurant1.png',
                '/assets/images/restaurant2.png',
                '/assets/images/restaurant3.png'
            ],
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.428490196238!2d49.867092415394!3d40.409261679366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d40a0333cd1%3A0x8cf168923a195f26!2sBaku%2C%20Azerbaijan!5e0!3m2!1sen!2s!4v1641888000000!5m2!1sen!2s',
            menu: [
                { name: 'Xüsusi Sərin Kebabı', description: 'Quzu əti, quyruq, xüsusi ədviyyatlar', price: '25 AZN', category: 'İsti yeməklər', image: '/assets/images/restaurant1.png' },
                { name: 'Şah Plov', description: 'Qaralı, ərikli və üzümlü plov', price: '45 AZN', category: 'İsti yeməklər', image: '/assets/images/restaurant2.png' },
                { name: 'Paytaxt Salatı', description: 'Klassik resept ilə hazırlanan salat', price: '8 AZN', category: 'Salatlar', image: '/assets/images/restaurant3.png' },
                { name: 'Manqal Salatı', description: 'Közdə bişmiş tərəvəzlər', price: '10 AZN', category: 'Salatlar', image: '/assets/images/restaurant1.png' },
                { name: 'Paxlava', description: 'Xüsusi yağ və qoz ilə hazırlanan milli şirniyyat', price: '12 AZN', category: 'Dessertlər', image: '/assets/images/restaurant2.png' },
                { name: 'Meyvə Assorti', description: 'Mövsümi təzə meyvələr', price: '20 AZN', category: 'Dessertlər', image: '/assets/images/restaurant3.png' }
            ],
            halls: [
                {
                    name: 'Kristal Zal',
                    capacity: '500 nəfər',
                    images: ['/assets/images/restaurant1.png', '/assets/images/restaurant2.png', '/assets/images/restaurant3.png'],
                    description: 'Lüks və müasir dizayna malik geniş zal.',
                    features: ['Geniş səhnə', 'Professional səs sistemi', 'VİP otaqlar']
                },
                {
                    name: 'Garden Terrace',
                    capacity: '300 nəfər',
                    images: ['/assets/images/restaurant2.png', '/assets/images/restaurant3.png', '/assets/images/restaurant1.png'],
                    description: 'Açıq havada, yaşıllıqlar içində toy mərasimləri üçün.',
                    features: ['Açıq hava', 'Canlı musiqi imkanı', 'Xüsusi dekorasiya']
                },
                {
                    name: 'VİP Brilliant',
                    capacity: '150 nəfər',
                    images: ['/assets/images/restaurant3.png', '/assets/images/restaurant1.png'],
                    description: 'Eleqant və butik tərzində kiçik mərasimlər üçün.',
                    features: ['Klassik dizayn', 'Yüksək xidmət', 'İntim mühit']
                },
                {
                    name: 'Gümüş Zal',
                    capacity: '400 nəfər',
                    images: ['/assets/images/restaurant1.png', '/assets/images/restaurant3.png'],
                    description: 'Müasir işıqlandırma sistemi ilə təchiz olunmuş zal.',
                    features: ['Led ekranlar', 'Lazer şou', 'Geniş parket']
                },
                {
                    name: 'Qızıl Salon',
                    capacity: '600 nəfər',
                    images: ['/assets/images/restaurant2.png', '/assets/images/restaurant1.png', '/assets/images/restaurant3.png'],
                    description: 'Böyük və möhtəşəm tədbirlər üçün nəzərdə tutulmuş zal.',
                    features: ['Yüksək tavan', 'Qızıl dekorasiya', 'Geniş rəqs meydançası']
                },
                {
                    name: 'Panorama Teras',
                    capacity: '250 nəfər',
                    images: ['/assets/images/restaurant3.png', '/assets/images/restaurant2.png'],
                    description: 'Şəhər mənzərəli, açıq havada unudulmaz anlar üçün.',
                    features: ['Şəhər mənzərəsi', 'Müasir dizayn', 'Xüsusi işıqlandırma']
                },
                {
                    name: 'Mirvari Zal',
                    capacity: '350 nəfər',
                    images: ['/assets/images/restaurant1.png', '/assets/images/restaurant3.png'],
                    description: 'Zərif və klassik üslubda bəzədilmiş, rahat atmosferli zal.',
                    features: ['Mirvari bəzəklər', 'Rahat oturacaqlar', 'Sakit mühit']
                }
            ],
            reviews: [
                {
                    userName: 'Aysel M.',
                    rating: 5,
                    comment: 'Hər şey mükəmməl idi. Servis çox sürətli idi.',
                    date: '12 Dekabr, 2025',
                    reply: {
                        comment: 'Təşəkkür edirik Aysel xanım! Sizi yenidən görməyə şad olarıq.',
                        date: '13 Dekabr, 2025'
                    }
                }
            ],
            services: [
                { name: 'Video çəkiliş (4K)', icon: 'bi-camera-reels', price: '+250 AZN' },
                { name: 'Dron çəkilişi', icon: 'bi-airplane', price: '+100 AZN' },
                { name: 'Gəlin maşını (Retro)', icon: 'bi-car-front', price: '+150 AZN' },
                { name: 'Professional Səs Sistemi', icon: 'bi-megaphone' },
                { name: 'Dekorasiya', icon: 'bi-flower1' },
                { name: 'VİP Gözləmə Otağı', icon: 'bi-person-badge' },
                { name: 'Parking xidməti', icon: 'bi-p-square' }
            ]
        },
        // Adding few more for routing tests
        {
            id: 2,
            name: 'Xarı Bülbül',
            location: 'Bakı, Xətai r-nu',
            address: 'Bakı şəhəri, Xətai rayonu, 8 noyabr pr.',
            phone: '+994 55 987 65 43',
            email: 'contact@xaribulbul.az',
            website: 'www.xaribulbul.az',
            description: 'Milli üslubda dizayn edilmiş, ənənəvi Azərbaycan qonaqpərvərliyi ilə seçilən məkan.',
            price: '$$$$',
            rating: 4.9,
            badge: '',
            mainImage: '/assets/images/restaurant2.png',
            gallery: ['/assets/images/restaurant2.png'],
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.428490196238!2d49.867092415394!3d40.409261679366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d40a0333cd1%3A0x8cf168923a195f26!2sBaku%2C%20Azerbaijan!5e0!3m2!1sen!2s!4v1641888000000!5m2!1sen!2s',
            menu: [],
            halls: [],
            reviews: []
        }
    ];

    constructor(
        private route: ActivatedRoute,
        private sanitizer: DomSanitizer
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = +params['id'];
            this.restaurant = this.allRestaurants.find(r => r.id === id);
            // Fallback if not found in mock list
            if (!this.restaurant) {
                this.restaurant = this.allRestaurants[0];
                this.restaurant.id = id;
            }

            if (this.restaurant) {
                this.groupMenu();
                this.chunkGallery();
                this.chunkHalls();
                this.sanitizedMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.restaurant.mapUrl);
            }
        });

        window.scrollTo(0, 0);
    }

    chunkGallery() {
        if (!this.restaurant) return;
        const size = 3;
        this.galleryChunks = [];
        for (let i = 0; i < this.restaurant.gallery.length; i += size) {
            this.galleryChunks.push(this.restaurant.gallery.slice(i, i + size));
        }
    }

    chunkHalls() {
        if (!this.restaurant) return;
        const chunkSize = 2; // Show 2 halls per slide
        this.hallChunks = [];
        for (let i = 0; i < this.restaurant.halls.length; i += chunkSize) {
            this.hallChunks.push(this.restaurant.halls.slice(i, i + chunkSize));
        }
    }

    openLightbox(images: string[], index: number) {
        this.currentLightboxImages = images;
        this.currentImageIndex = index;
        this.isLightboxOpen = true;
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        this.isLightboxOpen = false;
        this.currentLightboxImages = [];
        document.body.style.overflow = 'auto';
    }

    navigateLightbox(direction: number) {
        const total = this.currentLightboxImages.length;
        if (total === 0) return;
        this.currentImageIndex = (this.currentImageIndex + direction + total) % total;
    }

    groupMenu() {
        if (!this.restaurant) return;

        const groups = this.restaurant.menu.reduce((acc, item) => {
            const category = item.category;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(item);
            return acc;
        }, {} as { [key: string]: MenuItem[] });

        this.menuCategories = Object.keys(groups).map(key => ({
            name: key,
            items: groups[key]
        }));
    }

    setRating(rating: number) {
        this.newRating = rating;
    }

    submitReview() {
        if (!this.restaurant || this.newRating === 0 || !this.newComment.trim() || !this.newName.trim()) return;

        const newReview: Review = {
            userName: this.newName,
            rating: this.newRating,
            comment: this.newComment,
            date: new Date().toLocaleDateString('az-AZ', { day: 'numeric', month: 'long', year: 'numeric' })
        };

        this.restaurant.reviews.unshift(newReview);

        // Reset form
        this.newName = '';
        this.newRating = 0;
        this.newComment = '';
    }
}
