import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-pending-donations',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    CardModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './pending-donations.html',
  styleUrl: './pending-donations.scss'
})
export class PendingDonations implements OnInit {

  donations: any[] = [];

  constructor(
    private donationService: FoodDonationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadDonations();
  }

  loadDonations() {

    this.donationService
      .getVolunteerPendingDonations()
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

  pickup(id:number){

    this.donationService
      .volunteerPickupDonation(id)
      .subscribe({

        next:()=>{

          this.messageService.add({

            severity:'success',

            summary:'Success',

            detail:'Food Picked Up'

          });

          this.loadDonations();

        }

      });

  }

  deliver(id:number){

    this.donationService
      .deliverDonation(id)
      .subscribe({

        next:()=>{

          this.messageService.add({

            severity:'success',

            summary:'Success',

            detail:'Food Distributed'

          });

          this.loadDonations();

        }

      });

  }

 severity(status: string) {

  switch (status) {

    case 'VOLUNTEER_PENDING':
      return 'warn';

    case 'VOLUNTEER_PICKED_UP':
      return 'info';

    case 'VOLUNTEER_COMPLETED':
      return 'success';

    default:
      return 'secondary';

  }

}

}