import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-available-donations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    TableModule,
    ButtonModule,
    ToastModule,
    InputTextModule,
    TagModule
  ],
  providers: [MessageService],
  templateUrl: './available-donations.html',
  styleUrl: './available-donations.scss'
})
export class AvailableDonations implements OnInit {

  donations: any[] = [];
  searchText = '';


  constructor(
    private donationService: FoodDonationService,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDonations();
  }

  loadDonations(): void {

    this.donationService
      .getAvailableDonations()
      .subscribe({

        next: (data: any[]) => {

          this.donations = data;

        },

        error: () => {

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to load donations'
          });

        }

      });

  }

  filteredDonations(): any[] {

    return this.donations.filter(d =>
      d.eventName?.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

  reserve(id: number): void {

  this.donationService
    .reserveDonation(id)
    .subscribe({

      next: () => {

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Donation Reserved Successfully'
        });

        // Refresh Available Donations
        this.loadDonations();

      },

      error: (err) => {

        this.messageService.add({
          severity: 'error',
          summary: 'Reservation Failed',
          detail: err.error?.message || 'Unable to Reserve Donation'
        });

      }

    });

}

  remainingTime(deadline: string | null): string {

    if (!deadline) {
      return 'Available';
    }

    const end = new Date(deadline).getTime();
    const now = new Date().getTime();

    const diff = end - now;

    if (diff <= 0) {
      return 'Expired';
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }

    return `${minutes}m ${seconds}s`;
  }

}