import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-my-donations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    TableModule,
    CardModule,
    TagModule,
    ButtonModule,
    ToastModule,
    InputTextModule,
    SelectModule
  ],
  providers: [MessageService],
  templateUrl: './my-donations.html',
  styleUrl: './my-donations.scss'
})
export class MyDonations implements OnInit {

  donations: any[] = [];

  searchText = '';

  selectedStatus = '';

  statusList = [

    { label: 'All', value: '' },

    { label: 'AVAILABLE', value: 'AVAILABLE' },

    { label: 'RESERVED', value: 'RESERVED' },

    { label: 'VOLUNTEER_PENDING', value: 'VOLUNTEER_PENDING' },

    { label: 'NGO_PICKED_UP', value: 'NGO_PICKED_UP' },

    { label: 'VOLUNTEER_PICKED_UP', value: 'VOLUNTEER_PICKED_UP' },

    { label: 'DELIVERED', value: 'DELIVERED' },

    { label: 'ANIMAL_FEED', value: 'ANIMAL_FEED' },

    { label: 'COMPOST', value: 'COMPOST' }

  ];

  constructor(

    private donationService: FoodDonationService,

    private messageService: MessageService

  ) {}

  ngOnInit(): void {

    this.loadDonations();

  }

  loadDonations() {

    const donorId = Number(localStorage.getItem('userId'));

    this.donationService

      .getDonationsByDonor(donorId)

      .subscribe({

        next: (data) => {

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

  filteredDonations() {

    return this.donations.filter(d => {

      const eventMatch = d.eventName

        ?.toLowerCase()

        .includes(this.searchText.toLowerCase());

      const statusMatch =

        !this.selectedStatus ||

        d.status === this.selectedStatus;

      return eventMatch && statusMatch;

    });

  }

 getSeverity(status: string) {

  switch (status) {

    case 'AVAILABLE':
      return 'success';

    case 'RESERVED':
      return 'info';

    case 'VOLUNTEER_PENDING':
      return 'warn';

    case 'NGO_PICKED_UP':
      return 'contrast';

    case 'VOLUNTEER_PICKED_UP':
      return 'info';

    case 'DELIVERED':
      return 'success';

    case 'ANIMAL_FEED':
      return 'success';

    case 'COMPOST':
      return 'danger';

    default:
      return 'secondary';
  }

}
  isReached(current: string, step: string): boolean {

    const order = [

      'AVAILABLE',

      'RESERVED',

      'NGO_PICKED_UP',

      'VOLUNTEER_PICKED_UP',

      'DELIVERED',

      'ANIMAL_FEED',

      'COMPOST'

    ];

    if (step === 'PICKED') {

      return current === 'NGO_PICKED_UP' ||

             current === 'VOLUNTEER_PICKED_UP' ||

             current === 'DELIVERED' ||

             current === 'ANIMAL_FEED' ||

             current === 'COMPOST';

    }

    if (step === 'COMPLETED') {

      return current === 'ANIMAL_FEED' ||

             current === 'COMPOST';

    }

    return order.indexOf(current) >= order.indexOf(step);

  }

}