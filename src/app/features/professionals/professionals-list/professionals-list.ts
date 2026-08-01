import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { professionals, getProgramLabel, type Professional } from '../../../data/mock-data';

@Component({
  selector: 'app-professionals-list',
  imports: [
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
  ],
  templateUrl: './professionals-list.html',
  styleUrl: './professionals-list.scss',
})
export class ProfessionalsList implements AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  readonly displayedColumns = ['name', 'role', 'specialty', 'program', 'status'];
  readonly dataSource = new MatTableDataSource<Professional>(professionals);
  readonly getProgramLabel = getProgramLabel;
  readonly total = professionals.length;

  constructor(private readonly router: Router) {}

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.dataSource.filterPredicate = (data, filter) =>
      `${data.firstName} ${data.lastName} ${data.role} ${data.specialty}`.toLowerCase().includes(filter);
  }

  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  openProfessional(id: string): void {
    this.router.navigate(['/professionals', id]);
  }
}
