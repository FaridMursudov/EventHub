export interface MenuItem {
    name: string;
    description: string;
    price: string;
    image?: string;
    category: 'Səhər yeməyi' | 'Soyuq qəlyanaltılar' | 'İsti yeməklər' | 'İçkilər' | 'Şirniyyat' | 'Salatlar' | 'Dessertlər';
}

export interface WeddingHall {
    name: string;
    capacity: string;
    images: string[];
    description: string;
    features: string[];
}

export interface Review {
    userName: string;
    rating: number;
    comment: string;
    date: string;
    reply?: {
        comment: string;
        date: string;
    };
}

export interface Service {
    name: string;
    price?: string;
    icon?: string;
}

export interface Restaurant {
    id: number;
    name: string;
    location: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    description: string;
    price: string;
    rating: number;
    badge: string;
    mainImage: string;
    gallery: string[];
    mapUrl: string; // Embed URL or coordinates
    menu: MenuItem[];
    halls: WeddingHall[];
    reviews: Review[];
    services?: Service[];
}
