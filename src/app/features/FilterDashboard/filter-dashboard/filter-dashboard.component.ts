import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatCardModule} from '@angular/material/card';
import { ELEMENT_DATA, PeriodicElement } from './dummy-data';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { SelectionModel } from '@angular/cdk/collections';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon'; 
import { MatMenuModule } from '@angular/material/menu';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-filter-dashboard',
  standalone: true,
  imports: [MatTableModule,
    MatCardModule
    ,MatPaginatorModule
    ,MatFormFieldModule,
  MatSelectModule,
  MatSortModule,
  MatCheckboxModule,
  MatButtonModule,
  CommonModule,
  MatIconModule,
  MatMenuModule,
  FormsModule,
  MatInputModule],
  templateUrl: './filter-dashboard.component.html',
  styleUrl: './filter-dashboard.component.css'
})
export class FilterDashboardComponent implements AfterViewInit,OnInit{
  

   displayedColumns: string[] = ['select','position', 'name', 'weight', 'symbol'];
   dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  originalData: any[] = [];
  columns: string[] = [];
  selection =
    new SelectionModel<any>(true, []);

  filters: any = {};

  distinctValues: any = {};

  filterSearch: any = {};

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

 ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void {
    this.loadData();
  }


  loadData(){
    this.originalData = this.dataSource.data;
    this.columns = Object.keys(this.dataSource.data[0]);

    this.initializeFilters();

  }

  initializeFilters(): void {

    this.columns.forEach(column => {

      this.filters[column] = [];

      this.filterSearch[column] = '';

      this.distinctValues[column] =
        [...new Set(
          this.originalData.map(
            row => row[column]
          )
        )];
    });
  }

  //To check whether the Select All option is All selected or Not
  isAllSelected(): boolean {

    const numSelected =
      this.selection.selected.length;

    const numRows =
      this.dataSource.data.length;

    return numSelected === numRows;
  }

 //This function will either select all the checkBox or Deselect all the checkbox
  masterToggle(): void {

    if (this.isAllSelected()) {

      this.selection.clear();

    } else {

      this.dataSource.data.forEach(
        row => this.selection.select(row)
      );
    }
  }

  //This function will provide us the options for selected column
  getFilteredOptions(
      column: string): any[] {

    const search =
      this.filterSearch[column]
      ?.toLowerCase();

    return this.distinctValues[column]
      .filter((value: any) =>
        String(value)
          .toLowerCase()
          .includes(search));
  }

  //When we clicked on checkBox of the option this function will help filter the table 
  onFilterChange(
      column: string,
      value: any,
      checked: boolean): void {

    if (checked) {

      this.filters[column].push(value);

    } else {

      this.filters[column] =
        this.filters[column]
          .filter(
            (x: any) => x !== value
          );
    }

    this.applyFilters();
  }


  //Filter logic to apply in Table for the selected options
  applyFilters(): void {

    let filteredData =
      [...this.originalData];

    Object.keys(this.filters)
      .forEach(column => {

        const values =
          this.filters[column];

        if (values.length > 0) {

          filteredData =
            filteredData.filter(
              row =>
                values.includes(
                  row[column]
                )
            );
        }
      });

    this.dataSource.data =
      filteredData;

    this.selection.clear();
  }

  toggleRow(row: any): void {
    this.selection.toggle(row);
  }

  submitSelectedRows(): void {

    const selectedRows = this.selection.selected;

    console.log('Selected Rows:', selectedRows);

    selectedRows.forEach(row => {
      console.log(
        row
      );
    });
  }
}

