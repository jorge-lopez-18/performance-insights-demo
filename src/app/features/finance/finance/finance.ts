import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { financeRecords, type FinanceRecord } from '../../../data/mock-data';

@Component({
  selector: 'app-finance',
  imports: [
    DecimalPipe,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  templateUrl: './finance.html',
  styleUrl: './finance.scss',
})
export class Finance implements AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  readonly displayedColumns = ['studentName', 'type', 'amount', 'date', 'status'];
  readonly dataSource = new MatTableDataSource<FinanceRecord>(financeRecords);

  readonly totalScholarships = financeRecords
    .filter((f) => f.type === 'Scholarship')
    .reduce((sum, f) => sum + f.amount, 0);

  readonly totalServiceCosts = financeRecords
    .filter((f) => f.type === 'Service Cost')
    .reduce((sum, f) => sum + f.amount, 0);

  readonly pendingCount = financeRecords.filter((f) => f.status === 'pending').length;
  readonly overdueCount = financeRecords.filter((f) => f.status === 'overdue').length;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }
}
