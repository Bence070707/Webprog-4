import { Component, inject, OnInit, signal } from '@angular/core';
import { Pagination } from '../../shared/models/pagination';
import { Product } from '../../shared/models/product';
import { StockService } from '../../core/services/stock-service';
import { MatDialog } from '@angular/material/dialog';
import { ProductParams } from '../../shared/models/productParams';
import { FiltersDialog } from '../filters-dialog/filters-dialog';
import { MatSelectionListChange, MatListOption, MatSelectionList } from '@angular/material/list';
import { MatAnchor, MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { MatMenu, MatMenuTrigger } from "@angular/material/menu";
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { StockItem } from '../stock-item/stock-item';

@Component({
  selector: 'app-stock',
  imports: [
     StockItem,
    MatAnchor,
    MatIcon,
    MatMenu,
    MatSelectionList,
    MatListOption,
    MatMenuTrigger,
    MatPaginator,
    FormsModule,
    MatIconButton
  ],
  templateUrl: './stock.html',
  styleUrl: './stock.scss',
})
export class Stock implements OnInit{
  protected products = signal<Pagination<Product>>({pageIndex: 1, pageSize: 6, count: 0, data: []});
  private stockService = inject(StockService);
  private dialogService = inject(MatDialog);
  sortOptions = [
    { name: "Alphabetical", value: "name" },
    { name: "Price: Low to High", value: "priceAsc" },
    { name: "Price: High to Low", value: "priceDesc" }
  ]
  productParams = new ProductParams();
  pageSizeOptions = [5, 10, 20];

  ngOnInit(): void {
    this.initializeStock();
  }
  initializeStock() {
    this.stockService.getBrands();
    this.stockService.getTypes();
    this.getProducts();
  }
  getProducts() {
    this.stockService.getProducts(this.productParams).subscribe({
      next: products => {
        console.log(products);

        this.products.set(products);
      },
      error: error => {
        console.log(error);
      }
    })
  }

  onSearchChange(){
    this.productParams.pageNumber = 1;
    this.getProducts();
  }

  openFiltersDialog(){
    const dialogRef = this.dialogService.open(FiltersDialog, {
      minWidth: '500px',
      data: { brands: this.productParams.brands, types: this.productParams.types }
    });

    dialogRef.afterClosed().subscribe({
      next: result =>{
        if(result){
          this.productParams.brands = result.brands;
          this.productParams.types = result.types;
          this.productParams.pageNumber = 1;
          this.getProducts();
        }
      }
    })
  }

    onSortChange(event: MatSelectionListChange) {
    const selectedOption = event.options[0];
    if (selectedOption) {
      this.productParams.sort = selectedOption.value;
      this.productParams.pageNumber = 1;
      this.getProducts();
    }
  }

  handlePageEvent($event: PageEvent) {
    this.productParams.pageNumber = $event.pageIndex + 1;
    this.productParams.pageSize = $event.pageSize;
    this.getProducts();
  }
}
