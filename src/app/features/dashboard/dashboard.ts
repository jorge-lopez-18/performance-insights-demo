import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { BaseChartDirective } from 'ng2-charts';
import type { ChartConfiguration, ChartData } from 'chart.js';
import { programs, students, professionals, services, financeRecords } from '../../data/mock-data';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, MatCardModule, MatIconModule, MatChipsModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly kpis = [
    {
      label: 'Active students',
      value: students.filter((s) => s.status === 'active').length,
      icon: 'school',
      route: '/students',
    },
    {
      label: 'Professionals on staff',
      value: professionals.filter((p) => p.status === 'active').length,
      icon: 'badge',
      route: '/professionals',
    },
    {
      label: 'Services this term',
      value: services.length,
      icon: 'event_available',
      route: '/services',
    },
    {
      label: 'Active programs',
      value: programs.filter((p) => p.status === 'active').length,
      icon: 'category',
      route: '/programs',
    },
  ];

  readonly recentServices = services.slice(0, 6);

  readonly barChartData: ChartData<'bar'> = {
    labels: programs.map((p) => p.name),
    datasets: [
      {
        label: 'Students enrolled',
        data: programs.map((p) => p.enrolled),
        backgroundColor: '#22c55e',
        borderRadius: 6,
      },
    ],
  };

  readonly barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#5c6b64' }, grid: { color: '#e1e8e4' } },
      y: { ticks: { color: '#5c6b64' }, grid: { color: '#e1e8e4' } },
    },
  };

  private readonly serviceStatusCounts = {
    completed: services.filter((s) => s.status === 'completed').length,
    scheduled: services.filter((s) => s.status === 'scheduled').length,
    cancelled: services.filter((s) => s.status === 'cancelled').length,
  };

  readonly doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Completed', 'Scheduled', 'Cancelled'],
    datasets: [
      {
        data: [
          this.serviceStatusCounts.completed,
          this.serviceStatusCounts.scheduled,
          this.serviceStatusCounts.cancelled,
        ],
        backgroundColor: ['#16a34a', '#86efac', '#c7d1cc'],
        borderWidth: 0,
      },
    ],
  };

  readonly doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#5c6b64' } },
    },
  };

  readonly pendingFinance = financeRecords.filter((f) => f.status !== 'paid').length;
}
