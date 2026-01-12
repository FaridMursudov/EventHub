import { Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { RestaurantsComponent } from './components/restaurants/restaurants.component';
import { RestaurantDetailComponent } from './components/restaurants/restaurant/restaurant.component';
import { BridalStoreComponent } from './components/bridal-stores/bridal-store/bridal-store.component';
import { ContactComponent } from './components/contact/contact.component';
import { BridalStoresComponent } from './components/bridal-stores/bridal-stores.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomePageComponent,
    },
    {
        path: 'restaurants',
        component: RestaurantsComponent,
    },
    {
        path: 'restaurants/:id',
        component: RestaurantDetailComponent,
    },
    {
        path: 'bridal-stores',
        component: BridalStoresComponent,
    },
    {
        path: 'bridal-stores/:id',
        component: BridalStoreComponent,
    },
    {
        path: 'contact',
        component: ContactComponent,
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
