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

  { label: 'NGO_PICKED_UP', value: 'NGO_PICKED_UP' },

  { label: 'NGO_COMPLETED', value: 'NGO_COMPLETED' },

  { label: 'VOLUNTEER_PENDING', value: 'VOLUNTEER_PENDING' },

  { label: 'VOLUNTEER_PICKED_UP', value: 'VOLUNTEER_PICKED_UP' },

  { label: 'VOLUNTEER_COMPLETED', value: 'VOLUNTEER_COMPLETED' },

  { label: 'AQUA_PENDING', value: 'AQUA_PENDING' },

  { label: 'AQUA_PICKED_UP', value: 'AQUA_PICKED_UP' },

  { label: 'COMPOST_PENDING', value: 'COMPOST_PENDING' },

  { label: 'COMPOST_PICKED_UP', value: 'COMPOST_PICKED_UP' }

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

    case 'NGO_COMPLETED':
  return 'success';

case 'VOLUNTEER_COMPLETED':
  return 'success';

case 'AQUA_PENDING':
  return 'warn';

case 'AQUA_PICKED_UP':
  return 'success';

case 'COMPOST_PENDING':
  return 'warn';

case 'COMPOST_PICKED_UP':
  return 'danger';

    default:
      return 'secondary';
  }

}
 isReached(current: string, step: string): boolean {

  if (step === 'AVAILABLE') {
    return true;
  }

  if (step === 'RESERVED') {
    return [
      'RESERVED',
      'NGO_PICKED_UP',
      'NGO_COMPLETED'
    ].includes(current);
  }

  if (step === 'PICKED') {
    return [
      'NGO_PICKED_UP',
      'NGO_COMPLETED',
      'VOLUNTEER_PICKED_UP',
      'VOLUNTEER_COMPLETED',
      'AQUA_PICKED_UP',
      'COMPOST_PICKED_UP'
    ].includes(current);
  }

  if (step === 'COMPLETED') {
    return [
      'NGO_COMPLETED',
      'VOLUNTEER_COMPLETED',
      'AQUA_PICKED_UP',
      'COMPOST_PICKED_UP'
    ].includes(current);
  }

  return false;
}
}