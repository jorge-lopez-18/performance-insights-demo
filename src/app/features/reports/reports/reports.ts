import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

interface ReportDefinition {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-reports',
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})
export class Reports {
  private readonly snackBar = inject(MatSnackBar);

  readonly reports: ReportDefinition[] = [
    { title: 'Annual Performance Report', description: 'Program-wide outcomes summary for the academic year.', icon: 'summarize' },
    { title: 'Custom Report Builder', description: 'Combine student, service and finance data into a custom export.', icon: 'tune' },
    { title: 'Service Summary', description: 'Breakdown of tutoring, counseling and mentoring activity by month.', icon: 'event_note' },
    { title: 'Flat File Export', description: 'Export raw records as a flat file for external systems.', icon: 'file_download' },
    { title: 'User Activity', description: 'Login and usage activity across back-office accounts.', icon: 'history' },
    { title: 'Standard Report Pack', description: 'A bundle of the most commonly requested reports.', icon: 'library_books' },
  ];

  runReport(): void {
    this.snackBar.open('Demo only \u2014 report generation is not implemented.', 'Dismiss', {
      duration: 3000,
    });
  }
}
