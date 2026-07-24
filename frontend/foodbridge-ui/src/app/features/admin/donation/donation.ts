import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';

import { MessageService } from 'primeng/api';

import { FoodDonationService } from '../../../core/services/food-donation';
import { AdminService } from '../../../core/services/admin';

@Component({

selector:'app-admin-donations',

standalone:true,

imports:[

CommonModule,

TableModule,

ButtonModule,

ToastModule,

TagModule

],

providers:[MessageService],

templateUrl:'./donation.html',

styleUrl:'./donation.scss'

})

export class AdminDonations implements OnInit{

private donationService=inject(FoodDonationService);

private adminService=inject(AdminService);

private messageService=inject(MessageService);

donations:any[]=[];

ngOnInit(){

this.loadDonations();

}

loadDonations(){

this.donationService.getDeliveredDonations().subscribe({

next:(data:any)=>{

this.donations=data;

}

});

}

deleteDonation(id:number){

this.adminService.deleteDonation(id).subscribe({

next:()=>{

this.messageService.add({

severity:'success',

summary:'Deleted',

detail:'Donation deleted successfully'

});

this.loadDonations();

},

error:()=>{

this.messageService.add({

severity:'error',

summary:'Error',

detail:'Unable to delete donation'

});

}

});

}

}