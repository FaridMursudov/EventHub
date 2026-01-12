export interface CatalogItem {
    name: string;
    description: string;
    price: string;
    image?: string;
    category: 'Gəlinlik' | 'Xınayaxdı' | 'Nişan' | 'Ziyafət' | 'Aksessuarlar' | 'Ayaqqabılar';
}

export interface Collection {
    name: string;
    description: string;
    images: string[];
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

export interface BridalStore {
    id: number;
    name: string;
    location: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    description: string;
    rating: number;
    badge: string;
    mainImage: string;
    gallery: string[];
    mapUrl: string;
    catalog: CatalogItem[];
    collections: Collection[];
    reviews: Review[];
    services?: Service[];
}
