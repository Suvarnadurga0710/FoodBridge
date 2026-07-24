import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

import { FoodDonationService } from '../../../core/services/food-donation';
import { FoodDonationResponse } from '../../../core/models/food-donation-response';

@Component({
  selector: 'app-aqua-history',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    TagModule
  ],
  templateUrl: './history.html',
  styleUrl: './history.scss'
})
export class AquaHistory implements OnInit {

  private donationService = inject(FoodDonationService);

  donations: FoodDonationResponse[] = [];

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {

    this.donationService
      .getAquaHistory()
      .subscribe({

        next: (data: FoodDonationResponse[]) => {

          this.donations = data;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  severity(status: string): string {

    switch (status) {

      case 'AQUA_PICKED_UP':
        return 'success';

      default:
        return 'secondary';

    }

  }

}