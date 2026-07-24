import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/login-request';
import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  email = '';
  password = '';

  constructor(
  private authService: AuthService,
  private router: Router,
  private messageService: MessageService
) {}

  login(): void {

    const request: LoginRequest = {
      email: this.email,
      password: this.password
    };

    this.authService.login(request).subscribe({

      next: (response) => {

        this.authService.saveUser(response);

       this.messageService.add({
  severity: 'success',
  summary: 'Success',
  detail: 'Login Successful'
});

        switch (response.role) {

  case 'DONOR':
    this.router.navigate(['/donor']);
    break;

  case 'NGO':
    this.router.navigate(['/ngo']);
    break;

  case 'VOLUNTEER':
    this.router.navigate(['/volunteer']);
    break;
 case 'AQUA_FEED':
    this.router.navigate(['/aqua']);
    break;

case 'COMPOST_CENTER':
    this.router.navigate(['/compost']);
    break;

  case 'ADMIN':
    this.router.navigate(['/admin']);
    break;

  default:
    this.router.navigate(['/login']);
}

      },
    error: (error) => {

  console.log(error);

  this.messageService.add({
    severity: 'error',
    summary: 'Login Failed',
    detail: error.error?.message || 'Invalid Email or Password'
  });

}
     

    });

  }

}