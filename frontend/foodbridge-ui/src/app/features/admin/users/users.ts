import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { MessageService } from 'primeng/api';

import { AdminService } from '../../../core/services/admin';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    CardModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class AdminUsers implements OnInit {

  private adminService = inject(AdminService);

  private messageService = inject(MessageService);

  users:any[]=[];

  ngOnInit(): void {

    this.loadUsers();

  }

  loadUsers(){

    this.adminService.getUsers().subscribe({

      next:(data:any)=>{

        this.users=data;

      },

      error:()=>{

        this.messageService.add({

          severity:'error',

          summary:'Error',

          detail:'Unable to load users'

        });

      }

    });

  }

  getSeverity(role:string){

    switch(role){

      case 'ADMIN':
        return 'danger';

      case 'DONOR':
        return 'success';

      case 'NGO':
        return 'info';

      case 'VOLUNTEER':
        return 'warn';

      case 'AQUA_FEED':
        return 'secondary';

      case 'COMPOST_CENTER':
        return 'contrast';

      default:
        return 'secondary';

    }

  }

}