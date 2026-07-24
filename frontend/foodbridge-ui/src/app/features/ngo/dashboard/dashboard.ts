import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';

import { MessageService, MenuItem } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-ngo-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    CardModule,
    ButtonModule,
    ToastModule,
    DialogModule,
    AvatarModule,
    MenuModule,
    TableModule,
    TagModule,
    InputTextModule
  ],
  providers: [MessageService],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class NgoDashboard implements OnInit {

  ngoName = localStorage.getItem('fullName') || '';

  availableCount = 0;
  reservedCount = 0;
  pickedUpCount = 0;
  completedCount = 0;

  acquiredDonations: any[] = [];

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

  constructor(
    private donationService: FoodDonationService,
    private authService: AuthService,
    private messageService: MessageService,
    private router: Router
  ) {}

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

    // Available Donations
    this.donationService.getAvailableDonations().subscribe({
      next: (data: any[]) => {
        this.availableCount = data.length;
      }
    });

    // NGO Reservations
    this.donationService.getReservationsByNgo().subscribe({

      next: (data: any[]) => {

        this.acquiredDonations = data.filter(d =>
          d.status === 'RESERVED' ||
          d.status === 'NGO_PICKED_UP' ||
          d.status === 'NGO_COMPLETED'
        );

        this.reservedCount =
          this.acquiredDonations.filter(d => d.status === 'RESERVED').length;

        this.pickedUpCount =
          this.acquiredDonations.filter(d => d.status === 'NGO_PICKED_UP').length;

        this.completedCount =
          this.acquiredDonations.filter(d => d.status === 'NGO_COMPLETED').length;

      },

      error: () => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to load NGO Dashboard'
        });

      }

    });

  }

  availableDonations(): void {
    this.router.navigate(['/ngo/available']);
  }

  myDonations(): void {
    this.router.navigate(['/ngo/reservations']);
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

    this.profileVisible = false;
    this.editVisible = true;

  }

  saveProfile(): void {

    const userId = Number(localStorage.getItem('userId'));

    this.authService.updateProfile(userId, this.editUser).subscribe({

      next: (response: any) => {

        this.fullName = response.fullName;
        this.ngoName = response.fullName;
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

        this.editVisible = false;

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Profile Updated Successfully'
        });

      },

      error: () => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to Update Profile'
        });

      }

    });

  }

  logout(): void {

    localStorage.clear();

    this.router.navigate(['/login']);

  }

  getSeverity(status: string): any {

    switch (status) {

      case 'RESERVED':
        return 'info';

      case 'NGO_PICKED_UP':
        return 'warn';

      case 'NGO_COMPLETED':
        return 'success';

      default:
        return 'secondary';

    }

  }

}