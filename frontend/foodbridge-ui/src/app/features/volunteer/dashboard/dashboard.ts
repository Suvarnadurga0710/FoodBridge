import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

import { FoodDonationService } from '../../../core/services/food-donation';

@Component({
  selector: 'app-volunteer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    AvatarModule,
    TableModule,
    TagModule,
    DialogModule,
    InputTextModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class VolunteerDashboard implements OnInit {

 volunteerName = localStorage.getItem('fullName') || 'Volunteer';

volunteerEmail = localStorage.getItem('email') || '';

volunteerRole = localStorage.getItem('role') || 'VOLUNTEER';

volunteerPhone = localStorage.getItem('phone') || '';

volunteerAddress = localStorage.getItem('address') || '';

volunteerCity = localStorage.getItem('city') || '';

volunteerPincode = localStorage.getItem('pincode') || '';

profileVisible = false;

editVisible = false;

editUser = {
  fullName: this.volunteerName,
  email: this.volunteerEmail,
  phone: this.volunteerPhone,
  address: this.volunteerAddress,
  city: this.volunteerCity,
  pincode: this.volunteerPincode
};
 
stats = {
  pending: 0,
  pickedUp: 0,
  delivered: 0
};

historyData: any[] = [];

  constructor(

    private donationService: FoodDonationService,

    private router: Router

  ) {}

  ngOnInit(): void {

    this.loadDashboard();

  }

  loadDashboard(): void {

    this.donationService
      .getVolunteerPendingDonations()
      .subscribe({

        next: (data: any[]) => {

          this.stats.pending =
            data.filter(d => d.status === 'VOLUNTEER_PENDING').length;

          this.stats.pickedUp =
            data.filter(d => d.status === 'VOLUNTEER_PICKED_UP').length;

        },

        error: err => console.error(err)

      });

    this.donationService
      .getVolunteerHistory()
      .subscribe({

        next: (data: any[]) => {

          this.stats.delivered = data.length;

          this.historyData = data;

        },

        error: err => console.error(err)

      });

  }

  pendingDonations(): void {

    this.router.navigate(['/volunteer/pending']);

  }

  history(): void {

    this.router.navigate(['/volunteer/history']);

  }

  openProfile(): void {
  this.profileVisible = true;
}

editProfile(): void {
  this.profileVisible = false;
  this.editVisible = true;
}

saveProfile(): void {

  this.volunteerName = this.editUser.fullName;
  this.volunteerEmail = this.editUser.email;
  this.volunteerPhone = this.editUser.phone;
  this.volunteerAddress = this.editUser.address;
  this.volunteerCity = this.editUser.city;
  this.volunteerPincode = this.editUser.pincode;

  localStorage.setItem('fullName', this.volunteerName);
  localStorage.setItem('email', this.volunteerEmail);
  localStorage.setItem('phone', this.volunteerPhone);
  localStorage.setItem('address', this.volunteerAddress);
  localStorage.setItem('city', this.volunteerCity);
  localStorage.setItem('pincode', this.volunteerPincode);

  this.editVisible = false;
}
logout(): void {

  localStorage.clear();

  this.router.navigate(['/login']);

}
}