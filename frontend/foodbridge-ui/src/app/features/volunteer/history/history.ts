import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-volunteer-history',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CardModule,
    TagModule,
    ToastModule,
    InputTextModule
  ],
  templateUrl: './history.html',
  styleUrl: './history.scss'
})
export class VolunteerHistory implements OnInit {

  donations: any[] = [];

  searchText = '';

  constructor(
    private donationService: FoodDonationService
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {

    this.donationService.getVolunteerHistory()
      .subscribe({

        next: (data: any[]) => {

          this.donations = data.filter(
            d => d.status === 'VOLUNTEER_COMPLETED'
          );

        },

        error: err => console.error(err)

      });

  }

  filteredDonations() {

    return this.donations.filter(d =>
      d.eventName
        ?.toLowerCase()
        .includes(this.searchText.toLowerCase())
    );

  }

  severity(status: string) {

    switch (status) {

      case 'VOLUNTEER_COMPLETED':
        return 'success';

      default:
        return 'secondary';

    }

  }

}