import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MessageService } from 'primeng/api';

import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { TextareaModule } from 'primeng/textarea';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-donate-food',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    InputNumberModule,
    ButtonModule,
    DatePickerModule,
    SelectModule,
    TextareaModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './donate-food.html',
  styleUrl: './donate-food.scss'
})
export class DonateFood {

  expiryDate!: Date;

  loading = false;

  units = [
    { label: 'Kg', value: 'Kg' },
    { label: 'Litres', value: 'Litres' },
    { label: 'Packets', value: 'Packets' },
    { label: 'Boxes', value: 'Boxes' },
    { label: 'Nos', value: 'Nos' }
  ];

  donation: any = {
    donorId: Number(localStorage.getItem('userId')),
    eventName: '',
    foodItems: [
      {
        foodName: '',
        quantity: 1,
        unit: 'Kg'
      }
    ],
    estimatedServings: 0,
    weight: 0,
    address: '',
    contactNumber: '',
    imageUrl: '',
    expiryTime: ''
  };

  constructor(
    private donationService: FoodDonationService,
    private messageService: MessageService,
    private router: Router
  ) {}

  addFoodItem() {

    this.donation.foodItems.push({

      foodName: '',

      quantity: 1,

      unit: 'Kg'

    });

  }

  removeFoodItem(index: number) {

    if (this.donation.foodItems.length > 1) {

      this.donation.foodItems.splice(index, 1);

    }

  }

  donateFood() {

    if (!this.expiryDate) {

      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please select expiry date.'
      });

      return;
    }

    const year = this.expiryDate.getFullYear();
const month = String(this.expiryDate.getMonth() + 1).padStart(2, '0');
const day = String(this.expiryDate.getDate()).padStart(2, '0');
const hours = String(this.expiryDate.getHours()).padStart(2, '0');
const minutes = String(this.expiryDate.getMinutes()).padStart(2, '0');

this.donation.expiryTime =
  `${year}-${month}-${day}T${hours}:${minutes}:00`;
    this.loading = true;

    this.donationService
      .donateFood(this.donation)
      .subscribe({

        next: (response) => {

          this.loading = false;

          this.messageService.add({

            severity: 'success',

            summary: 'Donation Successful',

            detail: 'Donation Created Successfully'

          });

          setTimeout(() => {

            this.router.navigate(['/donor/my-donations']);

          }, 1500);

        },

        error: (err) => {

          this.loading = false;

          this.messageService.add({

            severity: 'error',

            summary: 'Error',

            detail: err.error?.message || 'Donation Failed'

          });

        }

      });

  }

  reset() {

    this.expiryDate = new Date();

    this.donation = {

      donorId: Number(localStorage.getItem('userId')),

      eventName: '',

      foodItems: [
        {
          foodName: '',
          quantity: 1,
          unit: 'Kg'
        }
      ],

      estimatedServings: 0,

      weight: 0,

      address: '',

      contactNumber: '',

      imageUrl: '',

      expiryTime: ''

    };

  }

}