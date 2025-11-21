import { Component, Input } from '@angular/core';
import { Product } from '../../shared/models/product';
import { MatCard, MatCardContent, MatCardActions } from '@angular/material/card';
import { CurrencyPipe } from '@angular/common';
import { MatAnchor } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-stock-item',
  imports: [
    MatCard,
    MatCardContent,
    CurrencyPipe,
    MatCardActions,
    MatAnchor,
    MatIcon,
    RouterLink
  ],
  templateUrl: './stock-item.html',
  styleUrl: './stock-item.scss',
})
export class StockItem {
  @Input() product?: Product;
  onImageError() {
    if(this.product) {
      this.product.pictureUrl = 'images/products/fallbackimage.jpg';
    }
  }
}
