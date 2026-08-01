import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { getProgramLabel, getProfessionalById, services, type Professional } from '../../../data/mock-data';

@Component({
  selector: 'app-professional-detail',
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './professional-detail.html',
  styleUrl: './professional-detail.scss',
})
export class ProfessionalDetail {
  private readonly route = inject(ActivatedRoute);
  readonly getProgramLabel = getProgramLabel;

  readonly professional: Professional | undefined = getProfessionalById(
    this.route.snapshot.paramMap.get('id') ?? '',
  );

  readonly assignedServices = this.professional
    ? services.filter(
        (s) => s.professionalName === `${this.professional!.firstName} ${this.professional!.lastName}`,
      )
    : [];
}
