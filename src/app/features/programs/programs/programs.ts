import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { programs, students } from '../../../data/mock-data';

@Component({
  selector: 'app-programs',
  imports: [MatCardModule, MatIconModule, MatChipsModule],
  templateUrl: './programs.html',
  styleUrl: './programs.scss',
})
export class Programs {
  readonly programs = programs.map((p) => ({
    ...p,
    studentCount: students.filter((s) => s.programId === p.id).length,
  }));
}
