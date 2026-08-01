import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { services, type ServiceSession } from '../../../data/mock-data';

@Component({
  selector: 'app-services-list',
  imports: [
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './services-list.html',
  styleUrl: './services-list.scss',
})
export class ServicesList implements AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  readonly displayedColumns = ['title', 'type', 'studentName', 'professionalName', 'date', 'status'];
  readonly dataSource = new MatTableDataSource<ServiceSession>(services);
  readonly total = services.length;

  readonly typeCounts = ['Tutoring', 'Counseling', 'Workshop', 'Mentoring'].map((type) => ({
    type,
    count: services.filter((s) => s.type === type).length,
  }));

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.dataSource.filterPredicate = (data, filter) =>
      `${data.title} ${data.studentName} ${data.professionalName} ${data.type}`
        .toLowerCase()
        .includes(filter);
  }

  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();
  }
}
