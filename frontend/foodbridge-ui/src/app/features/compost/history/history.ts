import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';
import { FoodDonationResponse } from '../../../core/models/food-donation-response';

@Component({
  selector: 'app-compost-history',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './history.html',
  styleUrl: './history.scss'
})
export class CompostHistory implements OnInit {

  private donationService = inject(FoodDonationService);

  private messageService = inject(MessageService);

  donations: FoodDonationResponse[] = [];

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {

    this.donationService
      .getCompostHistory()
      .subscribe({

        next: (data) => {

          this.donations = data;

        },

        error: (err) => {

          console.error(err);

          this.messageService.add({

            severity:'error',

            summary:'Error',

            detail:'Unable to load compost history.',

            life:3000

          });

        }

      });

  }

}