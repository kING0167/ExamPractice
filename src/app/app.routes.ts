import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Description } from './description/description';
import { Lists } from './lists/lists';
import { Cart } from './cart/cart';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'description/:id', component: Description},
    {path: 'lists', component: Lists},
    {path: 'cart', component: Cart}
];
