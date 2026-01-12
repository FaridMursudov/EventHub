export interface WeddingCar {
    id: number;
    name: string;
    city: string;
    imageUrl: string;
    rating: number;
    isRetro: boolean;
    includesDecoration?: boolean;
    badge?: 'Premium' | 'Yeni';
    /* 
        The user might want price or other details later, 
        but for now this matches the specific request.
    */
}
