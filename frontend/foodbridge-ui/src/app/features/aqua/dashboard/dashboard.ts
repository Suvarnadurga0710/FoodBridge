import { Component, OnInit, inject } from '@angular/core';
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
import { FoodDonationResponse } from '../../../core/models/food-donation-response';

@Component({
  selector: 'app-aqua-dashboard',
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
export class AquaDashboard implements OnInit {

  private donationService = inject(FoodDonationService);
  private router = inject(Router);

  aquaName = localStorage.getItem('fullName') || 'Aqua Feed Center';
  aquaEmail = localStorage.getItem('email') || '';
  aquaRole = localStorage.getItem('role') || 'AQUA_CENTER';
  aquaPhone = localStorage.getItem('phone') || '';
  aquaAddress = localStorage.getItem('address') || '';
  aquaCity = localStorage.getItem('city') || '';
  aquaPincode = localStorage.getItem('pincode') || '';

  profileVisible = false;
  editVisible = false;

  editUser = {
    fullName: this.aquaName,
    email: this.aquaEmail,
    phone: this.aquaPhone,
    address: this.aquaAddress,
    city: this.aquaCity,
    pincode: this.aquaPincode
  };

  stats = {
    pending: 0,
    pickedUp: 0,
    history: 0,
    total: 0
  };

  donations: FoodDonationResponse[] = [];
  historyData: FoodDonationResponse[] = [];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.donationService.getAquaFeedDonations().subscribe({

      next: (data) => {

        this.donations = data;

        this.stats.pending = data.length;

        this.stats.total =
          this.stats.pending + this.stats.history;

      },

      error: (err) => console.error(err)

    });

    this.donationService.getAquaHistory().subscribe({

      next: (data) => {

        this.historyData = data;

        this.stats.history = data.length;

        this.stats.pickedUp = data.length;

        this.stats.total =
          this.stats.pending + this.stats.history;

      },

      error: (err) => console.error(err)

    });

  }

  aquaPickup(id: number): void {

    this.donationService.aquaPickup(id).subscribe({

      next: () => {

        this.loadDashboard();

      },

      error: (err) => console.error(err)

    });

  }

  history(): void {

    this.router.navigate(['/aqua/history']);

  }

  openProfile(): void {

    this.profileVisible = true;

  }

  editProfile(): void {

    this.profileVisible = false;

    this.editVisible = true;

  }

  saveProfile(): void {

    this.aquaName = this.editUser.fullName;
    this.aquaEmail = this.editUser.email;
    this.aquaPhone = this.editUser.phone;
    this.aquaAddress = this.editUser.address;
    this.aquaCity = this.editUser.city;
    this.aquaPincode = this.editUser.pincode;

    localStorage.setItem('fullName', this.aquaName);
    localStorage.setItem('email', this.aquaEmail);
    localStorage.setItem('phone', this.aquaPhone);
    localStorage.setItem('address', this.aquaAddress);
    localStorage.setItem('city', this.aquaCity);
    localStorage.setItem('pincode', this.aquaPincode);

    this.editVisible = false;

  }

  logout(): void {

    localStorage.clear();

    this.router.navigate(['/login']);

  }

}