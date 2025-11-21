import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductParams } from '../../shared/models/productParams';
import { Pagination } from '../../shared/models/pagination';
import { Product } from '../../shared/models/product';

@Injectable({
  providedIn: 'root',
})
export class StockService {
  baseUrl = 'https://localhost:5200/api/';
  private http = inject(HttpClient);
  types: string[] = [];
  brands: string[] = [];

  getBrands() {
    if (this.brands.length > 0) return;

    return this.http.get<string[]>(this.baseUrl + 'products/brands').subscribe({
      next: brands => {
        this.brands = brands;
      },
      error: error => {
        console.log(error);
      }
    })
  }

  getTypes() {
    if (this.types.length > 0) return;

    return this.http.get<string[]>(this.baseUrl + 'products/types').subscribe({
      next: types => {
        this.types = types;
      },
      error: error => {
        console.log(error);
      }
    })
  }

  getProducts(productParams: ProductParams) {
    let params = new HttpParams();

    if (productParams.brands.length > 0) {
      params = params.append('brand', productParams.brands.toString());
    }

    if (productParams.types.length > 0) {
      params = params.append('type', productParams.types.toString());
    }

    if (productParams.search) {
      params = params.append('search', productParams.search);
    }

    params = params.append('sort', productParams.sort);
    params = params.append('pageIndex', productParams.pageNumber);
    params = params.append('pageSize', productParams.pageSize);
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products', { params });
  }

  getProduct(id: number) {
    return this.http.get<Product>(this.baseUrl + 'products/' + id);
  }

  updateProduct(id: number, product: Product) {
    return this.http.put(this.baseUrl + 'products/' + id, product);
  }

  createProduct(product: Omit<Product, 'id'>) {
    return this.http.post<Product>(this.baseUrl + 'products', product);
  }

  deleteProduct(id: number) {
    return this.http.delete(this.baseUrl + 'products/' + id);
  }
}
