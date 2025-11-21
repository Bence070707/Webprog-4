import { Routes } from '@angular/router';
import { Stock } from './features/stock/stock';
import { StockItemDetails } from './features/stock-item-details/stock-item-details';
import { StockCreate } from './features/stock-create/stock-create';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
    {path: "", component: Stock},
    {path: "product/:id", component: StockItemDetails},
    {path: "stock-create", component:StockCreate},
    {path:"not-found", component: NotFound},
    {path: "**", redirectTo: "not-found", pathMatch: "full"}
];
