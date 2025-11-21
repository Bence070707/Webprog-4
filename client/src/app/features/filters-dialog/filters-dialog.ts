import { Component, inject } from '@angular/core';
import { StockService } from '../../core/services/stock-service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatAnchor } from "@angular/material/button";
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-filters-dialog',
  imports: [
    MatDivider,
    MatSelectionList,
    MatListOption,
    MatAnchor,
    FormsModule
  ],
  templateUrl: './filters-dialog.html',
  styleUrl: './filters-dialog.scss',
})
export class FiltersDialog {
  protected stockService = inject(StockService);
  private dialogRef = inject(MatDialogRef<FiltersDialog>);
  data = inject(MAT_DIALOG_DATA);

  protected selectedBrands: string[] = this.data.brands;
  protected selectedTypes: string[] = this.data.types;
  
  applyFilters(){
    this.dialogRef.close({brands: this.selectedBrands, types: this.selectedTypes});
  }
}
