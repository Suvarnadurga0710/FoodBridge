import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-reserved-donations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CardModule,
    ButtonModule,
    ToastModule,
    TagModule,
    InputTextModule
  ],
  providers: [MessageService],
  templateUrl: './reservations.html',
  styleUrl: './reservations.scss'
})
export class ReservedDonations implements OnInit {

  ngoId = Number(localStorage.getItem('userId'));

  donations: any[] = [];

  searchText = '';

  constructor(
    private donationService: FoodDonationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {

    this.donationService.getReservationsByNgo().subscribe({

      next: (data: any[]) => {
        this.donations = data;
      },

      error: () => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to load reservations'
        });

      }

    });

  }

  filteredDonations(): any[] {

    return this.donations.filter(d =>
      d.eventName?.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

  pickup(id: number): void {

    this.donationService.ngoPickup(id).subscribe({

      next: () => {

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Food Picked Successfully'
        });

        this.loadReservations();

      },

      error: (err) => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err.error?.message || 'Unable to Pickup Donation'
        });

      }

    });

  }

  completeDonation(id: number): void {

    this.donationService.deliverDonation(id).subscribe({

      next: () => {

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Donation Completed Successfully'
        });

        this.loadReservations();

      },

      error: (err) => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err.error?.message || 'Unable to Complete Donation'
        });

      }

    });

  }

  severity(status: string): any {

    switch (status) {

      case 'RESERVED':
        return 'info';

      case 'NGO_PICKED_UP':
        return 'warn';

      case 'NGO_COMPLETED':
        return 'success';

      case 'VOLUNTEER_PENDING':
        return 'danger';

      case 'VOLUNTEER_COMPLETED':
        return 'success';

      case 'AQUA_PENDING':
        return 'info';

      case 'AQUA_PICKED_UP':
        return 'success';

      case 'COMPOST_PENDING':
        return 'warn';

      case 'COMPOST_PICKED_UP':
        return 'secondary';

      default:
        return 'secondary';

    }

  }

  getStatusLabel(status: string): string {

    switch (status) {

      case 'RESERVED':
        return 'Reserved';

      case 'NGO_PICKED_UP':
        return 'Food Picked Up';

      case 'NGO_COMPLETED':
        return 'Completed';

      case 'VOLUNTEER_PENDING':
        return 'Volunteer Pending';

      case 'VOLUNTEER_COMPLETED':
        return 'Volunteer Delivered';

      case 'AQUA_PENDING':
        return 'Waiting for Aqua Feed';

      case 'AQUA_PICKED_UP':
        return 'Sent to Aqua Feed';

      case 'COMPOST_PENDING':
        return 'Waiting for Compost';

      case 'COMPOST_PICKED_UP':
        return 'Sent to Compost';

      default:
        return status.replace(/_/g, ' ');

    }

  }

}