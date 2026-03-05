import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { ArtistaComponent } from './component/artista/artista.component';
import { SearchComponent } from './component/search/search.component';

export const routes: Routes = [
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'artista',
        component: ArtistaComponent
    },
    {
        path: 'search',
        component: SearchComponent
    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home'
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
