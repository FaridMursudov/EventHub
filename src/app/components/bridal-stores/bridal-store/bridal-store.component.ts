import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BridalStore, CatalogItem, Collection, Review } from '../../../models/bridal-store.model';

@Component({
    selector: 'app-bridal-store',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './bridal-store.component.html',
    styleUrl: './bridal-store.component.scss'
})
export class BridalStoreComponent implements OnInit {
    bridalStore: BridalStore | undefined;
    catalogCategories: { name: string, items: CatalogItem[] }[] = [];
    sanitizedMapUrl: SafeResourceUrl | undefined;
    galleryChunks: string[][] = [];
    collectionChunks: Collection[][] = [];

    // Lightbox
    isLightboxOpen = false;
    currentImageIndex = 0;
    currentLightboxImages: string[] = [];

    // Review Form
    newName: string = '';
    newRating: number = 0;
    newComment: string = '';
    hoverRating: number = 0;

    // Mock data
    privateallBridalStores: BridalStore[] = [
        {
            id: 1,
            name: 'Ağ Çiçəyim',
            location: 'Bakı, Nərimanov',
            address: 'Bakı şəhəri, Təbriz küçəsi 55',
            phone: '+994 50 555 12 34',
            email: 'info@agciyeyim.az',
            website: 'www.agciyeyim.az',
            description: 'Ağ Çiçəyim ən özəl gününüzdə yanınızdadır. Dünyaca məşhur brendlərin gəlinlikləri, özəl dizaynlar və aksessuarlar bir ünvanda.',
            rating: 4.9,
            badge: 'Premium',
            mainImage: '/assets/images/restaurant1.png', // Fallback to existing images for now
            gallery: [
                '/assets/images/restaurant1.png',
                '/assets/images/restaurant2.png',
                '/assets/images/restaurant3.png',
                '/assets/images/restaurant1.png',
                '/assets/images/restaurant2.png',
                '/assets/images/restaurant3.png'
            ],
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.428490196238!2d49.867092415394!3d40.409261679366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d40a0333cd1%3A0x8cf168923a195f26!2sBaku%2C%20Azerbaijan!5e0!3m2!1sen!2s!4v1641888000000!5m2!1sen!2s',
            catalog: [
                { name: 'Princess Gəlinlik', description: 'Krujeva detallı, uzun şleyfli', price: '2500 AZN', category: 'Gəlinlik', image: '/assets/images/restaurant1.png' },
                { name: 'Helen Stil', description: 'Sadə və zərif görünüş', price: '1800 AZN', category: 'Gəlinlik', image: '/assets/images/restaurant2.png' },
                { name: 'Qırmızı Xına Donu', description: 'Milli ornamentlərlə işlənmiş', price: '800 AZN', category: 'Xınayaxdı', image: '/assets/images/restaurant3.png' },
                { name: 'Tac', description: 'Svarovski daşlarla bəzədilmiş', price: '150 AZN', category: 'Aksessuarlar', image: '/assets/images/restaurant1.png' },
                { name: 'Duvaq', description: 'Uzun ispan krujevası', price: '200 AZN', category: 'Aksessuarlar', image: '/assets/images/restaurant2.png' }
            ],
            collections: [
                {
                    name: 'Bahar 2026',
                    description: 'Yazın təravətini əks etdirən yüngül və zərif modellər.',
                    images: ['/assets/images/restaurant1.png', '/assets/images/restaurant2.png'],
                    features: ['Təbii parçalar', 'Floral naxışlar', 'Pastel tonlar']
                },
                {
                    name: 'Royal Series',
                    description: 'Kral ailəsinə layiq möhtəşəm və dəbdəbəli dizaynlar.',
                    images: ['/assets/images/restaurant2.png', '/assets/images/restaurant3.png'],
                    features: ['Əl işləmələri', 'Uzun şleyf', 'Parıltılı daşlar']
                },
                {
                    name: 'Minimalist',
                    description: 'Sadəliyi sevənlər üçün xüsusi hazırlanmış kolleksiya.',
                    images: ['/assets/images/restaurant3.png', '/assets/images/restaurant1.png'],
                    features: ['Düz kəsim', 'Satin parça', 'Modern şıqlıq']
                }
            ],
            reviews: [
                {
                    userName: 'Leyla Ə.',
                    rating: 5,
                    comment: 'Gəlinliyim möhtəşəm idi, hamı çox bəyəndi.',
                    date: '15 Yanvar, 2026',
                    reply: {
                        comment: 'Xoşbəxtliklər arzulayırıq Leyla xanım!',
                        date: '16 Yanvar, 2026'
                    }
                }
            ],
            services: [
                { name: 'Dərzi xidməti', icon: 'bi-scissors', price: 'Ödənişsiz' },
                { name: 'Evə çatdırılma', icon: 'bi-truck' },
                { name: 'Stilist məsləhəti', icon: 'bi-person-check', price: '+50 AZN' },
                { name: 'Quru təmizləmə', icon: 'bi-stars', price: '+100 AZN' }
            ]
        }
    ];

    constructor(
        private route: ActivatedRoute,
        private sanitizer: DomSanitizer
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = +params['id'];
            this.bridalStore = this.privateallBridalStores.find(r => r.id === id);

            if (!this.bridalStore) {
                this.bridalStore = this.privateallBridalStores[0];
                this.bridalStore.id = id;
            }

            if (this.bridalStore) {
                this.groupCatalog();
                this.chunkGallery();
                this.chunkCollections();
                this.sanitizedMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.bridalStore.mapUrl);
            }
        });

        window.scrollTo(0, 0);
    }

    chunkGallery() {
        if (!this.bridalStore) return;
        const size = 3;
        this.galleryChunks = [];
        for (let i = 0; i < this.bridalStore.gallery.length; i += size) {
            this.galleryChunks.push(this.bridalStore.gallery.slice(i, i + size));
        }
    }

    chunkCollections() {
        if (!this.bridalStore) return;
        const chunkSize = 2;
        this.collectionChunks = [];
        for (let i = 0; i < this.bridalStore.collections.length; i += chunkSize) {
            this.collectionChunks.push(this.bridalStore.collections.slice(i, i + chunkSize));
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

    groupCatalog() {
        if (!this.bridalStore) return;

        const groups = this.bridalStore.catalog.reduce((acc, item) => {
            const category = item.category;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(item);
            return acc;
        }, {} as { [key: string]: CatalogItem[] });

        this.catalogCategories = Object.keys(groups).map(key => ({
            name: key,
            items: groups[key]
        }));
    }

    setRating(rating: number) {
        this.newRating = rating;
    }

    submitReview() {
        if (!this.bridalStore || this.newRating === 0 || !this.newComment.trim() || !this.newName.trim()) return;

        const newReview: Review = {
            userName: this.newName,
            rating: this.newRating,
            comment: this.newComment,
            date: new Date().toLocaleDateString('az-AZ', { day: 'numeric', month: 'long', year: 'numeric' })
        };

        this.bridalStore.reviews.unshift(newReview);

        this.newName = '';
        this.newRating = 0;
        this.newComment = '';
    }
}
