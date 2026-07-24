import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { MenuModule } from 'primeng/menu';
import { AvatarModule } from 'primeng/avatar';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

import { MenuItem } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FoodDonationService } from '../../../core/services/food-donation';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    TableModule,
    TagModule,
    MenuModule,
    AvatarModule,
    DialogModule,
    InputTextModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

 constructor(
  private router: Router,
  private donationService: FoodDonationService,
  private authService: AuthService,
  private messageService: MessageService
) {}

  /* Dashboard */

  name = localStorage.getItem('fullName') || '';

  donations: any[] = [];

  stats = {

    total: 0,

    available: 0,

    reserved: 0,

    pickedUp: 0,

    completed: 0,

    animalFeed: 0,

    compost: 0

  };

  /* Profile */

  profileVisible = false;

  editVisible = false;

  menuItems: MenuItem[] = [];

  fullName = localStorage.getItem('fullName') || '';

  email = localStorage.getItem('email') || '';

  phoneNumber = localStorage.getItem('phoneNumber') || '';

  role = localStorage.getItem('role') || '';

  organizationName = localStorage.getItem('organizationName') || '';

  address = localStorage.getItem('address') || '';

  city = localStorage.getItem('city') || '';

  pincode = localStorage.getItem('pincode') || '';

  editUser = {

    fullName: '',

    phoneNumber: '',

    organizationName: '',

    address: '',

    city: '',

    pincode: ''

  };

  ngOnInit(): void {

    this.loadDashboard();

    this.menuItems = [

      {
        label: 'My Profile',
        icon: 'pi pi-user',
        command: () => this.profileVisible = true
      },

      {
        label: 'Logout',
        icon: 'pi pi-sign-out',
        command: () => this.logout()
      }

    ];

  }

  loadDashboard(): void {

    const donorId = Number(localStorage.getItem('userId'));

    this.donationService.getDonationsByDonor(donorId).subscribe({

      next: (data: any[]) => {

        this.donations = data;

        this.stats.total = data.length;

        this.stats.available =
          data.filter(d => d.status === 'AVAILABLE').length;

        this.stats.reserved =
          data.filter(d => d.status === 'RESERVED').length;

        this.stats.pickedUp =
          data.filter(d =>
            d.status === 'NGO_PICKED_UP' ||
            d.status === 'VOLUNTEER_PICKED_UP'
          ).length;

        this.stats.completed =
          data.filter(d =>
            d.status === 'NGO_COMPLETED' ||
            d.status === 'VOLUNTEER_COMPLETED'
          ).length;

        this.stats.animalFeed =
          data.filter(d => d.status === 'AQUA_PICKED_UP').length;

        this.stats.compost =
          data.filter(d => d.status === 'COMPOST_PICKED_UP').length;

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  donateFood(): void {

    this.router.navigate(['/donor/donate-food']);

  }

  myDonations(): void {

    this.router.navigate(['/donor/my-donations']);

  }
    editProfile(): void {

    this.editUser = {

      fullName: this.fullName,

      phoneNumber: this.phoneNumber,

      organizationName: this.organizationName,

      address: this.address,

      city: this.city,

      pincode: this.pincode

    };

    this.editVisible = true;

  }

  saveProfile(): void {

    const userId = Number(localStorage.getItem('userId'));

    this.authService.updateProfile(userId, this.editUser).subscribe({

      next: (response: any) => {

        this.fullName = response.fullName;
        this.name = response.fullName;

        this.phoneNumber = response.phoneNumber;
        this.organizationName = response.organizationName;
        this.address = response.address;
        this.city = response.city;
        this.pincode = response.pincode;

        localStorage.setItem('fullName', response.fullName);
        localStorage.setItem('phoneNumber', response.phoneNumber || '');
        localStorage.setItem('organizationName', response.organizationName || '');
        localStorage.setItem('address', response.address || '');
        localStorage.setItem('city', response.city || '');
        localStorage.setItem('pincode', response.pincode || '');

        this.profileVisible = false;
        this.editVisible = false;

        this.messageService.add({
  severity: 'success',
  summary: 'Success',
  detail: 'Profile Updated Successfully',
  life: 3000
});

      },

      error: (err) => {

        console.error(err);

      this.messageService.add({
  severity: 'error',
  summary: 'Error',
  detail: 'Failed to Update Profile',
  life: 3000
});

      }

    });

  }

  logout(): void {

    localStorage.clear();

    this.router.navigate(['/login']);

  }

  getSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {

    switch (status) {

      case 'AVAILABLE':
        return 'success';

      case 'RESERVED':
        return 'info';

      case 'NGO_PICKED_UP':
      case 'VOLUNTEER_PICKED_UP':
        return 'warn';

      case 'NGO_COMPLETED':
      case 'VOLUNTEER_COMPLETED':
      case 'AQUA_PICKED_UP':
        return 'success';

      case 'AQUA_PENDING':
        return 'info';

      case 'COMPOST_PENDING':
        return 'warn';

      case 'COMPOST_PICKED_UP':
        return 'danger';

      default:
        return 'secondary';

    }

  }

}