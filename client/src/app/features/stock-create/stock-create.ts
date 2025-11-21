import { Component } from '@angular/core';
import { inject, OnInit } from '@angular/core';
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
import { Product } from '../../shared/models/product';

@Component({
  selector: 'app-stock-create',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatIcon,
    MatFormField,
    MatInput,
    MatLabel,
    MatError,
    MatSelect,
    MatOption
  ],
  templateUrl: './stock-create.html',
  styleUrl: './stock-create.scss',
})
export class StockCreate {
  protected stockService = inject(StockService);
  private snackbar = inject(SnackbarService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  protected createForm: FormGroup;

  constructor() {
    this.stockService.getTypes();
    this.stockService.getBrands();
    this.createForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      pictureUrl: [''],
      type: ['', Validators.required],
      brand: ['', Validators.required],
      quantityInStock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onCreate() {
    if (this.createForm.valid) {
      this.stockService.createProduct(this.createForm.value).subscribe({
        next: (product: Product) => {
          this.router.navigateByUrl('/product/' + product.id);
          this.snackbar.success('Product created successfully');
        },
        error: (error) => {
          this.snackbar.error('Error creating product: ' + error.message);
        }
      });
    }
  }

  onCancel() {
    this.router.navigateByUrl('/');
  }

}
