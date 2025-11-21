import { Component, inject, OnInit } from '@angular/core';
import { StockService } from '../../core/services/stock-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/core';
import { SnackbarService } from '../../core/services/snackbar-service';
import { MatDivider } from "@angular/material/divider";
import { Product } from '../../shared/models/product';

@Component({
  selector: 'app-stock-item-details',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatIcon,
    MatFormField,
    MatInput,
    MatLabel,
    MatError,
    MatSelect,
    MatOption,
    MatDivider
  ],
  templateUrl: './stock-item-details.html',
  styleUrl: './stock-item-details.scss',
})
export class StockItemDetails implements OnInit {
  stockService = inject(StockService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private snackbar = inject(SnackbarService);

  productForm: FormGroup;
  productId: number | null = null;
  product?: Product;

  constructor() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      type: ['', Validators.required],
      brand: ['', Validators.required],
      quantityInStock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.stockService.getBrands();
    this.stockService.getTypes();
    this.loadProduct();
  }

  loadProduct() {
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if (id) {
      this.productId = +id;
      this.stockService.getProduct(this.productId).subscribe({
        next: product => {
          this.product = product;
          this.productForm.patchValue({
            name: product.name,
            description: product.description,
            price: product.price,
            type: product.type,
            brand: product.brand,
            quantityInStock: product.quantityInStock
          });
        },
        error: error => {
          this.snackbar.error('Error loading product: ' + error.message);
        }
      });
    }
  }

  onSave() {
    if (this.productForm.valid && this.productId) {
      const updatedProduct = {
        id: this.productId,
        pictureUrl: this.product ? this.product.pictureUrl : '',
        ...this.productForm.value
      };

      this.stockService.updateProduct(this.productId, updatedProduct).subscribe({
        next: () => {
          this.router.navigateByUrl('/');
          this.snackbar.success('Product updated successfully');
        },
        error: (error) => {
          this.snackbar.error('Error updating product: ' + error.message);
        }
      });
    }
  }

  onCancel() {
    this.router.navigateByUrl('/');
  }

  onDelete() {
    if (this.productId) {
      this.stockService.deleteProduct(this.productId).subscribe({
        next: () => {
          this.router.navigateByUrl('/');
          this.snackbar.success('Product deleted successfully');
        },
        error: (error) => {
          this.snackbar.error('Error deleting product ' + error.message);
        }
      });
    }
  }

  onImageError() {
    if(this.product) {
      this.product.pictureUrl = 'images/products/fallbackimage.jpg';
    }
  }
}
