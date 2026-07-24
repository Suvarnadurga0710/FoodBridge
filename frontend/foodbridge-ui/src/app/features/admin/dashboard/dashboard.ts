import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AdminService } from '../../../core/services/admin';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CardModule,
    ButtonModule,
    AvatarModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class AdminDashboard implements OnInit {

  private adminService = inject(AdminService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  adminName = localStorage.getItem('fullName') || 'System Admin';
  adminEmail = localStorage.getItem('email') || '';
  adminRole = localStorage.getItem('role') || 'ADMIN';

  dashboard = {
    totalUsers: 0,
    totalNGOs: 0,
    verifiedNGOs: 0,
    totalDonations: 0,
    availableDonations: 0,
    reservedDonations: 0,
    collectedDonations: 0
  };

  profileVisible = false;

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.adminService.getDashboard().subscribe({

      next: (data: any) => {

        this.dashboard = data;

      },

      error: () => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to load dashboard.'
        });

      }

    });

  }

  logout(): void {

    localStorage.clear();

    this.messageService.add({

      severity: 'success',
      summary: 'Logout',

      detail: 'Logged out successfully.'

    });

    setTimeout(() => {

      this.router.navigate(['/login']);

    }, 800);

  }

}