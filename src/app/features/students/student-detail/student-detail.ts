import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { getProgramLabel, getStudentById, services, type Student } from '../../../data/mock-data';

@Component({
  selector: 'app-student-detail',
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './student-detail.html',
  styleUrl: './student-detail.scss',
})
export class StudentDetail {
  private readonly route = inject(ActivatedRoute);
  readonly getProgramLabel = getProgramLabel;

  readonly student: Student | undefined = getStudentById(this.route.snapshot.paramMap.get('id') ?? '');

  readonly studentServices = this.student
    ? services.filter((s) => s.studentName === `${this.student!.firstName} ${this.student!.lastName}`)
    : [];
}
