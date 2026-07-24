import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({
providedIn:'root'
})
export class AdminService{

private http=inject(HttpClient);

private api=environment.apiUrl+'/admin';

getDashboard():Observable<any>{

return this.http.get<any>(`${this.api}/dashboard`);

}

getUsers(){

return this.http.get<any[]>(`${this.api}/users`);

}

getNgos(){

return this.http.get<any[]>(`${this.api}/ngos`);

}

verifyNgo(id:number){

return this.http.put(`${this.api}/ngos/${id}/verify`,{});

}

deleteNgo(id:number){

return this.http.delete(`${this.api}/ngos/${id}`);

}

deleteDonation(id:number){

return this.http.delete(`${this.api}/donations/${id}`);

}

}