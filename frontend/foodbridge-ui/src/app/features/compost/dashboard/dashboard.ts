import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';
import { FoodDonationResponse } from '../../../core/models/food-donation-response';

@Component({
  selector: 'app-compost-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CardModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class CompostDashboard implements OnInit {

  private donationService = inject(FoodDonationService);

  private messageService = inject(MessageService);

  donations: FoodDonationResponse[] = [];

  ngOnInit(): void {
    this.loadDonations();
  }

  loadDonations(): void {

    this.donationService
      .getCompostDonations()
      .subscribe({

        next: (data) => {

          this.donations = data;

        },

        error: (err) => {

          console.error(err);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to load compost donations.',
            life: 3000
          });

        }

      });

  }

  compostPickup(id: number): void {

    this.donationService
      .compostPickup(id)
      .subscribe({

        next: () => {

          this.messageService.add({

            severity: 'success',

            summary: 'Pickup Accepted',

            detail: 'Food has been accepted for compost processing.',

            life: 3000

          });

          this.loadDonations();

        },

        error: (err) => {

          console.error(err);

          this.messageService.add({

            severity: 'error',

            summary: 'Pickup Failed',

            detail: 'Unable to accept compost pickup.',

            life: 3000

          });

        }

      });

  }

}