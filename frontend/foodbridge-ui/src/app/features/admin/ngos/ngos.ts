import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AdminService } from '../../../core/services/admin';

@Component({
  selector: 'app-admin-ngos',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './ngos.html',
  styleUrl: './ngos.scss'
})
export class AdminNgos implements OnInit {

  private adminService = inject(AdminService);
  private messageService = inject(MessageService);

  ngos: any[] = [];

  ngOnInit(): void {
    this.loadNgos();
  }

  loadNgos(): void {

    this.adminService.getNgos().subscribe({

      next: (data: any[]) => {

        this.ngos = data;

      },

      error: () => {

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to load NGOs'
        });

      }

    });

  }

  verifyNgo(id: number): void {

    this.adminService.verifyNgo(id).subscribe({

      next: () => {

        this.messageService.add({

          severity: 'success',

          summary: 'Success',

          detail: 'NGO Verified'

        });

        this.loadNgos();

      },

      error: () => {

        this.messageService.add({

          severity: 'error',

          summary: 'Error',

          detail: 'Verification Failed'

        });

      }

    });

  }

}