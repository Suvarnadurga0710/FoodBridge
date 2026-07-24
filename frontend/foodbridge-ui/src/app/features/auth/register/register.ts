import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';

import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest } from '../../../core/models/register-request';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    SelectModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {}

  roles = [
    { label: 'Donor', value: 'DONOR' },
    { label: 'NGO', value: 'NGO' },
    { label: 'Volunteer', value: 'VOLUNTEER' },
   { label: 'Aqua Feed', value: 'AQUA_FEED' },
{ label: 'Compost Center', value: 'COMPOST_CENTER' }
  ];

  user: RegisterRequest = {
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    role: '',
    organizationName: '',
    address: '',
    city: '',
    pincode: ''
  };

  confirmPassword = '';

  register(): void {

    if (
      !this.user.fullName ||
      !this.user.email ||
      !this.user.phoneNumber ||
      !this.user.role ||
      !this.user.password
    ) {

      this.messageService.add({
        severity: 'warn',
        summary: 'Required Fields',
        detail: 'Please fill all mandatory fields.',
        life: 3000
      });

      return;
    }

    if (this.user.password !== this.confirmPassword) {

      this.messageService.add({
        severity: 'warn',
        summary: 'Password Mismatch',
        detail: 'Passwords do not match.',
        life: 3000
      });

      return;
    }

    this.authService.register(this.user).subscribe({

      next: () => {

        this.messageService.add({
          severity: 'success',
          summary: 'Registration Successful',
          detail: 'Your account has been created successfully.',
          life: 3000
        });

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);

      },

      error: (err) => {

        console.error(err);

        this.messageService.add({
          severity: 'error',
          summary: 'Registration Failed',
          detail: err.error?.message || 'Something went wrong.',
          life: 4000
        });

      }

    });

  }

}