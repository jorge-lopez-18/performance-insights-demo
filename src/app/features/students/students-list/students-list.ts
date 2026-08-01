import { AfterViewInit, Component, ViewChild, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { students, getProgramLabel, type Student } from '../../../data/mock-data';

@Component({
  selector: 'app-students-list',
  imports: [
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
  ],
  templateUrl: './students-list.html',
  styleUrl: './students-list.scss',
})
export class StudentsList implements AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  readonly displayedColumns = ['name', 'program', 'gradeLevel', 'advisor', 'gpa', 'status'];
  readonly dataSource = new MatTableDataSource<Student>(students);
  readonly getProgramLabel = getProgramLabel;
  readonly total = students.length;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.dataSource.filterPredicate = (data, filter) =>
      `${data.firstName} ${data.lastName} ${data.advisor} ${getProgramLabel(data.programId)}`
        .toLowerCase()
        .includes(filter);
  }

  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  constructor(private readonly router: Router) {}

  openStudent(id: string): void {
    this.router.navigate(['/students', id]);
  }
}
